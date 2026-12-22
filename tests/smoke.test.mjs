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

test('実データが115指標以上ある', () => {
  const data = JSON.parse(readFileSync(new URL('../public/data/stats.json', import.meta.url), 'utf8'));
  assert.ok(data.indicators.length >= 115);
  assert.equal(data.fetchedAt, '2026-12-23');
  const total = data.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  assert.ok(total >= 125325);
  assert.ok(data.indicators.some((i) => i.name === 'デジタル教科書の整備率（高等学校）'));
  assert.ok(data.indicators.some((i) => i.name === '大学学生数（公立）'));
});

test('料金絞り込み・連続記録・平均比較の改善がある', () => {
  assert.match(main, /料金：無料で学べるものを含む/);
  assert.match(main, /料金：無料で受けられるものを含む/);
  assert.match(main, /連続記録：/);
  assert.match(main, /直近30日間の合計/);
  assert.match(main, /表示中の平均との差/);
});

test('検索・進捗・CSVの改善がある', () => {
  assert.match(main, /CSVでダウンロード/);
  assert.match(main, /前年との差/);
  assert.match(main, /週間学習時間の目安/);
  assert.match(main, /資格・訓練の種類や内容で検索/);
  assert.match(main, /指標名で検索/);
  assert.match(main, /値の小さい順/);
});

test('提供元・料金・対象者と学習記録・全国順位の改善がある', () => {
  assert.match(main, /提供元：/);
  assert.match(main, /料金：/);
  assert.match(main, /対象者：/);
  assert.match(main, /利用条件：公式ページの条件/);
  assert.match(main, /今日の学習を記録する/);
  assert.match(main, /直近7日間の合計/);
  assert.match(main, /全国順位（値の大きい順）/);
});
