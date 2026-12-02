/* =========================================================
   網站內容：改文字、加文件夾都在這裡
   - 每一列（row）是一層文件夾，第一個是主文件夾，後面最多兩個是同一層的小標籤
   - color 對應 style.css 裡的 --f-xxx 顏色：brown / blue / yellow / sage / red / navy
   - extra 可放特殊內容：'features' | 'flow'（搭配 steps）| 'team'
   - group 可指定麵包屑與登記單上的分類（預設是同一列的主文件夾）
   ========================================================= */

// TODO：DiuLa! 的網址；還沒有的話留空，按鈕會顯示「即將上線」
const DIULA_URL = 'https://diula.co/';

// 指導老師：放在組員上方
const ADVISOR = { role: 'PROJECT ADVISOR', name: '吳林展', photo: 'images/team/advisor-wu.webp' };

// 組員：照片卡上已經有姓名和職位，網頁只放照片。順序＝PM、MARKETING、DEVELOPER、VISUAL DESIGNER
const TEAM = [
  { role: 'PM', name: '卓筱婷', photo: 'images/team/pm-cho.webp' },
  { role: 'MARKETING', name: '孫于晴', photo: 'images/team/marketing-sun.webp' },
  { role: 'MARKETING', name: '繆宜君', photo: 'images/team/marketing-miao.webp' },
  { role: 'DEVELOPER', name: '王惟賢', photo: 'images/team/developer-wang.webp' },
  { role: 'DEVELOPER', name: '謝旻', photo: 'images/team/developer-hsieh.webp' },
  { role: 'VISUAL DESIGNER', name: '張祖寧', photo: 'images/team/designer-chang.webp' },
];

// App 首頁示意圖上的四大入口
const APP_HOME = [
  { title: '尋找遺失物', items: [['search', '跨平台尋找遺失物'], ['threads', 'Threads 尋找遺失物']] },
  { title: '登錄拾獲物', items: [['idcard', '證件類遺失物登錄'], ['item', '非證件類遺失物登錄']] },
];

// 首頁「DiuLa! 功能」的重點功能：<em> 包住的字會放大變紅；<wbr> 是可以換行的位置；desc 是選填的一行說明（建議 20 字內）
// note 是點開後便條上的內容，可以放多段：note: ['第一段', '第二段']（TODO：補上內容）
const POINTS = [
  // ---- 尋找遺失物 ----
  { group: '尋找遺失物', wide: true, icon: 'multi', title: '一鍵查詢<em>各大</em><wbr>遺失物平台', desc: '警政署、北捷、高鐵、DiuLa!',
    note: ['DiuLa! 整合警政署、捷運、高鐵與 DiuLa! 遺失物資訊，一次搜尋多平台，不必再逐一搜網站、打客服。'] },
  { group: '尋找遺失物', icon: 'bell', title: '<em>5</em>日持續追蹤<wbr>與通知', desc: '',
    note: ['現在沒找到不代表找不回來。設定追蹤後，DiuLa! 會在 5 日內持續比對新進的遺失物，有符合的失物資訊將即時通知你。'] },
  { group: '尋找遺失物', icon: 'share', title: '匿名代發<wbr>Threads 協尋', desc: 'AI 與人工 2 層審核',
    note: ['不用透過自己的帳號發文，DiuLa! 可將協尋資訊匿名發布至 DiuLa! 官方 Threads，擴大曝光範圍，同時保護個人帳號隱私，I 人也能安心協尋。'],
    small: '＊具 AI 與人工 2 層審核。' },
  { group: '尋找遺失物', icon: 'postsearch', title: 'Threads協尋文<wbr>精準搜', desc: '',
    note: ['從 Threads 協尋貼文中篩選相關資訊，縮小搜尋範圍，快速找到可能的失物線索。'] },
  { group: '尋找遺失物', icon: 'clock', title: '近<em>2</em>日遺失物<wbr>快速看', desc: '',
    note: ['透過物品類別篩選，快速瀏覽近 2 日內的拾獲物。'] },

  // ---- 登錄拾獲物 ----
  { group: '登錄拾獲物', icon: 'steps', title: '<em>3</em>步快速<wbr>拾獲通報', desc: '',
    note: ['撿到東西想物歸原主？只要拍照、選地點、送出，透過三個步驟即可完成拾獲物通報，快速留下失物資訊，增加失主尋回的機會。'] },
  { group: '登錄拾獲物', icon: 'mask', title: '證件個資<wbr>自動打碼', desc: '',
    note: ['拾獲證件時，系統自動遮蔽證件中的個人資訊，保留辨識失物所需的線索，同時降低個資外洩風險。'] },

  // ---- 其他便捷功能 ----
  { group: '其他便捷功能', icon: 'ai', title: '<em>AI</em>標籤<wbr>自動分類', desc: '',
    note: [
      '上傳失物照片或輸入文字描述後，由 AI 自動辨識並分類物品標籤，減少輸入關鍵字與描述物品的困難。',
      '無論來自哪個平台都用同一套分類，篩選一次就能精準縮小範圍。',
    ] },
  { group: '其他便捷功能', icon: 'offline', title: '離線也能<wbr>找失物', desc: '',
    note: [
      '將 DiuLa! 加入主畫面，在離線狀態下可使用「近 2 日遺失物快速看」、「Threads 尋找遺失物」，系統會顯示上次開啟 DiuLa! 時的資料。',
      '若在離線時拾獲物品也可以使用「非證件類遺失物登錄」，連上網路後會自動上傳登錄內容。',
    ] },
  { group: '其他便捷功能', icon: 'web', title: '免下載<wbr>隨開隨用', desc: 'LINE LIFF、PWA',
    note: ['除了直接搜尋 DiuLa! 網站，也可透過 PWA 加入主畫面，或從 LINE 官方帳號進入 LIFF，免下載 App，快速查詢與通報。'] },
  { group: '其他便捷功能', icon: 'book', title: '使用教學<wbr>輕鬆上手', desc: '',
    note: ['第一次登入就會自動播放使用教學，讓你輕鬆上手！之後忘記如何使用也別擔心，點選問號或到 FAQ 即可重複觀看。'] },
  { group: '其他便捷功能', icon: 'cards', title: '圖文資訊<wbr>快速掌握', desc: '',
    note: ['將遺失物資訊整理成圖文卡片，物品照片、拾獲地點與時間清楚呈現，快速掌握資訊，找尋更直覺。'],
    small: '註：遺失物照片依各平台來源顯示。' },
  { group: '其他便捷功能', icon: 'mycase', title: '我的案件<wbr>集中管理', desc: '',
    note: ['「我的遺失物」與「我的拾獲物」集中管理曾經登錄的案件，查看目前狀態，也能刪除案件；若曾發布 Threads 協尋文，也可直接刪除貼文。'] },
];

