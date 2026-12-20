import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const CATEGORIES = ['基礎教育','大学・専門教育','IT・デジタル','ビジネス・仕事','語学','資格・専門技能','生活・教養'];

const SOURCES = [
  { name: '文部科学省', url: 'https://www.mext.go.jp/', note: '教育政策・学校教育情報' },
  { name: '厚生労働省', url: 'https://www.mhlw.go.jp/', note: '職業訓練・雇用関連情報' },
  { name: '経済産業省', url: 'https://www.meti.go.jp/', note: 'リスキリング・デジタル人材育成情報' },
  { name: 'e-Stat（政府統計）', url: 'https://www.e-stat.go.jp/', note: '教育・雇用統計' },
];

interface Goal { title: string; category: string; level: string; minutes: string; done: boolean }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN LEARNING OS</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/search">学習コンテンツ検索</a>
        <a href="#/categories">学習分野</a>
        <a href="#/roadmap">学習ロードマップ</a>
        <a href="#/certifications">資格・職業訓練</a>
        <a href="#/regions">地域別</a>
        <a href="#/data">実データ</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN LEARNING OS — 全国学習・教育プラットフォーム</p>
    <p>開発・運用は完全無料です。教材の提供元・利用条件・公式リンクを表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '教材ごとに提供元、利用条件、料金、対象者、更新日、公式リンクを表示します。AIの解説には誤りが含まれる可能性があるため、公式教材との照合を促します。');
}

