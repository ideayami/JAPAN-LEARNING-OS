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


interface InfoCard { overview: string; confirmed: string; sourceName: string; url: string }

const CATEGORY_INFO: Record<string, InfoCard> = {
  '基礎教育': {
    overview: '国語、算数・数学、理科、社会、外国語、情報などの学校教育の基礎を学ぶ分野です。',
    confirmed: '学習指導要領は文部科学大臣が告示する教育課程の基準で、小学校・中学校・高等学校などで各教科の内容を示しています。基礎的・基本的な知識や技能の習得と思考力・判断力・表現力の育成がねらいです。',
    sourceName: '文部科学省「学習指導要領」',
    url: 'https://www.mext.go.jp/a_menu/shotou/new-cs/youryou/syo/sou.htm',
  },
  '大学・専門教育': {
    overview: '経済、経営、法律、工学、情報科学、人文・社会科学などを大学レベルで学ぶ分野です。',
    confirmed: '放送大学は学力による入学試験がなく、1科目から学べる選科履修生・科目履修生と、卒業を目指す全科履修生があります。2027年4月入学の出願は第1回が2026年11月26日〜2027年2月28日、第2回が2027年3月1日〜3月15日と案内されています。',
    sourceName: '放送大学「2027年4月入学生募集」',
    url: 'https://www.ouj.ac.jp/lp/2027/',
  },
  'IT・デジタル': {
    overview: 'プログラミング、Web開発、AI・機械学習、データ分析、セキュリティなどを学ぶ分野です。',
    confirmed: 'マナビDXは経済産業省とIPAが運営するデジタル人材育成プラットフォームで、デジタルスキル標準（DSS）に対応した講座を検索できます。受講料無料の講座や、受講費用の補助が受けられる講座も掲載されています。',
    sourceName: '経済産業省・IPA「マナビDX」',
    url: 'https://manabi-dx.ipa.go.jp/',
  },
  'ビジネス・仕事': {
    overview: '経営、マーケティング、会計、プロジェクト管理、起業など仕事に直結する分野です。',
    confirmed: '教育訓練給付金は、働く人の主体的な能力開発を支援する雇用保険の給付制度で、厚生労働大臣が指定した講座を検索システムで探せます。情報処理技術者資格や簿記検定を目指す講座なども指定されています。',
    sourceName: '厚生労働省「教育訓練給付金 検索システム」',
    url: 'https://www.kyufu.mhlw.go.jp/kensaku',
  },
  '語学': {
    overview: '英語などの外国語と、外国人等向けの日本語教育を含む分野です。',
    confirmed: '日本語教育の推進に関する法律（令和元年法律第48号）は2019年6月28日に公布・施行され、国・地方公共団体・事業主の責務や基本方針の策定などが定められています。英語については実用英語技能検定（英検）が文部科学省後援で実施されています。',
    sourceName: '文化庁「日本語教育の推進に関する法律の施行について」',
    url: 'https://www.bunka.go.jp/seisaku/bunka_gyosei/shokan_horei/other/suishin_houritsu/1418260.html',
  },
  '資格・専門技能': {
    overview: 'IT資格、会計資格、技能検定などの資格取得と専門技能の習得を目指す分野です。',
    confirmed: '技能検定は働く上で必要な技能の習得レベルを評価する国家検定制度で、機械加工や建築大工、ファイナンシャル・プランニングなど133職種の試験があります。合格すると合格証書が交付され「技能士」と名乗れます。',
    sourceName: '厚生労働省「技能検定制度とは（技のとびら）」',
    url: 'https://waza.mhlw.go.jp/kenteiseido/index.html',
  },
  '生活・教養': {
    overview: '金融リテラシー、防災、環境、歴史、文化、芸術など暮らしと教養の分野です。',
    confirmed: '金融経済教育は、金融や経済の基礎知識と、自立した個人として判断・意思決定する能力（金融経済リテラシー）を身につける教育と位置付けられています。家計管理と生活設計の理解が前提とされています。',
    sourceName: '金融庁 金融経済教育研究会報告書',
    url: 'https://www.fsa.go.jp/frtc/kenkyu/20130430/01.pdf',
  },
};