// 功能畫面：mock: 'home' 是用網頁重現的 App 首頁；
// 其他畫面把截圖放進 images/screens/，再填到 src，例如 src: 'images/screens/ai.png'
const SCREENS = [
  { src: 'images/screens/cross-search.webp', caption: '跨平台尋找遺失物' },
  { src: 'images/screens/home.webp', caption: '尋找遺失物', main: true },
  { src: 'images/screens/report-found.webp', caption: '登錄拾獲物' },
];

// App 使用的圖示
const ICONS = {
  multi: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5.5 5.5"/><path d="M7.5 7.5h1.6v1.6H7.5zM10.9 7.5h1.6v1.6h-1.6zM7.5 10.9h1.6v1.6H7.5zM10.9 10.9h1.6v1.6h-1.6z"/>',
  web: '<path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z"/>',
  cards: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m3 14 5-4 4 3 3-2 6 4.5"/><circle cx="15.5" cy="8.5" r="1.5"/>',
  ai: '<path d="M11 3.5l1.9 5 5 1.9-5 1.9-1.9 5-1.9-5-5-1.9 5-1.9z"/><path d="M18.5 14.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z"/>',
  bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.8 1.8H4.2z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  steps: '<path d="M3 20h6v-5.5h6V9h6"/><path d="M16.5 3.5H21V8"/><path d="m21 3.5-5 5"/>',
  mask: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8" cy="10.5" r="2"/><path d="M5.3 15.8c.6-1.6 4.8-1.6 5.4 0"/><path d="M14 10h4.5M14 14h4.5" stroke-width="3.4"/>',
  share: '<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="5.5" r="2.6"/><circle cx="18" cy="18.5" r="2.6"/><path d="m8.3 10.8 7.4-4M8.3 13.2l7.4 4"/>',
  postsearch: '<path d="M4 4.5h16v11H9.5L4 20z"/><circle cx="11.5" cy="9.5" r="2.6"/><path d="m13.5 11.5 2.2 2.2"/>',
  home: '<path d="M3 11 12 3l9 8v10h-6.5v-6h-5v6H3z" fill="currentColor"/>',
  user: '<circle cx="12" cy="8" r="4.5" fill="currentColor"/><path d="M3 21.5a9 7.5 0 0 1 18 0z" fill="currentColor"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  idcard: '<rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="currentColor"/><circle cx="8.5" cy="10.5" r="2" fill="#f3f0e1" stroke="none"/><path d="M5.5 16c.6-1.8 5.4-1.8 6 0" stroke="#f3f0e1"/><path d="M14 10h4.5M14 14h3" stroke="#f3f0e1"/>',
  mycase: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.2l3.2 2"/>',
  offline: '<path d="M9 18h7.5a4 4 0 0 0 .8-7.9 6 6 0 0 0-8.6-4"/><path d="M6.6 10.4A4 4 0 0 0 7.5 18"/><path d="m4 4 16 16"/>',
  book: '<path d="M12 7C10.4 5.4 8.4 4.8 5 4.8v12.6c3.4 0 5.4.6 7 2.2 1.6-1.6 3.6-2.2 7-2.2V4.8c-3.4 0-5.4.6-7 2.2z"/><path d="M12 7v12.6"/>',
  item: '<rect x="5" y="4" width="14" height="17" rx="2.5" fill="currentColor"/><rect x="9" y="2.5" width="6" height="3.5" rx="1" fill="currentColor"/><path d="M10 11a2 2 0 1 1 2.6 1.9c-.4.2-.6.5-.6.9v.4" stroke="#f3f0e1"/><circle cx="12" cy="17" r=".6" fill="#f3f0e1" stroke="#f3f0e1"/>',
};

