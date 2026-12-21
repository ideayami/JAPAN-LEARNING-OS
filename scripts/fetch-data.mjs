/**
 * 統計ダッシュボード（e-Stat）WebAPI から教育関連指標（都道府県別・年次）を取得し、
 * public/data/stats.json に未収録の指標だけを追加する。
 * 利用条件: 政府標準利用規約（PDL1.0）。出典表示のうえ利用。
 * 実行: node scripts/fetch-data.mjs
 * 値がない年・地域は null（データなし）として保持し、0で埋めない。
 */
import { readFile, writeFile } from 'node:fs/promises';

const API = 'https://dashboard.e-stat.go.jp/api/1.0/Json';
const MIN_YEAR = 1990;
const MAX_YEAR = 2026;

// 系列コードは getIndicatorInfo 検索で実在を確認したもの（2026-12-20確認）
const WANTED = [
  ['1201010100000010000', '幼稚園数', '園'],
  ['1201050300000010000', '小学校児童数', '人'],
  ['1201050400000010000', '中学校生徒数', '人'],
  ['1201050500000010000', '高等学校生徒数', '人'],
  ['1201050900000010000', '短期大学学生数', '人'],
  ['1201051000000010000', '大学学生数', '人'],
  ['1201051300000010000', '各種学校生徒数', '人'],
  ['1201040100000010000', '幼稚園教員数', '人'],
  ['1201040500000010000', '高等学校教員数', '人'],
  ['1201040900000010000', '短期大学教員数', '人'],
  ['1201041000000010000', '大学教員数', '人'],
  ['1201110400010020010', '中学校卒業者の進学率', '%'],
  ['1201110500010020010', '高等学校卒業者の進学率', '%'],
  ['1202010200000010010', '公民館数', '館'],
  ['1202010300000010010', '公民館類似施設数', '館'],
  ['1202010500000010010', '博物館数', '館'],
  ['1202020400000010010', '図書館職員数', '人'],
  ['1202060400000010010', '図書館蔵書数', '冊'],
  ['1201051200000010100', '専修学校生徒数（専門課程）', '人'],
  ['1201051200000010010', '専修学校生徒数（工業関係）', '人'],
  ['1201051200000010030', '専修学校生徒数（医療関係）', '人'],
  ['1201051200000010070', '専修学校生徒数（服飾・家政関係）', '人'],
  ['1201051200000010080', '専修学校生徒数（文化・教養関係）', '人'],
  ['1201050300002010010', '教育用コンピュータ1台当たりの児童数（小学校）', '人'],
  ['1201050400002010010', '教育用コンピュータ1台当たりの生徒数（中学校）', '人'],
  ['1201050500002010010', '教育用コンピュータ1台当たりの生徒数（高等学校）', '人'],
  ['1202011000000010010', '生涯学習・社会教育関係法人数', '法人'],
  ['1201010600000010000', '中等教育学校数', '校'],
  ['1201011300000010000', '各種学校数', '校'],
  ['1201011400000010000', '特別支援学校数', '校'],
  ['1201011500000010000', '義務教育学校数', '校'],
  ['1201030100000010000', '幼稚園学級数', '学級'],
  ['1201030300000010000', '小学校学級数', '学級'],
  ['1201030400000010000', '中学校学級数', '学級'],
  ['1201040600000010000', '中等教育学校教員数', '人'],
  ['1201041500000010000', '義務教育学校教員数', '人'],
  ['1201060300000110030', '小学校長期欠席児童数（不登校）', '人'],
  ['1201060400000110030', '中学校長期欠席生徒数（不登校）', '人'],
  ['1201110100000010000', '幼稚園修了者数', '人'],
  ['1201110400000010000', '中学校卒業者数', '人'],
  ['1201110500000010000', '高等学校卒業者数', '人'],
  ['1201110900000010000', '短期大学卒業者数', '人'],
  ['1201111000000010000', '大学卒業者数', '人'],
  ['1201130900000010000', '短期大学入学者数', '人'],
  ['1201131000000010000', '大学入学者数', '人'],
  ['1201600302000020010', 'デジタル教科書の整備率（小学校）', '%'],
  ['1201600402000020010', 'デジタル教科書の整備率（中学校）', '%'],
  ['1201600304000020010', '普通教室の大型提示装置整備率（小学校）', '%'],
  ['1201600305000010010', '児童生徒一人当たりの学習用PC台数（小学校）', '台'],
  ['1202010600000010010', '博物館類似施設数', '館'],
  ['1202020000000010010', '社会教育関係職員数', '人'],
  // 2026-12-21にgetIndicatorInfoで実在と都道府県別・年次を確認して追加
  ['1201010200000010000', '認定こども園数', '園'],
  ['1201130700000010000', '短期大学・大学入学者数', '人'],
  ['1202010700000010010', '青少年教育施設数', '施設'],
  ['1202010800000010010', '女性教育施設数', '施設'],
  ['1202010900000010010', '劇場、音楽堂等数', '施設'],
  ['1202020200000010010', '公民館職員数', '人'],
  ['1202020500000010010', '博物館職員数', '人'],
];

