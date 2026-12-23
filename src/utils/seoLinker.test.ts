import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKLINK_URL,
  splitWithBacklinks,
  countWordsInText,
  computeReadingTimeMinutes,
} from './seoLinker';

test('splitWithBacklinks links every body to body and massage spa phrase preserving original casing', () => {
  const input =
    'Pengalaman Body to Body dan terapi body-to-body di massage spa modern terasa menenangkan.';
  const linked = splitWithBacklinks(input).filter((s) => s.isLink);

  assert.equal(linked.length, 3);
  assert.deepEqual(
    linked.map((s) => s.text),
    ['Body to Body', 'body-to-body', 'massage spa'],
  );
  assert.ok(linked.every((s) => s.href === BACKLINK_URL));
});

test('splitWithBacklinks matches pijat tubuh ke tubuh and compound body to body massage as single links', () => {
  const input =
    'Pijat tubuh ke tubuh berbeda dari pijat biasa, terutama teknik Body to Body Massage di Massage Spa.';
  const linked = splitWithBacklinks(input).filter((s) => s.isLink);

  assert.deepEqual(
    linked.map((s) => s.text),
    ['Pijat tubuh ke tubuh', 'Body to Body Massage', 'Massage Spa'],
  );
});

test('word count and reading time helpers compute expected metrics', () => {
  assert.equal(countWordsInText('satu dua tiga empat'), 4);
  assert.equal(countWordsInText('   '), 0);
  assert.equal(computeReadingTimeMinutes(380), 2);
  assert.equal(computeReadingTimeMinutes(10), 1);
});

test('splitWithBacklinks matches international phrases across scripts', () => {
  const sample =
    'Enjoy body to body, 专业的身体对身体按摩体验, 伝統的なボディ・トゥ・ボディ施術, 바디 투 바디의 원리, تدليك الجسم بالجسم, and массаж тело к телу at a massage spa.';
  const linked = splitWithBacklinks(sample).filter((s) => s.isLink);
  assert.equal(linked.length, 7);
  assert.ok(linked.every((s) => s.href === BACKLINK_URL));
});
