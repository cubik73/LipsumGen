// Release helper for CHANGELOG.md, run from npm version hooks:
//   preversion: node scripts/changelog.mjs --check   (fail before the version is bumped)
//   version:    node scripts/changelog.mjs           (turn [Unreleased] into the new version section)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const LINK = /^\[Unreleased\]: (.*\/compare\/)(.+)\.\.\.HEAD$/m;

export function check(text) {
    const unreleased = text.match(/## \[Unreleased\]\r?\n([\s\S]*?)(?=\r?\n## \[|\r?\n\[Unreleased\]:)/);
    if (!unreleased || !unreleased[1].trim()) {
        throw new Error('CHANGELOG.md: nothing under [Unreleased] to release');
    }
    if (!LINK.test(text.replace(/\r/g, ''))) {
        throw new Error('CHANGELOG.md: missing "[Unreleased]: .../compare/<ref>...HEAD" link');
    }
}

export function release(text, version, date) {
    check(text);
    return text
        .replace(/\r\n/g, '\n')
        .replace('## [Unreleased]\n', `## [Unreleased]\n\n## [${version}] - ${date}\n`)
        .replace(LINK, `[Unreleased]: $1v${version}...HEAD\n[${version}]: $1$2...v${version}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    const file = 'CHANGELOG.md';
    const text = readFileSync(file, 'utf8');
    if (process.argv[2] === '--check') {
        check(text);
    } else {
        const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
        writeFileSync(file, release(text, version, new Date().toISOString().slice(0, 10)));
    }
}
