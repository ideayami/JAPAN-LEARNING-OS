import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('公式情報で確認した表示がある', () => {
  assert.match(main, /公式情報で確認/);
  assert.match(main, /確認日：2026-12-20/);
});
test('未取得プレースホルダーがない', () => {
  assert.doesNotMatch(main, /未取得/);
  assert.doesNotMatch(main, /未確認（/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /mext\.go\.jp/);
  assert.match(main, /mhlw\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});

test('実データが39指標以上ある', () => {
  const data = JSON.parse(readFileSync(new URL('../public/data/stats.json', import.meta.url), 'utf8'));
  assert.ok(data.indicators.length >= 39);
  assert.equal(data.fetchedAt, '2026-12-20');
  const total = data.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  assert.ok(total >= 46000);
});