const CERT_INFO: Record<string, InfoCard> = {
  '国家資格': {
    overview: '法律に基づき国が認定・検定する資格です。',
    confirmed: '技能検定は国家検定制度で133職種があり、実技試験と学科試験の両方に合格する必要があります。等級は1級・2級・3級のほか単一等級や特級があります。',
    sourceName: '厚生労働省「技能検定制度とは（技のとびら）」',
    url: 'https://waza.mhlw.go.jp/kenteiseido/index.html',
  },
  '民間資格': {
    overview: '民間の団体・企業が独自の基準で実施する検定・資格です。',
    confirmed: '文部科学省後援は行事ごとに主催者が申請して受けるもので、国の認定ではありません。民間資格全体を網羅する統一的な公式一覧は確認できなかったため、その点は未確認として残します。受検前に実施団体の公式案内で確認してください。',
    sourceName: '文部科学省後援の考え方（実施団体公式案内で確認）',
    url: 'https://www.mext.go.jp/',
  },
  'IT資格': {
    overview: '情報処理技術者試験など、ITの知識・技能を証明する資格です。',
    confirmed: '情報処理技術者試験は「情報処理の促進に関する法律」に基づく国家試験で、ITパスポート試験から高度試験まで13の試験区分があります。ITパスポート・情報セキュリティマネジメント・基本情報技術者はCBT方式で随時実施され、受験手数料は7,500円です。',
    sourceName: 'IPA「試験区分一覧」',
    url: 'https://www.ipa.go.jp/shiken/kubun/list.html',
  },
  '会計資格': {
    overview: '簿記検定など、会計・経理の知識と技能を証明する資格です。',
    confirmed: '日商簿記検定は日本商工会議所・各地商工会議所が主催し、昭和29年から施行されています。1級は高度な商業簿記・会計学・工業簿記・原価計算、2級は高度な商業簿記・工業簿記、3級は基本的な商業簿記を修得した程度とされています。',
    sourceName: '日本商工会議所「簿記検定試験」',
    url: 'https://www.kentei.ne.jp/wp/wp-content/uploads/2017/05/bokisyokyu.pdf',
  },
  '語学資格': {
    overview: '英検など、外国語の運用能力を証明する資格です。',
    confirmed: '実用英語技能検定（英検）は公益財団法人日本英語検定協会が実施し、文部科学省後援のもとで行われています。1級〜3級は4技能、4級・5級は3技能を総合的に判定します。2026年度の従来型は年3回実施と案内されています。',
    sourceName: '日本英語検定協会「2026年度 実用英語技能検定 試験日程」',
    url: 'https://www.eiken.or.jp/eiken/info/2025/pdf/20251112_info_eiken2026.pdf',
  },
  '公共職業訓練': {
    overview: '主に雇用保険を受給している求職者を対象とする公的職業訓練です。',
    confirmed: 'ハロートレーニング（公共職業訓練・求職者支援訓練）は、希望する仕事に就くために必要な職業スキルや知識を習得できる公的制度です。受講料は原則無料（テキスト代は自己負担）で、相談・申込はハローワークが窓口です。',
    sourceName: '厚生労働省「ハロートレーニング」',
    url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/jinzaikaihatsu/hellotraining_top.html',
  },
  '求職者支援訓練': {
    overview: '主に雇用保険を受給できない求職者を対象とする職業訓練です。',
    confirmed: '求職者支援制度は、月10万円の生活支援の給付金を受給しながら無料の職業訓練を受講できる制度です。訓練期間は2か月から6か月で、ビジネスパソコン、IT、医療事務、介護福祉などのコースがあります。要件を満たす必要があります。',
    sourceName: '厚生労働省「求職者支援制度のご案内」',
    url: 'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/koyou/kyushokusha_shien/index.html',
  },
  'リスキリング講座': {
    overview: '社会人が専門性を身につけてキャリアアップを図る講座です。',
    confirmed: '第四次産業革命スキル習得講座認定制度は、IT・データを中心とした分野で専門的・実践的な教育訓練講座を経済産業大臣が認定する制度です。講座認定は年2回行われ、認定の有効期間は3年間です。',
    sourceName: '経済産業省「第四次産業革命スキル習得講座認定制度」',
    url: 'https://www.meti.go.jp/policy/economy/jinzai/reskillprograms/index.html',
  },
};


