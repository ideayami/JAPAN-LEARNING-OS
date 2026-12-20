import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('利用条件と未取得表示がある', () => {
  assert.match(main, /利用条件/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /mext\.go\.jp/);
  assert.match(main, /mhlw\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
