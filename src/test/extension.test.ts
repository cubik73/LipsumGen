import * as assert from 'assert';
import { formatOutput, generateHeadline, generateList, generateLoremIpsum, LoremOptions } from '../extension';

const defaults: LoremOptions = {
	paragraphs: 2, sentencesPerParagraph: 5, minWordsPerSentence: 8, maxWordsPerSentence: 15,
	wordCount: 0, characterLimit: 0, startWithLorem: false,
};
const generate = (options: Partial<LoremOptions>) => generateLoremIpsum({ ...defaults, ...options });
const shape = (text: string) => text.split('\n\n').map(p => p.split('. ').map(s => s.split(' ').length));
const wordsIn = (text: string) => text.split(/\s+/).length;

suite('generateLoremIpsum', () => {
	test('follows paragraph, sentence and word counts', () => {
		const paragraphs = shape(generate({ paragraphs: 3, sentencesPerParagraph: 4, minWordsPerSentence: 5, maxWordsPerSentence: 7 }));
		assert.strictEqual(paragraphs.length, 3);
		for (const sentences of paragraphs) {
			assert.strictEqual(sentences.length, 4);
			for (const words of sentences) {
				assert.ok(words >= 5 && words <= 7, `sentence has ${words} words`);
			}
		}
	});

	test('clamps invalid settings instead of producing empty or broken text', () => {
		const paragraphs = shape(generate({ paragraphs: 0, sentencesPerParagraph: -3, minWordsPerSentence: 6, maxWordsPerSentence: 2 }));
		assert.deepStrictEqual(paragraphs, [[6]]);
	});

	test('produces exactly wordCount words', () => {
		for (const wordCount of [1, 7, 150, 1003]) {
			const text = generate({ wordCount });
			assert.strictEqual(wordsIn(text), wordCount);
			assert.ok(text.endsWith('.'));
		}
	});

	test('keeps text within characterLimit, ending on a whole word', () => {
		for (const characterLimit of [1, 12, 160, 5000]) {
			const text = generate({ wordCount: 300, startWithLorem: true, characterLimit });
			assert.ok(text.length <= characterLimit, `${text.length} > ${characterLimit}`);
			assert.ok(text.endsWith('.'));
			assert.ok(!/[,.]\.$/.test(text));
		}
		assert.strictEqual(generate({ wordCount: 300, startWithLorem: true, characterLimit: 30 }), 'Lorem ipsum dolor sit amet.');
	});

	test('starts with the classic opening when startWithLorem is on', () => {
		assert.ok(generate({ startWithLorem: true }).startsWith('Lorem ipsum dolor sit amet, consectetur adipiscing elit'));
		assert.strictEqual(generate({ startWithLorem: true, wordCount: 5 }), 'Lorem ipsum dolor sit amet.');
		assert.strictEqual(generate({ startWithLorem: true, wordCount: 2 }), 'Lorem ipsum.');
	});
});

suite('generateHeadline', () => {
	test('is 3–7 title-case words with no full stop', () => {
		for (let i = 0; i < 50; i++) {
			const words = generateHeadline().split(' ');
			assert.ok(words.length >= 3 && words.length <= 7, `${words.length} words`);
			assert.ok(words.every(w => /^[A-Z][a-z]*$/.test(w)), words.join(' '));
		}
	});
});

suite('generateList', () => {
	test('has one Markdown bullet per item', () => {
		const lines = generateList(4).split('\n');
		assert.strictEqual(lines.length, 4);
		assert.ok(lines.every(line => /^- [A-Z][a-z]*( [a-z]+){2,7}$/.test(line)), lines.join('\n'));
	});

	test('clamps an invalid item count', () => {
		assert.strictEqual(generateList(0).split('\n').length, 1);
	});
});

suite('formatOutput', () => {
	const text = 'Lorem ipsum dolor.\n\nSit amet elit.';
	const list = '- Lorem ipsum\n- Dolor sit';

	test('leaves plain text unchanged', () => {
		assert.strictEqual(formatOutput('text', text, 'plain'), text);
		assert.strictEqual(formatOutput('headline', 'Lorem Ipsum', 'plain'), 'Lorem Ipsum');
		assert.strictEqual(formatOutput('list', list, 'plain'), list);
	});

	test('makes Markdown headings and keeps bullets', () => {
		assert.strictEqual(formatOutput('text', text, 'markdown'), text);
		assert.strictEqual(formatOutput('headline', 'Lorem Ipsum', 'markdown'), '## Lorem Ipsum');
		assert.strictEqual(formatOutput('list', list, 'markdown'), list);
	});

	test('wraps HTML in p, h2 and ul/li tags', () => {
		assert.strictEqual(formatOutput('text', text, 'html'), '<p>Lorem ipsum dolor.</p>\n<p>Sit amet elit.</p>');
		assert.strictEqual(formatOutput('headline', 'Lorem Ipsum', 'html'), '<h2>Lorem Ipsum</h2>');
		assert.strictEqual(formatOutput('list', list, 'html'), '<ul>\n  <li>Lorem ipsum</li>\n  <li>Dolor sit</li>\n</ul>');
	});

	test('falls back to plain text for an unknown format', () => {
		assert.strictEqual(formatOutput('headline', 'Lorem Ipsum', 'xml'), 'Lorem Ipsum');
	});
});
