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

    const loremIpsumDisposable = vscode.commands.registerCommand('lipsumgen.generateLoremIpsum', async () => {
        const lorem = generateLoremIpsum(2, 5); // 2 paragraphs, 5 sentences each
        const editor = vscode.window.activeTextEditor;
        if (editor) {
            editor.edit(editBuilder => {
                editBuilder.insert(editor.selection.active, lorem);
            });
            vscode.window.showInformationMessage('Inserted Lorem Ipsum!');
        } else {
            vscode.window.showInformationMessage(lorem);
        }
    });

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
                    if (message.command === 'generate') {
                        const lorem = generateLoremIpsum(2, 5);
                        webviewView.webview.postMessage({ command: 'setLorem', text: lorem });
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
                    button:focus-visible { outline: 1px solid var(--vscode-focusBorder); outline-offset: 2px; }
                    #lorem { white-space: pre-line; color: var(--vscode-editor-foreground); background: var(--vscode-textCodeBlock-background);
                        padding: 1em; border-radius: 6px; }
                    #lorem:empty { display: none; }
                </style>
            </head>
            <body>
                <button id="generate">Generate Lorem Ipsum</button>
                <div id="lorem"></div>
                <script>
                    const vscode = acquireVsCodeApi();
                    document.getElementById('generate').addEventListener('click', () => {
                        vscode.postMessage({ command: 'generate' });
                    });
                    window.addEventListener('message', event => {
                        const message = event.data;
                        if (message.command === 'setLorem') {
                            document.getElementById('lorem').textContent = message.text;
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

    context.subscriptions.push(disposable, loremIpsumDisposable);
}

function generateLoremIpsum(paragraphs: number, sentencesPerParagraph: number): string {
    const words = [
        'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do',
        'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'ut',
        'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris',
        'nisi', 'ut', 'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure',
        'dolor', 'in', 'reprehenderit', 'in', 'voluptate', 'velit', 'esse', 'cillum', 'dolore',
        'eu', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non',
        'proident', 'sunt', 'in', 'culpa', 'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
    ];
    function randomWord() {
        return words[Math.floor(Math.random() * words.length)];
    }
    function randomSentence() {
        const len = Math.floor(Math.random() * 8) + 8; // 8-15 words
        let s = [];
        for (let i = 0; i < len; i++) {
            s.push(randomWord());
        }
        let sentence = s.join(' ');
        return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
    }
    let result = [];
    for (let p = 0; p < paragraphs; p++) {
        let para = [];
        for (let s = 0; s < sentencesPerParagraph; s++) {
            para.push(randomSentence());
        }
        result.push(para.join(' '));
    }
    return result.join('\n\n');
}

// This method is called when your extension is deactivated
export function deactivate() {}
