import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check, release } from './changelog.mjs';

const before = `# Changelog

## [Unreleased]

### Fixed

- A bug.

## [0.0.1] - 2026-02-20

- First.

[Unreleased]: https://github.com/o/r/compare/v0.0.1...HEAD
[0.0.1]: https://github.com/o/r/commit/abc
`;

test('moves [Unreleased] entries under the new version and updates links', () => {
    assert.equal(release(before, '0.0.2', '2026-12-08'), `# Changelog

## [Unreleased]

## [0.0.2] - 2026-12-08

### Fixed

- A bug.

## [0.0.1] - 2026-02-20

- First.

[Unreleased]: https://github.com/o/r/compare/v0.0.2...HEAD
[0.0.2]: https://github.com/o/r/compare/v0.0.1...v0.0.2
[0.0.1]: https://github.com/o/r/commit/abc
`);
});

test('handles Windows line endings', () => {
    assert.match(release(before.replace(/\n/g, '\r\n'), '0.0.2', '2026-12-08'), /\n## \[0\.0\.2\] - 2026-12-08\n/);
});

test('refuses to release with nothing under [Unreleased]', () => {
    const empty = release(before, '0.0.2', '2026-12-08');
    assert.throws(() => check(empty), /nothing under \[Unreleased\]/);
});

test('refuses when the [Unreleased] compare link is missing', () => {
    assert.throws(() => check(before.replace(/^\[Unreleased\]:.*\n/m, '')), /missing "\[Unreleased\]/);
});