// 教材・講座ごとに提供元・料金・対象者を表示する（金額などは公式ページ確認を促し、推測しない）
const CARD_META: Record<string, { provider: string; fee: string; target: string }> = {
  '基礎教育': { provider: '文部科学省', fee: '公立学校の授業料等は法令・自治体により異なります（公式ページで確認）', target: '小学生・中学生・高校生など' },
  '大学・専門教育': { provider: '放送大学学園', fee: '有料（授業料等の金額は公式ページで確認）', target: '学び直しを希望する人（履修区分ごとに条件あり）' },
  'IT・デジタル': { provider: '経済産業省・IPA', fee: '無料の講座と有料の講座があり、講座ごとに異なります', target: 'デジタルスキルを学びたい社会人など' },
  'ビジネス・仕事': { provider: '厚生労働省（指定講座の実施機関）', fee: '講座ごとに異なります（給付には条件あり）', target: '雇用保険の被保険者・被保険者だった人など' },
  '語学': { provider: '文化庁ほか', fee: '講座・検定ごとに異なります', target: '日本語学習者・外国語学習者' },
  '資格・専門技能': { provider: '厚生労働省・都道府県職業能力開発協会など', fee: '受検手数料は職種・等級ごとに異なります（公式ページで確認）', target: '技能の習得レベルを証明したい人' },
  '生活・教養': { provider: '金融庁ほか', fee: '資料の閲覧は無料（講座は提供元ごとに異なります）', target: '一般の学習者' },
  '国家資格': { provider: '厚生労働省・都道府県職業能力開発協会など', fee: '受検手数料は職種・等級ごとに異なります（公式ページで確認）', target: '技能の習得レベルを証明したい人' },
  '民間資格': { provider: '各実施団体', fee: '検定ごとに異なります（実施団体の公式案内で確認）', target: '受検希望者' },
  'IT資格': { provider: 'IPA（情報処理推進機構）', fee: 'ITパスポートなど3区分は7,500円（他区分は公式ページで確認）', target: 'IT人材・学生など' },
  '会計資格': { provider: '日本商工会議所・各地商工会議所', fee: '受験料は級ごとに異なります（公式ページで確認）', target: '経理・会計を学ぶ人' },
  '語学資格': { provider: '日本英語検定協会', fee: '検定料は級・方式ごとに異なります（公式ページで確認）', target: '英語学習者' },
  '公共職業訓練': { provider: '厚生労働省・都道府県・高齢・障害・求職者雇用支援機構', fee: '受講料は原則無料（テキスト代は自己負担）', target: '主に雇用保険を受給している求職者' },
  '求職者支援訓練': { provider: '厚生労働省・認定を受けた民間教育訓練機関', fee: '受講料は無料（要件あり。生活支援の給付金にも条件あり）', target: '主に雇用保険を受給できない求職者' },
  'リスキリング講座': { provider: '経済産業省（認定講座の実施機関）', fee: '講座ごとに異なります（給付対象の講座あり）', target: '専門性を身につけたい社会人' },
};

function infoCard(title: string, info: InfoCard): HTMLElement {
  const card = el('article', 'card');
  const link = el('a', 'button secondary', '公式ページを開く');
  link.href = info.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
  const meta = CARD_META[title];
  card.append(
    el('h3', '', title),
    el('p', '', `概要：${info.overview}`),
    el('p', '', `確認した内容：${info.confirmed}`),
    ...(meta ? [
      el('p', '', `提供元：${meta.provider}`),
      el('p', '', `料金：${meta.fee}`),
      el('p', '', `対象者：${meta.target}`),
    ] : []),
    el('p', '', '利用条件：公式ページの条件に従ってください。本サイトは教材本体を転載せず、公式ページへの案内にとどめます。'),
    el('p', 'meta', `出典：${info.sourceName}（${info.url}）／更新・確認日：2026-12-20／確認状態：公式情報で確認`),
    link,
  );
  return card;
}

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
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '確認状態：公式情報で確認（確認日：2026-12-20）'), link);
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
    el('p', '', '学習分野ごとに、公式情報で確認した概要と出典・公式リンクを表示します。教材本体の無断転載は行いません。'));
  const search = el('input', 'input');
  search.placeholder = '学習ジャンル・テーマで検索';
  search.setAttribute('aria-label', '学習ジャンル・テーマで検索');
  const feeFilter = el('select', 'input');
  feeFilter.setAttribute('aria-label', '料金で絞り込み');
  for (const [value, label] of [['all', '料金：すべて'], ['free', '料金：無料で学べるものを含む']] as const) {
    const opt = el('option', '', label);
    opt.value = value;
    feeFilter.append(opt);
  }
  const list = el('div', 'card-grid');
  const count = el('p', 'meta');
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const category of CATEGORIES.filter((c) => (!q || c.includes(q) || (CATEGORY_INFO[c]?.overview.includes(q) ?? false) || (CATEGORY_INFO[c]?.confirmed.includes(q) ?? false)) && (feeFilter.value !== 'free' || (CARD_META[c]?.fee.includes('無料') ?? false)))) {
      const info = CATEGORY_INFO[category];
      if (info) list.append(infoCard(category, info));
    }
    count.textContent = `${list.children.length}件の学習分野を表示しています（全${CATEGORIES.length}分野）`;
    if (!list.children.length) list.append(el('p', '', '該当する学習分野がありません。'));
  };
  search.addEventListener('input', draw);
  feeFilter.addEventListener('change', draw);
  draw();
  page.append(search, feeFilter, count, list, sourceCards());
  root.replaceChildren(page);
}

