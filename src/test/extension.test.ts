import * as assert from 'assert';
import { generateLoremIpsum, LoremOptions } from '../extension';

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