const ROWS = [
  [
    {
      id: 'intro', code: '01A', zh: 'DiuLa! 介紹', en: 'About DiuLa!', color: 'brown',
      titleHTML: '<img src="images/logo.png" alt="DiuLa!"><span>介紹</span>',
      note: '我們是誰、為什麼做 DiuLa!。',
      side: '本檔案記錄 DiuLa! 的起點，內容持續更新中。',
      body: [
        '大家好，我們是 DiuLa!，世新資傳112級畢業製作團隊。',
        '你有沒有曾經遺失物品，花費了許多時間與心力尋找卻還是找不回來？',
        '遺失物品是一件不便且令人焦慮的事情，然而現行協尋管道如：尋問工作人員、致電客服、報案、線上查詢、社群發文等管道各自獨立、體驗不佳，讓失主疲於在多平台間奔波；即便轉向 Threads 求助，因受限於龐雜貼文與演算法，也讓相關訊息難以曝光。',
        'DiuLa! 以「資訊整合視覺化、AI 自動辨識標籤分類、主動媒合推播、低進入門檻」為四大設計原則，整合警政署、北捷、高鐵與 Threads 的遺失物資訊，並建立查詢、通報雙軌並行機制，打造一站式 AI 遺失物協尋平台，期望能提升每一次尋回遺失物的機率，為你帶來便捷安心的協尋體驗。',
      ],
      excerpt: ['每次都要重複說明他的品牌、型號、顏色、嗯還有在哪裡、哪一個樓層。我覺得最累的是每次換一個窗口，我就要重新解釋它為什麼不見。'],
      source: '受訪者I',
    },
  ],
  [
    { id: 'features', code: '02A', zh: 'DiuLa! 功能', en: '一次看懂<wbr> 13 大重點功能', color: 'blue',
      titleHTML: '<img src="images/logo.png" alt="DiuLa!"><span>功能</span>',
      wide: true,
      note: '尋找遺失物、登錄拾獲物，一個地方搞定。',
      body: [],
      excerpt: ['嗯....我覺得官方網站的那個失物招領清單如果能加上照片的話會更好。因為現在那些很多只有文字描述其實很不完整，可能有照片比較好比對。'],
      source: '受訪者I',
      extra: 'features' },
  ],
  [
    // TODO：三個使用流程的步驟依實際操作調整
    { id: 'flow-cross', code: '03A', zh: '跨平台尋物使用流程', en: 'Cross-platform search', color: 'red', icon: 'search', group: 'features',
      title: '跨平台尋物使用流程',
      note: '一次搜尋多個平台，找回遺失物。',
      side: '',
      body: ['DiuLa! 整合警政署、臺北捷運與台灣高鐵的遺失物資訊，一次搜尋就能看到所有失物。'],
      excerpt: ['在不同單位切換的時候，都要重新敘述或搜尋，感覺效率很低。'],
      source: '受訪者J',
      extra: 'flow',
      steps: [
        ['拍照填寫', '上傳照片或描述物品，並選擇時間與地點。'],
        ['分類', 'AI自動分類標籤後，由您確認資訊。'],
        ['比對', '比對後列出四平台遺失物，確認是否有您的物品。'],
        ['領回', '確認是自己的物品後，前往該平台依官方程序領回。'],
        ['追蹤協尋', '若比對結果中沒有您的物品，系統會在5日內自動比對，有新結果就通知您；您也可以匿名發佈 Threads 協尋文。'],
      ] },
    { id: 'flow-found', code: '03B', zh: '登錄拾獲物使用流程', en: 'Report found items', color: 'yellow', icon: 'item', group: 'features',
      title: '登錄拾獲物使用流程',
      note: '撿到東西時，幫它找到主人。',
      side: '',
      body: ['撿到東西想物歸原主？只要簡單三步驟即可完成拾獲物通報'],
      excerpt: ['主要是時機不對或沒時間，很難專程跑一趟。如果不需要特別花時間填表或跑腿，我會去幫忙的意願會比較高。'],
      source: '受訪者J',
      extra: 'flow',
      steps: [
        ['選擇類別', '選擇證件類（學生證、身分證、健保卡等）或非證件類（錢包、鑰匙、耳機等）。'],
        ['拍照填寫', '拍下物品照片，填寫特徵與拾獲地點。'],
        ['完成登錄', '送出後，失主就能搜尋到這筆資料。'],
      ] },
    { id: 'flow-threads', code: '03C', zh: 'Threads協尋使用流程', en: 'Threads search', color: 'sage', icon: 'threads', group: 'features',
      title: 'Threads 協尋使用流程',
      note: '從 Threads 貼文中找回失物。',
      side: '',
      body: ['Threads 搜尋常混雜不相關的文章，DiuLa! 幫你篩選出與協尋相關串文，讓你更精準地找到尋物線索。'],
      excerpt: ['（Threads協尋文）如果是自己發然後沒什麼流量，發了文也沒人看，就會很難發揮作用。'],
      source: '受訪者I',
      extra: 'flow',
      steps: [
        ['關鍵字', '輸入關鍵字，搜尋相關協尋文。'],
        ['查看貼文', '點擊協尋文圖卡，即可查看完整貼文內容。'],
        ['前往領回', '點擊連結開啟 Threads 原串文，依文中說明前往失物所在地領回。'],
      ] },
  ],
  [
    { id: 'team', code: '04A', zh: '組員介紹', en: 'Our team', color: 'navy',
      note: '一起把 DiuLa! 做出來的組員們。',
      side: 'DiuLa! 團隊名冊。',
      body: ['我們各司其職，只為縮短你與失物的距離。'],
      excerpt: ['等待的過程很焦慮，因為你不知道到底這個東西是找的回來還是找不回來'],
      source: '受訪者C',
      extra: 'team' },
  ],
];