function renderCategories(): void {
  const page = el('section', '');
  page.append(el('h1', '', '学習分野'), notice());
  const grid = el('div', 'card-grid');
  for (const category of CATEGORIES) {
    const info = CATEGORY_INFO[category];
    if (info) grid.append(infoCard(category, info));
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
  const summary = el('p', 'meta');
  const exportButton = el('button', 'button secondary', '目標をJSONで書き出す（このブラウザ内）');
  exportButton.type = 'button';
  exportButton.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = el('a', '');
    a.href = url; a.download = 'japan-learning-os-goals.json'; a.click();
    URL.revokeObjectURL(url);
  });
  const draw = () => {
    card.replaceChildren();
    const doneCount = items.filter((x) => x.done).length;
    const weekly = items.filter((x) => !x.done).reduce((sum, x) => sum + (Number(x.minutes) || 0) * 7, 0);
    summary.textContent = items.length
      ? `目標${items.length}件中${doneCount}件完了（${Math.round((doneCount / items.length) * 100)}％）／未完了目標の週間学習時間の目安：${weekly.toLocaleString()}分`
      : '学習目標はまだありません。下のフォームから登録できます。';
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
  const logKey = 'japan-learning-os:study-log';
  interface StudyLog { date: string; minutes: number }
  const loadLogs = (): StudyLog[] => {
    try {
      const parsed = JSON.parse(localStorage.getItem(logKey) ?? '[]') as StudyLog[];
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x?.date === 'string' && Number.isFinite(x?.minutes)) : [];
    } catch { return []; }
  };
  let logs = loadLogs();
  const logCard = el('div', 'card');
  const drawLogs = () => {
    logCard.replaceChildren(el('h2', '', '学習記録（このブラウザ内のみ・非公開）'));
    const today = new Date();
    const dayKey = (d: Date) => d.toLocaleDateString('sv-SE');
    const weekAgo = new Date(today); weekAgo.setDate(weekAgo.getDate() - 6);
    const weekTotal = logs.filter((x) => x.date >= dayKey(weekAgo) && x.date <= dayKey(today)).reduce((sum, x) => sum + x.minutes, 0);
    const monthAgo = new Date(today); monthAgo.setDate(monthAgo.getDate() - 29);
    const monthTotal = logs.filter((x) => x.date >= dayKey(monthAgo) && x.date <= dayKey(today)).reduce((sum, x) => sum + x.minutes, 0);
    const todayTotal = logs.filter((x) => x.date === dayKey(today)).reduce((sum, x) => sum + x.minutes, 0);
    const loggedDays = new Set(logs.map((x) => x.date));
    let streak = 0;
    const cursor = new Date(today);
    if (!loggedDays.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
    while (loggedDays.has(dayKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
    logCard.append(el('p', 'meta', `今日の学習時間：${todayTotal.toLocaleString()}分／直近7日間の合計：${weekTotal.toLocaleString()}分／直近30日間の合計：${monthTotal.toLocaleString()}分／連続記録：${streak}日／記録${logs.length}件。学習記録は同意なしに公開されません。`));
    if (!logs.length) logCard.append(el('p', '', '学習記録はまだありません。'));
    for (const log of [...logs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 14)) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        logs = logs.filter((x) => x !== log);
        localStorage.setItem(logKey, JSON.stringify(logs));
        drawLogs();
      });
      row.append(el('span', '', `${log.date}：${log.minutes.toLocaleString()}分`), del);
      logCard.append(row);
    }
    const logForm = el('form', 'form');
    const logMinutes = el('input', 'input');
    logMinutes.type = 'number'; logMinutes.min = '1'; logMinutes.required = true;
    logMinutes.placeholder = '今日の学習時間（分）';
    logMinutes.setAttribute('aria-label', '今日の学習時間（分）');
    const logAdd = el('button', 'button', '今日の学習を記録する');
    logAdd.type = 'submit';
    logForm.append(logMinutes, logAdd);
    logForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = Number(logMinutes.value);
      if (!Number.isFinite(value) || value <= 0) return;
      logs.unshift({ date: dayKey(new Date()), minutes: value });
      localStorage.setItem(logKey, JSON.stringify(logs));
      drawLogs();
    });
    logCard.append(logForm);
  };
  drawLogs();
  page.append(summary, exportButton, card, form, logCard);
  root.replaceChildren(page);
}

