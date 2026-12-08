// Opening of 故乡 (Lu Xun, 1921) as segmented by hanstat-cli --ltp. Each word has its band in the
// HSK 3.0 list of 2025 (7 is levels 7–9); 0 means the word is in none of them.
const TOKENS = [["我", 1], ["冒", 6], ["了", 1], ["严寒", 6], ["，"], ["回到", 0], ["相隔", 0], ["二千", 0], ["余", 7], ["里", 1], ["，"], ["别", 2], ["了", 1], ["二十", 0], ["余", 7], ["年", 1], ["的", 1], ["故乡", 5], ["去", 1], ["。"], ["\n"], ["时候", 1], ["既然", 4], ["是", 1], ["深冬", 0], ["；"], ["渐", 0], ["近", 2], ["故乡", 5], ["时", 2], ["，"], ["天气", 1], ["又", 3], ["阴晦", 0], ["了", 1], ["，"], ["冷风", 0], ["吹", 4], ["进", 2], ["船舱", 0], ["中", 3], ["，"], ["呜呜", 0], ["的", 1], ["响", 4], ["，"], ["从", 2], ["篷", 0], ["隙", 0], ["向", 3], ["外", 1], ["一", 1], ["望", 6], ["，"], ["苍黄", 0], ["的", 1], ["天", 1], ["底下", 4], ["，"], ["远近", 0], ["横", 6], ["着", 2], ["几", 1], ["个", 1], ["萧索", 0], ["的", 1], ["荒村", 0], ["，"], ["没有", 1], ["一些", 1], ["活气", 0], ["。"], ["我", 1], ["的", 1], ["心", 4], ["禁不住", 7], ["悲凉", 0], ["起来", 2], ["了", 1], ["。"], ["\n"], ["阿", 0], ["！"], ["这", 1], ["不", 1], ["是", 1], ["我", 1], ["二十", 0], ["年", 1], ["来", 1], ["时时", 7], ["记得", 2], ["的", 1], ["故乡", 5], ["？"], ["\n"], ["我", 1], ["所", 5], ["记得", 2], ["的", 1], ["故乡", 5], ["全", 4], ["不", 1], ["如此", 5], ["。"], ["我", 1], ["的", 1], ["故乡", 5], ["好", 1], ["得", 2], ["多", 1], ["了", 1], ["。"], ["但", 2], ["要", 1], ["我", 1], ["记", 3], ["起", 3], ["他", 1], ["的", 1], ["美丽", 4], ["，"], ["说", 1], ["出", 2], ["他", 1], ["的", 1], ["佳", 0], ["处", 5], ["来", 1], ["，"], ["却", 4], ["又", 3], ["没有", 1], ["影像", 7], ["，"], ["没有", 1], ["言辞", 7], ["了", 1], ["。"], ["仿佛", 5], ["也", 1], ["就", 2], ["如此", 5], ["。"]];

// The app's difficulty bands: lower bounds, in percent of running words known.
const BANDS = [
  [98, 'easy', 'Easy', 'read without a dictionary'],
  [95, 'moderate', 'Moderate', 'occasional look-ups'],
  [90, 'challenging', 'Challenging', 'frequent look-ups'],
  [80, 'hard', 'Hard', 'look-ups in most sentences'],
  [0, 'very-hard', 'Very hard', 'several unknowns per sentence']
];

// The reader's themes: name, desk, page, ink, accent.
const THEMES = [
  ['Solarized Light', '#eee8d5', '#fdf6e3', '#657b83', '#268bd2'],
  ['Ecru', '#f7f6eb', '#f7f6eb', '#20201f', '#979797'],
  ['Paper', '#e6e6e3', '#fdfdfc', '#1b1b1b', '#1f6feb'],
  ['Catppuccin Latte', '#dce0e8', '#eff1f5', '#4c4f69', '#1e66f5'],
  ['Rosé Pine Dawn', '#f2e9e1', '#faf4ed', '#464261', '#286983'],
  ['Gruvbox Light', '#ebdbb2', '#fbf1c7', '#3c3836', '#076678'],
  ['Paper (dark)', '#211713', '#2c1f1b', '#ede6d3', '#d4ad75'],
  ['Solarized Dark', '#073642', '#002b36', '#839496', '#268bd2'],
  ['Catppuccin Frappé', '#232634', '#303446', '#c6d0f5', '#8caaee'],
  ['Catppuccin Macchiato', '#181926', '#24273a', '#cad3f5', '#8aadf4'],
  ['Catppuccin Mocha', '#11111b', '#1e1e2e', '#cdd6f4', '#89b4fa'],
  ['Rosé Pine', '#1f1d2e', '#191724', '#e0def4', '#c4a7e7'],
  ['Rosé Pine Moon', '#2a273f', '#232136', '#e0def4', '#c4a7e7'],
  ['Gruvbox Dark', '#1d2021', '#282828', '#ebdbb2', '#83a598'],
  ['Nord', '#3b4252', '#2e3440', '#d8dee9', '#88c0d0'],
  ['Tokyo Night', '#16161e', '#1a1b26', '#c0caf5', '#7aa2f7'],
  ['Black', '#000000', '#000000', '#bdbdbd', '#6ea8fe']
];