// 沒填的欄位用這些預設內容
const DEFAULTS = {
  date: '2026',
  side: '檔案內容整理中，部分細節尚待補充。',
  excerpt: [
    '這份檔案仍在整理中，更多細節、截圖與使用案例會陸續補上。',
    '如果你對這個部分有想法，歡迎透過頁面最下方的聯絡方式告訴我們。',
  ],
};

/* ========================================================= */

const FILES = {};
ROWS.forEach((row) => {
  row.forEach((f, j) => {
    FILES[f.id] = { ...DEFAULTS, ...f, groupId: f.group || (j === 0 ? null : row[0].id) };
  });
});
Object.values(FILES).forEach((f, i) => {
  f.group = f.groupId ? FILES[f.groupId] : null;
  f.noteNo = String(i + 1).padStart(2, '0'); // RESEARCH NOTE 編號，照檔案順序
});
const MAIN_FILES = ROWS.map((row) => FILES[row[0].id]);
// 側邊欄列出全部檔案，不只每一層的主文件夾
const SIDE_FILES = ROWS.flat().map((f) => FILES[f.id]);

// 淺色文件夾用深色字
const LIGHT_COLORS = ['blue', 'yellow', 'sage', 'paper'];
const colorVars = (f) =>
  `--c: var(--f-${f.color}); --ink: var(${LIGHT_COLORS.includes(f.color) ? '--ink-dark' : '--ink-light'});`;