function renderCertifications(): void {
  const page = el('section', '');
  page.append(el('h1', '', '資格・検定・職業訓練情報'), notice(),
    el('p', '', '資格・訓練の種類ごとに、公式情報で確認した概要と出典・公式リンクを表示します。最新の試験日程・受験料・受験資格は公式ページで確認してください。合格を保証するものではありません。'));
  const search = el('input', 'input');
  search.placeholder = '資格・訓練の種類や内容で検索（例：IT、簿記、訓練）';
  search.setAttribute('aria-label', '資格・訓練を検索');
  const feeFilter = el('select', 'input');
  feeFilter.setAttribute('aria-label', '料金で絞り込み');
  for (const [value, label] of [['all', '料金：すべて'], ['free', '料金：無料で受けられるものを含む']] as const) {
    const opt = el('option', '', label);
    opt.value = value;
    feeFilter.append(opt);
  }
  const count = el('p', 'meta');
  const grid = el('div', 'card-grid');
  const draw = () => {
    grid.replaceChildren();
    const q = search.value.trim();
    for (const type of Object.keys(CERT_INFO)) {
      const info = CERT_INFO[type];
      if (info && (!q || type.includes(q) || info.overview.includes(q) || info.confirmed.includes(q)) && (feeFilter.value !== 'free' || (CARD_META[type]?.fee.includes('無料') ?? false))) grid.append(infoCard(type, info));
    }
    count.textContent = `${grid.children.length}件を表示しています（全${Object.keys(CERT_INFO).length}種類）`;
    if (!grid.children.length) grid.append(el('p', '', '該当する資格・訓練がありません。'));
  };
  search.addEventListener('input', draw);
  feeFilter.addEventListener('change', draw);
  draw();
  page.append(search, feeFilter, count, grid, sourceCards());
  root.replaceChildren(page);
}

