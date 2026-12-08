// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
    console.log('Congratulations, your extension "lipsumgen" is now active!');

    const disposable = vscode.commands.registerCommand('lipsumgen.helloWorld', () => {
        vscode.window.showInformationMessage('Hello World from LipsumGen!');
    });

    const commandDisposables = Object.entries(COMMANDS).map(([command, kind]) =>
        vscode.commands.registerCommand(command, async () => {
            const lorem = generate(kind);
            const editor = vscode.window.activeTextEditor;
            if (editor) {
                editor.edit(editBuilder => {
                    editBuilder.insert(editor.selection.active, lorem);
                });
                vscode.window.showInformationMessage('Inserted Lorem Ipsum!');
            } else {
                vscode.window.showInformationMessage(lorem);
            }
        })
    );

    class LipsumGenSidebarProvider implements vscode.WebviewViewProvider {
        public static readonly viewType = 'lipsumgenView';
        private _view?: vscode.WebviewView;

        constructor(private readonly _context: vscode.ExtensionContext) {}

        resolveWebviewView(webviewView: vscode.WebviewView) {
            this._view = webviewView;
            webviewView.webview.options = {
                enableScripts: true
            };
            webviewView.webview.html = this.getHtmlForWebview();
            webviewView.webview.onDidReceiveMessage(
                message => {
                    if (message.command === 'generate' && Object.hasOwn(GENERATORS, message.kind)) {
                        const lorem = generate(message.kind);
                        webviewView.webview.postMessage({ command: 'setLorem', text: lorem });
                    } else if (message.command === 'copy') {
                        vscode.env.clipboard.writeText(message.text).then(
                            () => vscode.window.setStatusBarMessage('Lorem Ipsum copied to clipboard', 2000)
                        );
                    }
                },
                undefined,
                this._context.subscriptions
            );
        }

        private getHtmlForWebview(): string {
            return `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>LipsumGen</title>
                <style>
                    body { font-family: var(--vscode-font-family); font-size: var(--vscode-font-size); color: var(--vscode-foreground); padding: 1em; }
                    button { margin-bottom: 1em; padding: 4px 12px; border: none; border-radius: 2px; cursor: pointer;
                        color: var(--vscode-button-foreground); background: var(--vscode-button-background); font-family: inherit; }
                    button:hover { background: var(--vscode-button-hoverBackground); }
                    .secondary, #copy { color: var(--vscode-button-secondaryForeground); background: var(--vscode-button-secondaryBackground); }
                    .secondary:hover, #copy:hover { background: var(--vscode-button-secondaryHoverBackground); }
                    #copy[hidden] { display: none; }
                    button:focus-visible { outline: 1px solid var(--vscode-focusBorder); outline-offset: 2px; }
                    #lorem { white-space: pre-line; color: var(--vscode-editor-foreground); background: var(--vscode-textCodeBlock-background);
                        padding: 1em; border-radius: 6px; }
                    #lorem:empty { display: none; }
                </style>
            </head>
            <body>
                <button data-kind="text">Generate Lorem Ipsum</button>
                <button class="secondary" data-kind="headline">Headline</button>
                <button class="secondary" data-kind="list">List</button>
                <button id="copy" hidden>Copy</button>
                <div id="lorem"></div>
                <script>
                    const vscode = acquireVsCodeApi();
                    for (const button of document.querySelectorAll('[data-kind]')) {
                        button.addEventListener('click', () => {
                            vscode.postMessage({ command: 'generate', kind: button.dataset.kind });
                        });
                    }
                    document.getElementById('copy').addEventListener('click', () => {
                        vscode.postMessage({ command: 'copy', text: document.getElementById('lorem').textContent });
                    });
                    window.addEventListener('message', event => {
                        const message = event.data;
                        if (message.command === 'setLorem') {
                            document.getElementById('lorem').textContent = message.text;
                            document.getElementById('copy').hidden = false;
                        }
                    });
                </script>
            </body>
            </html>
            `;
        }
    }

    const sidebarProvider = new LipsumGenSidebarProvider(context);
    context.subscriptions.push(
        vscode.window.registerWebviewViewProvider(
            LipsumGenSidebarProvider.viewType,
            sidebarProvider
        )
    );

    context.subscriptions.push(disposable, ...commandDisposables);
}

const GENERATORS = {
    text: () => generateLoremIpsum(getOptions()),
    headline: () => generateHeadline(),
    list: () => generateList(vscode.workspace.getConfiguration('lipsumgen').get('listItems', 5)),
};
export type Kind = keyof typeof GENERATORS;
const generate = (kind: Kind) =>
    formatOutput(kind, GENERATORS[kind](), vscode.workspace.getConfiguration('lipsumgen').get('outputFormat', 'plain'));