// 檔案頁的附頁與登記單顏色，避免跟文件夾同色
const paperVars = (f) =>
  `--sheet2: var(--f-${f.color === 'blue' ? 'sage' : 'blue'}); --slip: var(--f-${f.color === 'yellow' ? 'paper' : 'yellow'});`;

const PHOTO_ICON = '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8.5 6l1.5-2h4l1.5 2"/></svg>';

// 這些圖示用我們自己的圖檔（icon/app/ 由 icon/app/build.py 產生），其餘才用上面畫的線稿
const PNG_ICONS = {
  threads: 'icon/threads-brands-solid.png',
  multi: 'icon/app/cubes.png',
  bell: 'icon/app/calendar.png',
  share: 'icon/app/clipboard-question.png',
  postsearch: 'icon/app/search.png',
  clock: 'icon/app/clock.png',
  steps: 'icon/app/edit.png',
  mask: 'icon/app/idcard.png',
  ai: 'icon/app/magic.png',
  web: 'icon/app/globe.png',
  book: 'icon/app/teach.png',
  cards: 'icon/app/camera.png',
  mycase: 'icon/app/folder.png',
};

// 圖檔改過顏色、內容但檔名沒變時，把這個號碼加 1，瀏覽器才會重新抓新的圖
const IMG_V = 3;

const icon = (name) => (PNG_ICONS[name]
  ? `<img class="icon icon-img" src="${PNG_ICONS[name]}?v=${IMG_V}" alt="" aria-hidden="true" width="34" height="34" decoding="async">`
  : `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`);

const tabHTML = (f, kind) => `
  <button class="tab tab-${kind}" style="${colorVars(f)}" data-open="${f.id}" aria-label="打開檔案：${f.zh}">
    <svg class="tab-shape" aria-hidden="true"><path class="fill"/><path class="edge"/></svg>
    <span class="tab-label">${f.zh}</span>
  </button>`;

/* ----- 文件夾總覽 ----- */
const cabinet = document.getElementById('cabinet');

cabinet.innerHTML = ROWS.map((row, i) => {
  const [main, ...subs] = row.map((f) => FILES[f.id]);
  return `
    <div class="folder" style="${colorVars(main)} --i: ${i};" data-id="${main.id}">
      <div class="tabs">
        ${tabHTML(main, 'main')}
        ${subs.map((f) => tabHTML(f, 'sub')).join('')}
      </div>
      <div class="folder-body" data-open="${main.id}">
        <div class="preview">
          <span>${main.code}</span>
          <p class="preview-note">${main.note}</p>
          <span class="preview-date">${main.date}<span class="preview-open">打開檔案 →</span></span>
        </div>
      </div>
    </div>`;
}).join('');

// 依標籤實際大小畫出外形：一條連續的 S 形曲線，
// 兩端落在文件夾上框線的正中間，讓線條無縫接上
function drawTab(tab) {
  const css = getComputedStyle(tab);
  const stroke = parseFloat(css.getPropertyValue('--stroke')) || 1.5;
  const w = tab.clientWidth;
  const h = tab.clientHeight;
  const s = Math.min(parseFloat(css.getPropertyValue('--slope')) || 36, w / 3);
  const top = stroke / 2;
  const base = h - stroke / 2;
  const curve =
    `M0 ${base}C${s * 0.55} ${base} ${s * 0.45} ${top} ${s} ${top}` +
    `H${w - s}C${w - s * 0.45} ${top} ${w - s * 0.55} ${base} ${w} ${base}`;

  const svg = tab.querySelector('.tab-shape');
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.querySelector('.fill').setAttribute('d', `${curve}V${h}H0Z`);
  svg.querySelector('.edge').setAttribute('d', curve);
}

const tabObserver = new ResizeObserver((entries) => entries.forEach((e) => drawTab(e.target)));
cabinet.querySelectorAll('.tab').forEach((tab) => tabObserver.observe(tab));

// 滑鼠移到主標籤或色帶上時展開預覽
const setPeek = (folder) => {
  cabinet.querySelectorAll('.folder.is-peek').forEach((el) => {
    if (el !== folder) el.classList.remove('is-peek');
  });
  folder?.classList.add('is-peek');
};

cabinet.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse') return;
  const hit = e.target.closest('.tab-main, .folder-body');
  setPeek(hit ? hit.closest('.folder') : null);
});
cabinet.addEventListener('pointerleave', () => setPeek(null));
cabinet.addEventListener('focusin', (e) => {
  const tab = e.target.closest('.tab-main');
  setPeek(tab ? tab.closest('.folder') : null);
});