async function renderRegions(): Promise<void> {
  const page = el('section', '');
  page.append(el('h1', '', '地域別学習情報'), notice(),
    el('p', '', '都道府県ごとに、公式統計で確認した学校数・図書館数の最新値を表示します。詳しい推移は「実データ」ページで確認できます。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const status = el('p', '', '公式統計を読み込んでいます…');
  page.append(search, status, list);
  root.replaceChildren(page);
  let data: StatsData | null = null;
  try {
    const res = await fetch('data/stats.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as StatsData;
  } catch {
    status.textContent = '公式統計の読み込みに失敗しました。時間をおいて再読み込みしてください。';
    return;
  }
  status.textContent = `出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}／確認日：2026-12-20／確認状態：公式情報で確認`;
  const wanted = ['幼稚園数', '認定こども園数', '小学校数', '中学校数', '高等学校数', '大学数', '図書館数', '公民館数', '青少年教育施設数'];
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    PREFECTURES.forEach((pref, pi) => {
      if (q && !pref.includes(q)) return;
      const card = el('article', 'card');
      card.append(el('h3', '', pref));
      for (const name of wanted) {
        const ind = data?.indicators.find((i) => i.name === name);
        if (!ind) continue;
        let value: number | null = null;
        let year: number | null = null;
        (ind.rows[pi] ?? []).forEach((v, j) => { if (v !== null) { value = v; year = ind.years[j] ?? null; } });
        card.append(el('p', '', value === null || year === null
          ? `${name}：データなし（出典統計：${ind.stat}）`
          : `${name}：${(value as number).toLocaleString()}${ind.unit}（${year}年、出典統計：${ind.stat}）`));
      }
      card.append(el('p', 'meta', '確認日：2026-12-20／確認状態：公式情報で確認'));
      list.append(card);
    });
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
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
  page.append(el('h1', '', '実データ（公式統計）'), el('p', 'lead', '学校数・児童生徒学生数・教員数・進学率・図書館・公民館・博物館などの公式統計を都道府県別・年次で表示します。値がない年・地域は「データなし」と表示し、0とは扱いません。教材本体は転載せず、公式ページへの案内にとどめます。'));
  const status = el('p', '', 'データを読み込んでいます…');
  page.append(status);
  root.replaceChildren(page);
  let data: StatsData;
  try {
    const res = await fetch('data/stats.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    data = (await res.json()) as StatsData;
  } catch {
    status.textContent = 'データの読み込みに失敗しました。時間をおいて再読み込みしてください。';
    return;
  }
  const total = data.indicators.reduce((sum, ind) => sum + ind.rows.flat().filter((v) => v !== null).length, 0);
  status.textContent = `出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}／収録：${data.indicators.length}指標・${total.toLocaleString()}件。${data.note}`;
  const indSearch = el('input', 'input');
  indSearch.placeholder = '指標名で検索（例：図書館、進学率、認定こども園）';
  indSearch.setAttribute('aria-label', '指標名で検索');
  const indSelect = el('select', 'input');
  indSelect.setAttribute('aria-label', '指標を選択');
  const fillIndicators = (): void => {
    const q = indSearch.value.trim();
    const current = indSelect.value;
    indSelect.replaceChildren();
    data.indicators.forEach((ind, i) => {
      if (q && !ind.name.includes(q) && !ind.stat.includes(q)) return;
      const opt = el('option', '', `${ind.name}（${ind.unit}）`);
      opt.value = String(i);
      indSelect.append(opt);
    });
    if (!indSelect.children.length) {
      const opt = el('option', '', '該当する指標がありません');
      opt.value = '0';
      indSelect.append(opt);
    } else if ([...indSelect.options].some((o) => o.value === current)) {
      indSelect.value = current;
    }
  };
  fillIndicators();
  const sortSelect = el('select', 'input');
  sortSelect.setAttribute('aria-label', '最新値の並び順');
  for (const [value, label] of [['desc', '値の大きい順'], ['asc', '値の小さい順'], ['pref', '都道府県順']] as const) {
    const opt = el('option', '', label);
    opt.value = value;
    sortSelect.append(opt);
  }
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
  controls.append(indSearch, indSelect, prefSelect, search, sortSelect);
  const meta = el('p', 'meta');
  const summary = el('p', '');
  const csvButton = el('button', 'button secondary', '表示中の最新値をCSVでダウンロード（出典付き）');
  csvButton.type = 'button';
  const latestWrap = el('div', 'table-wrap');
  const seriesWrap = el('div', 'table-wrap');
  page.append(controls, meta, summary, csvButton, el('h2', '', '最新値（都道府県別）'), latestWrap, el('h2', '', '推移（選択した都道府県）'), seriesWrap);
  const fmt = (v: number | null): string => (v === null ? 'データなし' : v.toLocaleString());
  const draw = (): void => {
    const ind = data.indicators[Number(indSelect.value)] ?? data.indicators[0]!;
    meta.textContent = `指標：${ind.name}／単位：${ind.unit}／出典統計：${ind.stat}／系列コード：${ind.code}／対象期間：${ind.years[0] ?? 'データなし'}〜${ind.years[ind.years.length - 1] ?? 'データなし'}年`;
    const q = search.value.trim();
    const latest = data.prefectures.map((pref, i) => {
      let value: number | null = null;
      let year: number | null = null;
      (ind.rows[i] ?? []).forEach((v, j) => { if (v !== null) { value = v; year = ind.years[j] ?? null; } });
      return { pref, value, year };
    }).filter((r) => !q || r.pref.includes(q));
    if (sortSelect.value === 'desc') latest.sort((a, b) => (b.value ?? -Infinity) - (a.value ?? -Infinity));
    else if (sortSelect.value === 'asc') latest.sort((a, b) => (a.value ?? Infinity) - (b.value ?? Infinity));
    const vals: number[] = latest.flatMap((r) => (r.value === null ? [] : [r.value]));
    const selectedPref = data.prefectures[Number(prefSelect.value)] ?? '';
    let selectedValue: number | null = null;
    let selectedYear: number | null = null;
    (ind.rows[Number(prefSelect.value)] ?? []).forEach((v, j) => { if (v !== null) { selectedValue = v; selectedYear = ind.years[j] ?? null; } });
    const average: number | null = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : null;
    summary.textContent = vals.length && average !== null
      ? `要約（表示中の都道府県の最新値）：最大 ${Math.max(...vals).toLocaleString()}${ind.unit}／最小 ${Math.min(...vals).toLocaleString()}${ind.unit}／平均 ${average.toLocaleString(undefined, { maximumFractionDigits: 1 })}${ind.unit}（${vals.length}都道府県）`
        + (selectedValue !== null
          ? `／${selectedPref}：${(selectedValue as number).toLocaleString()}${ind.unit}（${selectedYear}年、表示中の平均との差 ${(selectedValue as number) - average > 0 ? '+' : ''}${((selectedValue as number) - average).toLocaleString(undefined, { maximumFractionDigits: 1 })}${ind.unit}）`
          : `／${selectedPref}：データなし`)
      : '要約：表示できる最新値がありません。';
    csvButton.onclick = () => {
      const esc = (v: string) => `"${v.replaceAll('"', '""')}"`;
      const lines = [
        `# 出典：${data.source}（${data.sourceUrl}）／取得日：${data.fetchedAt}／利用条件：${data.license}`,
        `# 指標：${ind.name}／単位：${ind.unit}／出典統計：${ind.stat}／系列コード：${ind.code}`,
        ['都道府県', `最新値（${ind.unit}）`, '対象年'].map(esc).join(','),
        ...latest.map((r) => [r.pref, r.value === null ? 'データなし' : String(r.value), r.year === null ? 'データなし' : String(r.year)].map(esc).join(',')),
      ];
      const blob = new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = el('a', '');
      a.href = url; a.download = `japan-learning-os-${ind.code}.csv`; a.click();
      URL.revokeObjectURL(url);
    };
    const allLatest = data.prefectures.map((pref, i) => {
      let value: number | null = null;
      (ind.rows[i] ?? []).forEach((v) => { if (v !== null) value = v; });
      return { pref, value };
    });
    const rankOf = (value: number | null): string => value === null
      ? 'データなし'
      : `${allLatest.filter((r) => r.value !== null && r.value > value).length + 1}位`;
    const table = el('table', 'data-table');
    const head = el('tr', '');
    ['都道府県', `最新値（${ind.unit}）`, '対象年', '全国順位（値の大きい順）'].forEach((h) => head.append(el('th', '', h)));
    table.append(head);
    for (const r of latest) {
      const tr = el('tr', '');
      tr.append(el('td', '', r.pref), el('td', '', fmt(r.value)), el('td', '', r.year === null ? 'データなし' : `${r.year}年`), el('td', '', rankOf(r.value)));
      table.append(tr);
    }
    latestWrap.replaceChildren(table);
    const pi = Number(prefSelect.value);
    const stable = el('table', 'data-table');
    const shead = el('tr', '');
    shead.append(el('th', '', '年'), el('th', '', `${data.prefectures[pi]}（${ind.unit}）`), el('th', '', '前年との差'));
    stable.append(shead);
    ind.years.forEach((year, j) => {
      const tr = el('tr', '');
      const cur = ind.rows[pi]?.[j] ?? null;
      const prev = j > 0 ? (ind.rows[pi]?.[j - 1] ?? null) : null;
      const diff = cur !== null && prev !== null && ind.years[j]! - ind.years[j - 1]! === 1
        ? `${cur - prev > 0 ? '+' : ''}${(cur - prev).toLocaleString()}`
        : 'データなし';
      tr.append(el('td', '', `${year}年`), el('td', '', fmt(cur)), el('td', '', diff));
      stable.append(tr);
    });
    seriesWrap.replaceChildren(stable);
  };
  indSearch.addEventListener('input', () => { fillIndicators(); draw(); });
  indSelect.addEventListener('change', draw);
  prefSelect.addEventListener('change', draw);
  search.addEventListener('input', draw);
  sortSelect.addEventListener('change', draw);
  draw();
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/search')) renderSearch();
  else if (hash.startsWith('#/categories')) renderCategories();
  else if (hash.startsWith('#/roadmap')) renderRoadmap();
  else if (hash.startsWith('#/certifications')) renderCertifications();
  else if (hash.startsWith('#/regions')) void renderRegions();
  else if (hash.startsWith('#/data')) void renderData();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
