<!-- markdownlint-configure-file { "MD024": { "siblings_only": true } } -->
# Changelog

All notable changes to the LipsumGen extension are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.5.0] - 2026-12-08

### Added

- `outputFormat` setting to generate plain text, Markdown or HTML.

## [0.4.1] - 2026-12-08

### Added

- Icon for the Visual Studio Marketplace listing and the Extensions view.

## [0.4.0] - 2026-12-08

### Added

- Published to the Visual Studio Marketplace as `RobertWood.lipsumgen`, so installs from the Marketplace update automatically.

## [0.3.0] - 2026-12-08

### Added

- **Generate Lorem Ipsum Headline** command and sidebar button: a 3–7 word title-case headline.
- **Generate Lorem Ipsum List** command and sidebar button: a Markdown bullet list, with a `listItems` setting for its length.

## [0.2.0] - 2026-12-08

### Added

- Settings for the number of paragraphs, sentences per paragraph, and minimum and maximum words per sentence.
- Copy button in the sidebar that copies the generated text to the clipboard.
- `wordCount` setting to generate an exact number of words.
- `characterLimit` setting to keep the text within a character limit, ending on a whole word.
- `startWithLorem` setting, on by default, so the text opens with "Lorem ipsum dolor sit amet, consectetur adipiscing elit".

## [0.1.0] - 2026-12-08

### Added

- New monochrome Activity Bar icon that follows the VS Code theme.
- CI workflow that lints and builds the `.vsix` on every push to `master` and every pull request.
- Release workflow and `npm run release` script that bump the version, tag it and publish the `.vsix` as a GitHub Release.
- Releasing moves the `[Unreleased]` changelog entries under the new version and date, and refuses to release if there are none.

### Changed

- Sidebar panel uses VS Code theme colours, fonts and button styles, so text is readable in dark themes.
- README rewritten with download, install, usage, build and release instructions, and a Feedback section: issues are welcome, pull requests are not accepted.
- Downloads now come from GitHub Releases instead of a file committed to the repository.

### Fixed

- Sidebar panel showed "There is no data provider registered" instead of the generator (view was not declared as a webview).
- Package name in `package-lock.json` and repository URL in `package.json`.
- LICENSE now names the copyright holder, and `package.json` declares the MIT license.

## [0.0.1] - 2026-02-20

### Added

- `Generate Lorem Ipsum` command: inserts two paragraphs of random Lorem Ipsum at the cursor.
- LipsumGen sidebar panel with a button to generate Lorem Ipsum.

[Unreleased]: https://github.com/cubik73/LipsumGen/compare/v0.5.0...HEAD
[0.5.0]: https://github.com/cubik73/LipsumGen/compare/v0.4.1...v0.5.0
[0.4.1]: https://github.com/cubik73/LipsumGen/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/cubik73/LipsumGen/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/cubik73/LipsumGen/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/cubik73/LipsumGen/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/cubik73/LipsumGen/compare/695de5b...v0.1.0
[0.0.1]: https://github.com/cubik73/LipsumGen/commit/695de5b