function loadGoals(): Goal[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-learning-os:goals') ?? '[]') as Goal[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本全国の学習・教育・スキル開発'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['全国学習コンテンツ検索', 'ジャンル・テーマで検索', '#/search'],
    ['学習分野', '基礎教育から資格・教養まで', '#/categories'],
    ['学習ロードマップ', '目標と進捗を管理（このブラウザ内）', '#/roadmap'],
    ['資格・職業訓練', '資格・訓練情報の分類', '#/certifications'],
    ['地域別学習情報', '47都道府県の学習情報', '#/regions'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderSearch(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国学習コンテンツ検索'), notice(),
    el('p', '', '公的データの自動取得は利用条件確認後に段階実装します。現在は学習分野と公式情報へのリンクから探せます。教材本体の無断転載は行いません。'));
  const search = el('input', 'input');
  search.placeholder = '学習ジャンル・テーマで検索';
  search.setAttribute('aria-label', '学習ジャンル・テーマで検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const category of CATEGORIES.filter((c) => !q || c.includes(q))) {
      const card = el('article', 'card');
      card.append(el('h3', '', category), el('p', '', '教材・講座情報：未取得（公式ページで確認）'), el('p', 'meta', '提供元・利用条件・料金・更新日は公式情報で確認してください。'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する学習分野がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sourceCards());
  root.replaceChildren(page);
}

function renderCategories(): void {
  const page = el('section', '');
  page.append(el('h1', '', '学習分野'), notice());
  const details: Record<string, string> = {
    '基礎教育': '国語、数学、理科、社会、英語、情報',
    '大学・専門教育': '経済、経営、法律、工学、情報科学、自然科学、人文・社会科学',
    'IT・デジタル': 'プログラミング、Web開発、AI・機械学習、データ分析、セキュリティ',
    'ビジネス・仕事': '経営、マーケティング、会計、プロジェクト管理、起業',
    '語学': '英語、中国語、韓国語、フランス語、ドイツ語、スペイン語',
    '資格・専門技能': 'IT資格、会計資格、法律資格、医療・福祉資格、国家資格、民間資格',
    '生活・教養': '金融リテラシー、防災、環境、歴史、文化、芸術、デザイン',
  };
  const grid = el('div', 'card-grid');
  for (const category of CATEGORIES) {
    const card = el('article', 'card');
    card.append(el('h3', '', category), el('p', '', details[category]));
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function renderRoadmap(): void {
  const page = el('section', '');
  page.append(el('h1', '', '学習ロードマップ・進捗管理'), notice(),
    el('p', '', '学習目標と進捗はこのブラウザ内にのみ保存され、公開されません。個人情報や学校情報は登録しないでください。'));
  const key = 'japan-learning-os:goals';
  let items = loadGoals();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', '学習目標はまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const toggle = el('button', 'button secondary', item.done ? '完了済み' : '完了にする');
      toggle.type = 'button';
      toggle.addEventListener('click', () => {
        item.done = !item.done;
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／分野：${item.category}／レベル：${item.level}／1日の学習時間：${item.minutes || '未入力'}分`), toggle, del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '学習目標';
  const category = el('select', 'input');
  for (const c of CATEGORIES) { const opt = el('option', '', c); opt.value = c; category.append(opt); }
  const level = el('select', 'input');
  for (const l of ['初心者','中級者','上級者']) { const opt = el('option', '', l); opt.value = l; level.append(opt); }
  const minutes = el('input', 'input'); minutes.type = 'number'; minutes.min = '1'; minutes.placeholder = '1日の学習時間（分）';
  const add = el('button', 'button', '目標を登録する'); add.type = 'submit';
  form.append(title, category, level, minutes, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), category: category.value, level: level.value, minutes: minutes.value.trim(), done: false });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderCertifications(): void {
  const page = el('section', '');
  page.append(el('h1', '', '資格・検定・職業訓練情報'), notice(),
    el('p', '', '資格情報には実施団体や公式情報へのリンクを表示します。試験日程・受験料・受験資格は公式情報で確認してください。公的データの自動取得は利用条件確認後に段階実装します。'));
  const grid = el('div', 'card-grid');
  for (const type of ['国家資格','民間資格','IT資格','会計資格','語学資格','公共職業訓練','求職者支援訓練','リスキリング講座']) {
    const card = el('article', 'card');
    card.append(el('h3', '', type), el('p', '', '資格・訓練情報：未取得（公式ページで確認）'));
    grid.append(card);
  }
  page.append(grid, sourceCards());
  root.replaceChildren(page);
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域別学習情報'), notice());
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '学習支援情報：未取得（自治体公式ページで確認）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '文部科学省、厚生労働省、経済産業省、e-Stat、国立教育政策研究所、大学・研究機関、公共職業訓練機関、資格試験実施団体、公共図書館、自治体を優先して調査します。教材の著作権を尊重し、無許可で教材本体を転載しません。利用条件が確認できないデータは本番公開に使用しません。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージ・クレジットカード登録が必要な構成は採用しません。無料枠を超えた場合は処理を停止・制限します。'),
    el('p', '', 'AIは学習補助に限定します。試験の合格を保証せず、存在しない教材や資格を生成しません。未成年者に不適切な内容を提供しません。'),
    el('p', '', '資格の認定や公的な学歴・単位の付与を行うサービスであるかのような誤認表示をしません。学習記録は本人の同意なしに公開しません。'));
  root.replaceChildren(page);
}

// ---- 実データ（統計ダッシュボード e-Stat） ----
interface StatsIndicator { code: string; name: string; unit: string; stat: string; years: number[]; rows: Array<Array<number | null>> }
interface StatsData { source: string; sourceUrl: string; fetchedAt: string; license: string; note: string; prefectures: string[]; indicators: StatsIndicator[] }

async function renderData(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '実データ（公式統計）'), el('p', 'lead', '公式統計の実データを都道府県別・年次で表示します。値がない年・地域は「データなし」と表示し、0とは扱いません。'));
  const status = el('p', '', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let data: StatsData;
  try {
    const res = await fetch('data/stats.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as StatsData;
  } catch {
    status.textContent = 'データの読み込みに失敗しました（未取得）。時間をおいて再読み込みしてください。';
    return;
  }
  const total = data.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  status.textContent = `出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}／収録：${data.indicators.length}指標・${total.toLocaleString()}件。${data.note}`;
  const indSelect = el('select', 'input');
  indSelect.setAttribute('aria-label', '指標を選択');
  data.indicators.forEach((ind, i) => {
    const opt = el('option', '', `${ind.name}（${ind.unit}）`);
    opt.value = String(i);
    indSelect.append(opt);
  });
  const prefSelect = el('select', 'input');
  prefSelect.setAttribute('aria-label', '都道府県を選択');
  data.prefectures.forEach((pref, i) => {
    const opt = el('option', '', pref);
    opt.value = String(i);
    prefSelect.append(opt);
  });
  const search = el('input', 'input');
  search.placeholder = '都道府県名で絞り込み';
  search.setAttribute('aria-label', '都道府県名で絞り込み');
  const controls = el('div', 'row');
  controls.append(indSelect, prefSelect, search);
  const meta = el('p', 'meta');
  const latestWrap = el('div', 'table-wrap');
  const seriesWrap = el('div', 'table-wrap');
  page.append(controls, meta, el('h2', '', '最新値（都道府県別）'), latestWrap, el('h2', '', '推移（選択した都道府県）'), seriesWrap);
  const fmt = (v: number | null): string => (v === null ? 'データなし' : v.toLocaleString());
  const draw = (): void => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    meta.textContent = `指標：${ind.name}／単位：${ind.unit}／出典統計：${ind.stat}／系列コード：${ind.code}／対象期間：${ind.years[0] ?? '未確認'}〜${ind.years[ind.years.length - 1] ?? '未確認'}年`;
    const q = search.value.trim();
    const latest = data.prefectures.map((pref, i) => {
      let value: number | null = null;
      let year: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { value = v; year = ind.years[j] ?? null; } });
      return { pref, value, year };
    }).filter((r) => !q || r.pref.includes(q))
      .sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    const table = el('table', 'data-table');
    const head = el('tr', '');
    ['都道府県', `最新値（${ind.unit}）`, '対象年'].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    for (const r of latest) {
      const tr = el('tr', '');
      tr.append(el('td', '', r.pref), el('td', '', fmt(r.value)), el('td', '', r.year === null ? 'データなし' : `${r.year}年`));
      table.append(tr);
    }
    latestWrap.replaceChildren(table);
    const pi = Number(prefSelect.value);
    const stable = el('table', 'data-table');
    const shead = el('tr', '');
    shead.append(el('th', '', '年'), el('th', '', `${data.prefectures[pi]}（${ind.unit}）`));
    stable.append(shead);
    ind.years.forEach((year, j) => {
      const tr = el('tr', '');
      tr.append(el('td', '', `${year}年`), el('td', '', fmt(ind.rows[pi]?.[j] ?? null)));
      stable.append(tr);
    });
    seriesWrap.replaceChildren(stable);
  };
  indSelect.addEventListener('change', draw);
  prefSelect.addEventListener('change', draw);
  search.addEventListener('input', draw);
  draw();
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/search')) renderSearch();
  else if (hash.startsWith('#/categories')) renderCategories();
  else if (hash.startsWith('#/roadmap')) renderRoadmap();
  else if (hash.startsWith('#/certifications')) renderCertifications();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
