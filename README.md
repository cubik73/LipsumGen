# LipsumGen

[![CI](https://github.com/cubik73/LipsumGen/actions/workflows/ci.yml/badge.svg)](https://github.com/cubik73/LipsumGen/actions/workflows/ci.yml)

A small VS Code extension that generates randomised Lorem Ipsum placeholder text.

## Features

- **Command Palette**: run `Generate Lorem Ipsum` to insert two paragraphs of random Lorem Ipsum (five sentences each) at the cursor in the active editor. If no editor is open, the text is shown in a notification.
- **Sidebar panel**: open **LipsumGen** from the Activity Bar and click **Generate Lorem Ipsum** to show fresh text in the panel.

## Download

Download the latest `lipsumgen-<version>.vsix` from the **[Releases page](https://github.com/cubik73/LipsumGen/releases/latest)**.

## Installation

Requires VS Code 1.109.0 or later.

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
2. Or open the **LipsumGen** sidebar from the Activity Bar and click **Generate Lorem Ipsum**.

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

Run the **[Release workflow](https://github.com/cubik73/LipsumGen/actions/workflows/release.yml)** (Actions → Release → Run workflow) and choose `patch`, `minor` or `major`. It bumps the version, tags the commit, builds the `.vsix` and publishes it as a GitHub Release.

To release from your own machine instead, run `npm run release` (patch bump; requires an authenticated `gh` CLI).

## Extension Settings

This extension does not contribute any settings.

## Release Notes

See [CHANGELOG.md](CHANGELOG.md).

## Feedback

Bug reports, feedback and suggestions are welcome: please [open an issue](https://github.com/cubik73/LipsumGen/issues).

This project does not accept pull requests. You're free to fork it and make your own changes under the [MIT License](LICENSE).

## License

[MIT](LICENSE)
