# LipsumGen

A small VS Code extension that generates randomised Lorem Ipsum placeholder text.

## Features

- **Command Palette**: run `Generate Lorem Ipsum` to insert two paragraphs of random Lorem Ipsum (five sentences each) at the cursor in the active editor. If no editor is open, the text is shown in a notification.
- **Sidebar panel**: open **LipsumGen** from the Activity Bar and click **Generate Lorem Ipsum** to show fresh text in the panel.

## Download

The packaged extension is in this repository as a zipped `.vsix`:

**[Download lipsumgen-0.0.1.zip](https://github.com/cubik73/LipsumGen/raw/master/lipsumgen-0.0.1.zip)**

Unzip it to get `lipsumgen-0.0.1.vsix`.

## Installation

Requires VS Code 1.109.0 or later.

1. In VS Code, open the Command Palette (`Ctrl+Shift+P`, or `Cmd+Shift+P` on macOS).
2. Run **Extensions: Install from VSIX...**.
3. Select `lipsumgen-0.0.1.vsix`.
4. Reload VS Code if prompted.

Or from a terminal:

```sh
code --install-extension lipsumgen-0.0.1.vsix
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

## Extension Settings

This extension does not contribute any settings.

## Release Notes

### 0.0.1

Initial release: command and sidebar panel for random Lorem Ipsum generation.

## License

[MIT](LICENSE)