cabinet.addEventListener('click', (e) => {
  const target = e.target.closest('[data-open]');
  if (target) openFile(target.dataset.open);
});

/* ----- 檔案頁 ----- */
const dossier = document.getElementById('dossier');
const baseTitle = document.title;
let returnFocus = null;

/* ----- 功能檔案：手機畫面與重點功能 ----- */
const homeMock = () => `
  <div class="screen screen-home">
    <div class="m-head"><img src="images/logo.png" alt=""></div>
    ${APP_HOME.map((g) => `
      <p class="m-title">${g.title}</p>
      ${g.items.map(([ic, label]) => `<div class="m-pill">${icon(ic)}<span>${label}</span></div>`).join('')}
    `).join('')}
    <div class="m-nav"><span class="on">${icon('home')}</span><span>${icon('user')}</span></div>
  </div>`;

const emptyScreen = () => `
  <div class="screen screen-empty">${PHOTO_ICON}<span>功能畫面</span></div>`;

const screensHTML = () => `<div class="screens">${SCREENS.map((sc) => `
  <figure class="screen-item${sc.main ? ' is-main' : ''}">
    <div class="phone">
      ${sc.mock === 'home' ? homeMock()
        : sc.src ? `<img class="screen" src="${sc.src}?v=${IMG_V}" alt="${sc.caption}" width="640" height="1148" decoding="async">`
        : emptyScreen()}
    </div>
    <figcaption>${sc.caption}</figcaption>
  </figure>`).join('')}</div>`;

// 每一組功能用一個顏色，讓讀的人一眼分得出來是哪一類
const GROUP_TONE = { 尋找遺失物: 'blue', 登錄拾獲物: 'yellow', 其他便捷功能: 'sage' };

const pointsHTML = () => {
  // 照 POINTS 的順序分組，編號仍然從 01 連續排下去
  const groups = [];
  POINTS.forEach((p, i) => {
    let g = groups[groups.length - 1];
    if (!g || g.title !== p.group) { g = { title: p.group, items: [] }; groups.push(g); }
    g.items.push({ p, i });
  });
  return `<div class="point-groups">${groups.map((g) => `
    <h4 class="point-group">${g.title}</h4>
    <ol class="points" data-tone="${GROUP_TONE[g.title] || 'blue'}">${g.items.map(({ p, i }) => `
      <li${p.wide ? ' class="is-wide"' : ''}>
        <button class="point" data-point="${i}" aria-haspopup="dialog">
          <span class="point-icon">${icon(p.icon)}</span>
          <span class="point-text">
            <span class="point-title">${p.title}</span>
            ${p.desc ? `<p>${p.desc}</p>` : ''}
          </span>
        </button>
      </li>`).join('')}</ol>`).join('')}</div>`;
};


function extraHTML(f) {
  switch (f.extra) {
    case 'features':
      return screensHTML() + pointsHTML() +
        `<p class="file-cta"><a class="pill pill-dark js-diula-link" target="_blank" rel="noopener">前往 DiuLa! →</a></p>`;
    case 'flow':
      return `<ol class="flow">${f.steps
        .map(([title, desc]) => `<li><span><strong>${title}</strong>${desc}</span></li>`)
        .join('')}</ol>`;
    case 'team': {
      const card = (m) => (m.photo
        ? `<button class="photo-btn" data-photo="${m.photo.replace('team/', 'team/large/')}" data-name="${m.name}｜${m.role}" aria-haspopup="dialog">
             <img class="photo" src="${m.photo}" alt="${m.name}｜${m.role}" width="640" height="941" decoding="async">
           </button>`
        : `<div class="photo photo-empty" aria-hidden="true">${PHOTO_ICON}<span>照片</span></div>`);
      // 組員頁的標題和副標排在指導老師照片旁邊，右邊才不會空一大塊
      return `<div class="advisor">
          ${card(ADVISOR)}
          <div class="team-intro">
            <h3 class="en">${f.en}</h3>
            ${f.body.map((p) => `<p>${p}</p>`).join('')}
          </div>
        </div>
        <div class="members">${TEAM.map(card).join('')}</div>`;
    }
    default:
      return '';
  }
}