// What the mascot says in the app.
const LINES = [
  '加油！', '你真棒！', '再读一页吧！', '坚持就是胜利！', '慢慢来，别着急。', '今天也要加油哦！',
  '你比昨天更厉害了！', '我相信你！', '别放弃，你可以的！', '你越来越厉害了！', '每天进步一点点！',
  '认真读书的你最好看！', '累了就休息一下吧。', '不认识的字，慢慢学。', '哇，太厉害了吧！',
  '有我陪着你呢。', '我们一起读书吧！', '好样的，继续！', '千里之行，始于足下。', '熟能生巧，加油哦！',
  '天天就是天天！'
];

const $ = (id) => document.getElementById(id);

function setUpFlavors() {
  const root = document.documentElement;
  const current = document.querySelector(`#flavors [value="${root.dataset.flavor}"]`);
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const paintBrowser = () => {
    themeColor.content = getComputedStyle(root).getPropertyValue('--mantle').trim();
  };

  current.checked = true;
  paintBrowser();
  $('flavors').addEventListener('change', (event) => {
    root.dataset.flavor = event.target.value;
    paintBrowser();
    try { localStorage.setItem('yedu-flavor', event.target.value); } catch {}
  });
}

function setUpReader() {
  const page = $('page');
  const marked = new Set();
  const words = [];
  let paragraph = document.createElement('p');

  page.replaceChildren(paragraph);
  for (const [text, band] of TOKENS) {
    if (text === '\n') {
      paragraph = document.createElement('p');
      page.append(paragraph);
    } else if (band === undefined) {
      paragraph.append(text);
    } else {
      const el = document.createElement('span');
      el.className = 'word';
      el.textContent = text;
      paragraph.append(el);
      words.push({ text, band, el });
    }
  }

  const counts = new Map();
  for (const { text } of words) counts.set(text, (counts.get(text) ?? 0) + 1);

  function render() {
    const level = Number(document.querySelector('[name="level"]:checked').value);
    const unknown = new Set();
    let known = 0;

    for (const { text, band, el } of words) {
      const byLevel = band > 0 && band <= level;
      const isMarked = !byLevel && marked.has(text);
      if (byLevel || isMarked) known += 1;
      else unknown.add(text);

      el.classList.toggle('unknown', !byLevel && !isMarked);
      el.classList.toggle('marked', isMarked);
      if (byLevel) {
        el.removeAttribute('role');
        el.removeAttribute('tabindex');
        el.removeAttribute('aria-pressed');
        el.removeAttribute('title');
      } else {
        el.setAttribute('role', 'button');
        el.tabIndex = 0;
        el.setAttribute('aria-pressed', String(isMarked));
        el.title = band === 0 ? 'Not in HSK' : `HSK ${band === 7 ? '7–9' : band}`;
      }
    }

    const percent = (known / words.length) * 100;
    const [, id, name, expect] = BANDS.find(([min]) => percent >= min);
    const target = Math.ceil(words.length * 0.95);
    let toLearn = 0;
    let reached = known;
    for (const n of [...unknown].map((text) => counts.get(text)).sort((a, b) => b - a)) {
      if (reached >= target) break;
      reached += n;
      toLearn += 1;
    }

    $('panel').dataset.rating = id;
    $('percent').textContent = `${percent.toFixed(1)}%`;
    $('difficulty').textContent = `${name}: ${expect}`;
    $('note').textContent = toLearn === 0
      ? `${known} of ${words.length} words. You know at least 95%.`
      : `${known} of ${words.length} words. Learn ${toLearn} more to know 95%.`;
    $('meter').style.width = `${percent}%`;
    $('reset').hidden = marked.size === 0;
  }

  function toggle(el) {
    const text = el.textContent;
    if (!marked.delete(text)) marked.add(text);
    render();
  }

  page.addEventListener('click', (event) => {
    const el = event.target.closest('.word[role="button"]');
    if (el) toggle(el);
  });
  page.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const el = event.target.closest('.word[role="button"]');
    if (!el) return;
    event.preventDefault();
    toggle(el);
  });
  $('levels').addEventListener('change', render);
  $('reset').addEventListener('click', () => {
    marked.clear();
    render();
  });

  const direction = $('direction');
  function setVertical(vertical) {
    page.classList.toggle('vertical', vertical);
    direction.textContent = vertical ? 'Horizontal text' : 'Vertical text';
  }
  direction.addEventListener('click', () => setVertical(!page.classList.contains('vertical')));
  setVertical(matchMedia('(min-width: 45rem)').matches);

  direction.hidden = false;
  $('panel').hidden = false;
  render();
}

