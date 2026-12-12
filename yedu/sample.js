// The demo is self-contained. Saved words last until the page is reloaded.
const menu = document.getElementById('menu');
menu.hidden = false;
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.getElementById('links').addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Strings are punctuation or spaces. Each word has a reading and a contextual gloss.
const stories = {
  'zh-Hans': [
    ['夜', 'yè', 'night'], ['深', 'shēn', 'deep, late'], ['了', 'le', 'marks a change of state'], '，',
    ['小猫', 'xiǎomāo', 'kitten, little cat'], ['跳上', 'tiàoshàng', 'jump onto'], ['屋顶', 'wūdǐng', 'roof'], '。',
    ['月光', 'yuèguāng', 'moonlight'], ['洒', 'sǎ', 'spill, scatter'], ['在', 'zài', 'on, at'],
    ['湖面', 'húmiàn', 'surface of the lake'], ['上', 'shàng', 'on top of'], '，',
    ['像', 'xiàng', 'resemble, be like'], ['一', 'yì', 'one'], ['条', 'tiáo', 'measure word for long things'],
    ['银色', 'yínsè', 'silver'], ['的', 'de', 'links a description to a noun'], ['路', 'lù', 'road, path'], '。',
    ['远处', 'yuǎnchù', 'the distance'], ['的', 'de', 'links a description to a noun'], ['灯', 'dēng', 'light, lamp'],
    ['一盏一盏', 'yì zhǎn yì zhǎn', 'one lamp at a time'], ['地', 'de', 'marks how an action happens'],
    ['熄灭', 'xīmiè', 'go out, be extinguished'], ['了', 'le', 'marks a change of state'], '。'
  ],
  ko: [
    ['깊은', 'gipeun', 'deep, late'], ' ', ['밤', 'bam', 'night'], ', ',
    ['새끼', 'saekki', 'young, baby'], ' ', ['고양이가', 'goyangiga', 'cat (subject)'], ' ',
    ['지붕', 'jibung', 'roof'], ' ', ['위로', 'wiro', 'up onto'], ' ', ['뛰어올랐다', 'ttwieoollatda', 'jumped up'], '. ',
    ['달빛이', 'dalbichi', 'moonlight (subject)'], ' ', ['은빛', 'eunbit', 'silvery'], ' ',
    ['길처럼', 'gilcheoreom', 'like a road'], ' ', ['호수', 'hosu', 'lake'], ' ',
    ['위에', 'wie', 'on top of'], ' ', ['퍼졌다', 'peojyeotda', 'spread out'], '. ',
    ['멀리', 'meolli', 'far away'], ' ', ['불빛이', 'bulbichi', 'light (subject)'], ' ',
    ['하나씩', 'hanassik', 'one by one'], ' ', ['꺼졌다', 'kkeojyeotda', 'went out'], '.'
  ]
};

const story = document.getElementById('story');
const entry = document.getElementById('entry');
const reading = document.getElementById('pronunciation');
const meaning = document.getElementById('meaning');
const translate = document.getElementById('translate');
const translation = document.getElementById('translation');
const save = document.getElementById('save');
const saved = document.getElementById('saved');
const collection = document.querySelector('.collection');
const vocabulary = new Map();
const choices = document.querySelectorAll('[data-lang]');

function showSaved() {
  const active = vocabulary.has(entry.textContent);
  save.setAttribute('aria-pressed', String(active));
  save.querySelector('span').textContent = active ? 'Unsave word' : 'Save word';
  for (const word of story.children) {
    word.classList.toggle('saved', vocabulary.has(word.textContent));
  }
  collection.hidden = vocabulary.size === 0;
  saved.textContent = Array.from(vocabulary.keys()).join(' · ');
}

function selectWord(button, [text, pronunciation, gloss]) {
  for (const word of story.children) word.setAttribute('aria-pressed', String(word === button));
  entry.textContent = text;
  reading.textContent = pronunciation;
  meaning.textContent = gloss;
  showSaved();
}

function loadStory(lang) {
  for (const choice of choices) choice.setAttribute('aria-pressed', String(choice.dataset.lang === lang));
  story.lang = entry.lang = lang;
  story.replaceChildren();
  for (const part of stories[lang]) {
    if (typeof part === 'string') {
      story.append(part);
      continue;
    }
    const button = document.createElement('button');
    button.textContent = part[0];
    button.addEventListener('click', () => selectWord(button, part));
    story.append(button);
    if (part[0] === '月光' || part[0] === '달빛이') selectWord(button, part);
    else button.setAttribute('aria-pressed', 'false');
  }
  showSaved();
}

for (const choice of choices) choice.addEventListener('click', () => loadStory(choice.dataset.lang));
translate.addEventListener('click', () => {
  translation.hidden = !translation.hidden;
  translate.setAttribute('aria-pressed', String(!translation.hidden));
  translate.textContent = translation.hidden ? 'Show English' : 'Hide English';
});
save.addEventListener('click', () => {
  const word = entry.textContent;
  if (!vocabulary.delete(word)) vocabulary.set(word, [word, reading.textContent, meaning.textContent]);
  showSaved();
});
document.getElementById('export').addEventListener('click', () => {
  const rows = [['Word', 'Reading', 'Meaning'], ...vocabulary.values()];
  const content = rows.map(row => row.map(field => '"' + field.replaceAll('"', '""') + '"').join(',')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF', content], {type: 'text/csv;charset=utf-8'}));
  link.download = 'yedu-words.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
loadStory('zh-Hans');
document.querySelector('.sample').hidden = false;