function renderFile(f) {
  const crumbs = f.group
    ? `<a href="#file/${f.group.id}">${f.group.zh}</a> / 檔案 ${f.code}`
    : `檔案 ${f.code}`;
  const others = SIDE_FILES.filter((x) => x.id !== f.id);
  const heading = f.icon ? `${icon(f.icon)}${f.title}` : f.en;

  dossier.setAttribute('style', colorVars(f) + paperVars(f));
  dossier.innerHTML = `
    <div class="dossier-bar">
      <div class="container bar-inner">
        <p class="crumbs"><a href="#" data-close>DiuLa! 檔案室</a> / ${crumbs}</p>
        <button class="pill close-btn" data-close>關閉 ✕</button>
      </div>
    </div>

    <header class="container dossier-head">
      <h2 class="bar-title dossier-title" id="dossier-title">${f.titleHTML || f.zh}</h2>
      <div class="dossier-meta">
        <p>${f.note}</p>
        <p>${f.date}</p>
      </div>
    </header>

    <div class="stage">
      <div class="panel${f.wide ? ' panel-wide' : ''}">
        <article class="sheet${f.wide ? ' sheet-wide' : ''}${f.extra === 'team' ? ' sheet-team' : ''}">
          <div class="holes" aria-hidden="true"><i></i><i></i><i></i></div>
          <span class="stamp">檔案 N${f.code}</span>
          <p class="side-note">${f.side}</p>
          <div class="sheet-main">
            ${f.extra === 'team' ? '' : `
              <h3 class="en${f.icon ? ' en-icon' : ''}">${heading}</h3>
              ${f.body.map((p) => `<p>${p}</p>`).join('')}`}
            ${extraHTML(f)}
          </div>
          <span class="barcode" aria-hidden="true">DIULA${f.code}0917LF2026</span>
        </article>

        <article class="sheet-2">
          <h3 class="en">RESEARCH NOTE / ${f.noteNo}</h3>
          <div class="columns">
            ${f.excerpt.map((p) => `<p>${p}</p>`).join('')}
            ${f.source ? `<p class="quote-by">——${f.source}</p>` : ''}
          </div>
          <div class="slip-wrap" aria-hidden="true">
            <div class="slip">
              <h4>LOST&amp;FOUND</h4>
              <dl>
                <div><dt>檔案編號</dt><dd>N${f.code}</dd></div>
                <div><dt>分類</dt><dd>${(f.group || f).zh}</dd></div>
                <div><dt>收件</dt><dd>DiuLa! 團隊</dd></div>
                <div><dt>狀態</dt><dd>已歸檔</dd></div>
              </dl>
              <div class="sign"><img src="images/logo.png" alt=""></div>
            </div>
            <svg class="paperclip" viewBox="0 0 44 110"><path d="M30 30V88a10 10 0 0 1-20 0V16a14 14 0 0 1 28 0v70"/></svg>
          </div>
        </article>
      </div>

      <nav class="side-tabs" aria-label="其他檔案">
        ${others.map((x, i) => `<button class="side-tab" style="${colorVars(x)} --i: ${i};" data-open="${x.id}">${x.zh}</button>`).join('')}
      </nav>
    </div>`;

  setDiulaLinks(dossier);
}

function showFile(id) {
  const f = FILES[id];
  if (dossier.hidden) returnFocus = document.activeElement;

  renderFile(f);
  dossier.hidden = false;
  dossier.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  document.title = `${f.zh}｜${baseTitle}`;

  // 重新播放開啟動畫
  dossier.classList.remove('play');
  void dossier.offsetWidth;
  dossier.classList.add('play');

  dossier.querySelector('.close-btn').focus({ preventScroll: true });
}

function hideFile() {
  if (dossier.hidden) return;
  dossier.hidden = true;
  dossier.innerHTML = '';
  document.body.style.overflow = '';
  document.title = baseTitle;
  returnFocus?.focus({ preventScroll: true });
}

// 螢幕較窄時，上方選單收在三條線裡
const topbar = document.querySelector('.topbar');
const navToggle = topbar?.querySelector('.nav-toggle');

function setNav(open) {
  if (!topbar || !navToggle) return;
  topbar.dataset.nav = open ? 'open' : 'closed';
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '關閉選單' : '打開選單');
}

navToggle?.addEventListener('click', () => setNav(topbar.dataset.nav !== 'open'));
// 點了選單裡的連結、或點到選單外面，就收起來
document.addEventListener('click', (e) => {
  if (topbar?.dataset.nav !== 'open') return;
  if (e.target.closest('.nav-toggle')) return;
  if (!e.target.closest('.topbar-links') || e.target.closest('.topbar-links a')) setNav(false);
});