function drawVocabulary() {
  const widest = 10959;
  for (const bar of document.querySelectorAll('.vocab-bar')) {
    const levels = bar.dataset.levels.split(',').map(Number);
    bar.style.width = `${(levels.reduce((a, b) => a + b) / widest) * 100}%`;
    bar.append(...levels.map((count, i) => {
      const segment = document.createElement('i');
      segment.style.flex = `${count} 0 0`;
      segment.style.setProperty('--mix', `${(i / (levels.length - 1)) * 100}%`);
      segment.title = `Level ${levels.length === 7 && i === 6 && bar.closest('.vocab-row').textContent.includes('HSK') ? '7–9' : i + 1}: ${count.toLocaleString('en')} words`;
      return segment;
    }));
  }
}

function drawThemes() {
  $('themes').append(...THEMES.map(([name, desk, page, ink, accent]) => {
    const item = document.createElement('li');
    const sheet = document.createElement('div');
    const glyph = document.createElement('span');
    const label = document.createElement('p');
    sheet.className = 'theme-page';
    sheet.lang = 'zh-Hans';
    sheet.ariaHidden = 'true';
    sheet.style.cssText = `--t-desk:${desk};--t-page:${page};--t-ink:${ink};--t-accent:${accent}`;
    glyph.textContent = '文';
    label.textContent = name;
    sheet.append(glyph);
    item.append(sheet, label);
    return item;
  }));
}

function setUpMascot() {
  const sprite = $('sprite');
  const bubble = $('bubble');
  let timer;

  sprite.addEventListener('click', () => {
    const others = LINES.filter((line) => line !== bubble.textContent);
    bubble.textContent = others[Math.floor(Math.random() * others.length)];
    sprite.classList.remove('cheer');
    void sprite.offsetWidth;
    sprite.classList.add('cheer');
    clearTimeout(timer);
    timer = setTimeout(() => sprite.classList.remove('cheer'), 2400);
  });
}

function pickPlatform() {
  const agent = navigator.userAgent;
  const button = $('hero-download');
  const base = 'https://github.com/caocaochan/hanstat/releases/latest/download/';

  if (/Android/.test(agent)) {
    button.href = `${base}hanstat-android.apk`;
    button.textContent = 'Download for Android';
  } else if (/iPhone|iPad/.test(agent)) {
    button.href = '#download';
    button.textContent = 'Downloads';
    $('all-platforms').hidden = true;
  } else if (/Macintosh/.test(agent)) {
    button.href = `${base}hanstat-aarch64-apple-darwin.zip`;
    button.textContent = 'Download for macOS';
  } else if (/Linux/.test(agent)) {
    button.href = `${base}hanstat.flatpakref`;
    button.textContent = 'Download for Linux';
  }
}

// The download links need none of this; it only names the version behind them.
async function showRelease() {
  try {
    const response = await fetch('https://api.github.com/repos/caocaochan/hanstat/releases/latest');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const release = await response.json();
    const date = new Date(release.published_at);

    for (const el of document.querySelectorAll('[data-version]')) {
      el.textContent = release.tag_name;
      el.href = `https://github.com/caocaochan/hanstat/releases/tag/${encodeURIComponent(release.tag_name)}`;
    }
    for (const el of document.querySelectorAll('[data-date]')) {
      el.dateTime = release.published_at;
      el.textContent = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    }
    for (const el of document.querySelectorAll('[data-size]')) {
      const asset = release.assets.find(({ name }) => name === el.dataset.size);
      if (asset) el.textContent = `${Math.round(asset.size / 1e6)} MB`;
    }
    for (const el of document.querySelectorAll('[data-release]')) el.hidden = false;
  } catch (error) {
    console.error('Failed to load the latest release:', error);
  }
}

setUpFlavors();
setUpReader();
drawVocabulary();
drawThemes();
setUpMascot();
pickPlatform();
showRelease();
