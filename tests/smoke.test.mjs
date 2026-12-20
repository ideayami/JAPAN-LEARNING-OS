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