// 點上方或頁尾的 logo：關掉正在看的檔案，回到首頁最上面
document.addEventListener('click', (e) => {
  if (!e.target.closest('a.logo')) return;
  e.preventDefault();
  if (location.hash) location.hash = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 用網址 #file/xxx 記錄目前打開的檔案，瀏覽器的上一頁也能用
function openFile(id) { location.hash = `file/${id}`; }
function closeFile() { location.hash = ''; }

function route() {
  const id = location.hash.match(/^#file\/(.+)$/)?.[1];
  if (id && FILES[id]) showFile(id);
  else hideFile();
}
window.addEventListener('hashchange', route);
route();

dossier.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) {
    e.preventDefault();
    closeFile();
    return;
  }
  const point = e.target.closest('[data-point]');
  if (point) { openMemo(Number(point.dataset.point)); return; }
  const photo = e.target.closest('[data-photo]');
  if (photo) { openPhoto(photo.dataset.photo, photo.dataset.name); return; }
  const target = e.target.closest('[data-open]');
  if (target) openFile(target.dataset.open);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  // 上方選單開著時，Esc 先收選單
  if (topbar?.dataset.nav === 'open') { setNav(false); navToggle?.focus(); return; }
  // 便條或大圖開著時，Esc 只關那個小視窗
  if (!dossier.hidden && !memo.open && !lightbox.open) closeFile();
});

/* ----- 組員照片的大圖 ----- */
const lightbox = document.getElementById('lightbox');

// 點開看的是 images/team/large/ 裡的大圖，高解析度螢幕才不會糊
function openPhoto(src, name) {
  lightbox.innerHTML = `
    <button class="lightbox-close" data-lightbox-close aria-label="關閉">✕</button>
    <img src="${src}" alt="${name}" width="1280" height="1881" decoding="async">`;
  lightbox.showModal();
}

lightbox.addEventListener('click', (e) => {
  // 點大圖外面的背景，或按 ✕ 都會關閉
  if (e.target === lightbox || e.target.closest('[data-lightbox-close]')) lightbox.close();
});
lightbox.addEventListener('close', () => { lightbox.innerHTML = ''; });

/* ----- 重點功能的便條小視窗 ----- */
const memo = document.getElementById('memo');

function openMemo(i) {
  const p = POINTS[i];
  const note = p.note.length ? p.note : ['內容整理中，之後補上。'];
  memo.innerHTML = `
    <div class="memo-paper">
      <span class="memo-tape" aria-hidden="true"></span>
      <button class="memo-close" data-memo-close aria-label="關閉">✕</button>
      <p class="memo-no">MEMO / ${String(i + 1).padStart(2, '0')}</p>
      <div class="memo-head">
        <span class="point-icon">${icon(p.icon)}</span>
        <h3 id="memo-title">${p.title}</h3>
      </div>
      <div class="memo-body">${note.map((t) => `<p>${t}</p>`).join('')}</div>
      ${p.small ? `<p class="memo-small">${p.small}</p>` : ''}
    </div>`;
  memo.showModal();
}

memo.addEventListener('click', (e) => {
  // 點便條外面的背景，或按 ✕ 都會關閉
  if (e.target === memo || e.target.closest('[data-memo-close]')) memo.close();
});
memo.addEventListener('close', () => { memo.innerHTML = ''; });

// 「前往 DiuLa!」按鈕（檔案頁是後來才產生的，所以做成函式，渲染完再套一次）
function setDiulaLinks(root = document) {
  root.querySelectorAll('.js-diula-link').forEach((link) => {
    if (DIULA_URL) {
      link.href = DIULA_URL;
    } else {
      link.textContent = 'DiuLa! 即將上線';
      link.classList.add('is-soon');
      link.setAttribute('aria-disabled', 'true');
    }
  });
}
setDiulaLinks();

document.getElementById('year').textContent = new Date().getFullYear();

// 先在背景把組員照片載好，點開檔案時才不用等
const preloadPhotos = () => {
  [ADVISOR, ...TEAM].forEach((m) => { if (m.photo) new Image().src = m.photo; });
  SCREENS.forEach((sc) => { if (sc.src) new Image().src = `${sc.src}?v=${IMG_V}`; });
};
if ('requestIdleCallback' in window) requestIdleCallback(preloadPhotos);
else setTimeout(preloadPhotos, 1500);