/** Wraps generated plain text as Markdown or HTML. Unknown formats fall back to plain text. */
export function formatOutput(kind: Kind, text: string, format: string): string {
    // No escaping needed: the generated text is only Latin words and punctuation.
    if (format === 'html') {
        if (kind === 'headline') {
            return `<h2>${text}</h2>`;
        }
        if (kind === 'list') {
            return ['<ul>', ...text.split('\n').map(line => `  <li>${line.replace(/^- /, '')}</li>`), '</ul>'].join('\n');
        }
        return text.split('\n\n').map(paragraph => `<p>${paragraph}</p>`).join('\n');
    }
    if (format === 'markdown' && kind === 'headline') {
        return `## ${text}`;
    }
    return text;
}

const COMMANDS: Record<string, Kind> = {
    'lipsumgen.generateLoremIpsum': 'text',
    'lipsumgen.generateHeadline': 'headline',
    'lipsumgen.generateList': 'list',
};

export interface LoremOptions {
    paragraphs: number;
    sentencesPerParagraph: number;
    minWordsPerSentence: number;
    maxWordsPerSentence: number;
    /** Exact number of words; 0 uses paragraphs × sentences instead. */
    wordCount: number;
    /** Maximum length in characters; 0 means no limit. */
    characterLimit: number;
    startWithLorem: boolean;
}

function getOptions(): LoremOptions {
    const config = vscode.workspace.getConfiguration('lipsumgen');
    return {
        paragraphs: config.get('paragraphs', 2),
        sentencesPerParagraph: config.get('sentencesPerParagraph', 5),
        minWordsPerSentence: config.get('minWordsPerSentence', 8),
        maxWordsPerSentence: config.get('maxWordsPerSentence', 15),
        wordCount: config.get('wordCount', 0),
        characterLimit: config.get('characterLimit', 0),
        startWithLorem: config.get('startWithLorem', true),
    };
}

// Settings typed by hand into settings.json skip schema limits, so clamp them here.
function count(value: number, fallback: number): number {
    return Number.isFinite(value) ? Math.max(1, Math.floor(value)) : fallback;
}

// Like count(), but 0 (or anything invalid) means "off".
function optionalCount(value: number): number {
    return Number.isFinite(value) && value >= 1 ? Math.floor(value) : 0;
}

const WORDS = [
    'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do',
    'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'ut',
    'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris',
    'nisi', 'ut', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure',
    'dolor', 'in', 'reprehenderit', 'in', 'voluptate', 'velit', 'esse', 'cillum', 'dolore',
    'eu', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non',
    'proident', 'sunt', 'in', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
];
const randomWords = (n: number) => Array.from({ length: n }, () => WORDS[Math.floor(Math.random() * WORDS.length)]);
const between = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
const capitalise = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

/** A 3–7 word title-case headline with no full stop. */
export function generateHeadline(): string {
    return randomWords(between(3, 7)).map(capitalise).join(' ');
}

/** A Markdown bullet list of short items. */
export function generateList(items: number): string {
    return Array.from({ length: count(items, 5) }, () => '- ' + capitalise(randomWords(between(3, 8)).join(' '))).join('\n');
}

const OPENING = ['lorem', 'ipsum', 'dolor', 'sit', 'amet,', 'consectetur', 'adipiscing', 'elit'];

export function generateLoremIpsum(options: LoremOptions): string {
    const sentencesPerParagraph = count(options.sentencesPerParagraph, 5);
    const minWords = count(options.minWordsPerSentence, 8);
    const maxWords = Math.max(minWords, count(options.maxWordsPerSentence, 15));
    const wordCount = optionalCount(options.wordCount);
    const characterLimit = optionalCount(options.characterLimit);
    const sentenceCount = wordCount ? Infinity : count(options.paragraphs, 2) * sentencesPerParagraph;

    const sentences: string[][] = [];
    let total = 0;
    while (sentences.length < sentenceCount && total < (wordCount || Infinity)) {
        let len = between(minWords, maxWords);
        if (wordCount) {
            len = Math.min(len, wordCount - total);
        }
        sentences.push(randomWords(len));
        total += len;
    }

    if (options.startWithLorem) {
        const first = sentences[0];
        first.splice(0, Math.min(OPENING.length, first.length), ...OPENING.slice(0, first.length));
        // Drop the comma after "amet" when the sentence ends there.
        first[first.length - 1] = first[first.length - 1].replace(/,$/, '');
    }

    const result: string[] = [];
    for (let i = 0; i < sentences.length; i += sentencesPerParagraph) {
        result.push(sentences.slice(i, i + sentencesPerParagraph).map(words => {
            const sentence = words.join(' ');
            return capitalise(sentence) + '.';
        }).join(' '));
    }
    const text = result.join('\n\n');

    if (!characterLimit || text.length <= characterLimit) {
        return text;
    }
    // Cut at the last whole word that leaves room for a closing full stop.
    const cut = text.slice(0, characterLimit);
    const lastSpace = cut.search(/\s\S*$/);
    return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut.slice(0, characterLimit - 1)).replace(/[\s.,]+$/, '') + '.';
}

// This method is called when your extension is deactivated
export function deactivate() {}
