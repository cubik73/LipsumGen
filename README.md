# LipsumGen

[![CI](https://github.com/cubik73/LipsumGen/actions/workflows/ci.yml/badge.svg)](https://github.com/cubik73/LipsumGen/actions/workflows/ci.yml)

A small VS Code extension that generates randomised Lorem Ipsum placeholder text.

## Features

- **Command Palette**: run `Generate Lorem Ipsum`, `Generate Lorem Ipsum Headline` or `Generate Lorem Ipsum List` to insert text at the cursor in the active editor. If no editor is open, the text is shown in a notification.
- **Sidebar panel**: open **LipsumGen** from the Activity Bar to generate paragraphs, a headline or a list, and copy the result to the clipboard.
- **Settings** for paragraph, sentence and word counts, an exact word count, a character limit and the classic "Lorem ipsum dolor sit amet" opening.

## Installation

Requires VS Code 1.109.0 or later.

Install **LipsumGen** from the **[Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=RobertWood.lipsumgen)**, or search for `RobertWood.lipsumgen` in the Extensions view. Installs from the Marketplace update automatically.

### From a `.vsix` file

Each version is also attached to the **[Releases page](https://github.com/cubik73/LipsumGen/releases/latest)** as `lipsumgen-<version>.vsix`. These installs do not update automatically.

1. In VS Code, open the Command Palette (`Ctrl+Shift+P`, or `Cmd+Shift+P` on macOS).
2. Run **Extensions: Install from VSIX...**.
3. Select the downloaded `.vsix` file.
4. Reload VS Code if prompted.

Or from a terminal:

```sh
code --install-extension lipsumgen-<version>.vsix
```

## Usage

1. Place the cursor in an editor, open the Command Palette and run **Generate Lorem Ipsum**.
2. For a headline or a bullet list, run **Generate Lorem Ipsum Headline** or **Generate Lorem Ipsum List**.
3. Or open the **LipsumGen** sidebar from the Activity Bar, click **Generate Lorem Ipsum**, **Headline** or **List**, then **Copy** to put the text on the clipboard.

## Building from source

```sh
git clone https://github.com/cubik73/LipsumGen.git
cd LipsumGen
npm install
npx @vscode/vsce package
```

This produces `lipsumgen-<version>.vsix` in the project root. To run it in a development host instead, open the folder in VS Code and press `F5`.

Every push to `master` and every pull request is built by the [CI workflow](https://github.com/cubik73/LipsumGen/actions/workflows/ci.yml); the built `.vsix` is attached to each run as the `lipsumgen-vsix` artifact.

## Releasing

Run the **[Release workflow](https://github.com/cubik73/LipsumGen/actions/workflows/release.yml)** (Actions → Release → Run workflow) and choose `patch`, `minor` or `major`. It bumps the version, tags the commit, builds the `.vsix` and publishes it as a GitHub Release and to the Visual Studio Marketplace.

To release from your own machine instead, run `npm run release` (patch bump; requires an authenticated `gh` CLI). This publishes to GitHub only, because Marketplace publishing uses the workflow's Trusted Publishing identity.

## Extension Settings

Change these under **Settings → Extensions → LipsumGen**. Both the command and the sidebar use them.

| Setting | Default | Description |
| --- | --- | --- |
| `lipsumgen.paragraphs` | `2` | Number of paragraphs to generate. |
| `lipsumgen.sentencesPerParagraph` | `5` | Number of sentences in each paragraph. |
| `lipsumgen.minWordsPerSentence` | `8` | Minimum number of words in a sentence. |
| `lipsumgen.maxWordsPerSentence` | `15` | Maximum number of words in a sentence. |
| `lipsumgen.wordCount` | `0` | Generate exactly this many words, ignoring the paragraph count. `0` turns this off. |
| `lipsumgen.characterLimit` | `0` | Trim the text to at most this many characters, ending on a whole word. `0` turns this off. |
| `lipsumgen.outputFormat` | `plain` | `plain`, `markdown` (headlines become `##` headings) or `html` (`<p>`, `<h2>`, `<ul>`/`<li>`). |
| `lipsumgen.listItems` | `5` | Number of items in a generated list. |
| `lipsumgen.startWithLorem` | `true` | Start with "Lorem ipsum dolor sit amet, consectetur adipiscing elit". |

## Release Notes

See [CHANGELOG.md](CHANGELOG.md).

## Feedback

Bug reports, feedback and suggestions are welcome: please [open an issue](https://github.com/cubik73/LipsumGen/issues).

This project does not accept pull requests. You're free to fork it and make your own changes under the [MIT License](LICENSE).

## License

[MIT](LICENSE)