const asArray = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
const pick = (o, n) => {
  if (!o || typeof o !== 'object') return undefined;
  const t = n.toLowerCase();
  const k = Object.keys(o).find((k) => k.replace(/^@/, '').toLowerCase() === t);
  return k === undefined ? undefined : o[k];
};

const path = new URL('../public/data/stats.json', import.meta.url);
const data = JSON.parse(await readFile(path, 'utf8'));
const existing = new Set(data.indicators.map((i) => i.code));
const prefIndex = new Map(data.prefectures.map((p, i) => [`${String(i + 1).padStart(2, '0')}000`, i]));

let added = 0;
let addedValues = 0;
for (const [code, name, unit] of WANTED) {
  if (existing.has(code)) { console.log('skip existing', code, name); continue; }
  const url = new URL(`${API}/getData`);
  for (const [k, v] of Object.entries({ Lang: 'JP', IndicatorCode: code, Cycle: '3', RegionalRank: '3', IsSeasonalAdjustment: '1', MetaGetFlg: 'Y' })) url.searchParams.set(k, v);
  const res = await fetch(url, { signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const json = await res.json();
  const root = json.GET_STATS;
  if (String(pick(root?.RESULT, 'status')) !== '0') throw new Error(`${name}: API status ${pick(root?.RESULT, 'status')}`);
  const sd = root.STATISTICAL_DATA;
  const statNames = asArray(sd?.TABLE_INF?.STAT_NAME).map((s) => s.$).filter(Boolean);
  const values = new Map();
  const years = new Set();
  for (const row of asArray(sd?.DATA_INF?.DATA_OBJ)) {
    const v = row.VALUE;
    const pi = prefIndex.get(String(pick(v, 'regionCode')));
    const m = /^(\d{4})CY00$/.exec(String(pick(v, 'time')));
    if (pi === undefined || !m) continue;
    if (String(pick(v, 'indicator')) !== code) continue;
    const year = Number(m[1]);
    if (year < MIN_YEAR || year > MAX_YEAR) continue;
    const text = String(v.$ ?? '').replaceAll(',', '').trim();
    const num = text === '' ? null : Number(text);
    values.set(`${pi}:${year}`, Number.isFinite(num) ? num : null);
    years.add(year);
  }
  if (values.size === 0) throw new Error(`${name}: データ0件`);
  const sortedYears = [...years].sort((a, b) => a - b);
  const rows = data.prefectures.map((_, pi) => sortedYears.map((y) => values.get(`${pi}:${y}`) ?? null));
  const count = rows.flat().filter((v) => v !== null).length;
  data.indicators.push({ code, name, unit, stat: statNames.join('・') || '統計ダッシュボード', years: sortedYears, rows });
  added += 1; addedValues += count;
  console.log('added', code, name, sortedYears[0], '-', sortedYears[sortedYears.length - 1], count, '件', statNames.join('・'));
}
data.fetchedAt = '2026-12-21';
await writeFile(path, JSON.stringify(data));
console.log(`追加 ${added}指標・${addedValues}件 / 合計 ${data.indicators.length}指標`);
