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

// Strings are separators. Each word has a reading or dictionary form and a contextual gloss.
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
  ja: [
    ['夜', 'よる', 'night'], ['が', 'が', 'marks the subject'], ['更けて', 'ふけて', 'grew late'], '、',
    ['子猫', 'こねこ', 'kitten'], ['が', 'が', 'marks the subject'], ['屋根', 'やね', 'roof'],
    ['に', 'に', 'onto'], ['飛び乗った', 'とびのった', 'jumped onto'], '。',
    ['月明かり', 'つきあかり', 'moonlight'], ['が', 'が', 'marks the subject'], ['湖面', 'こめん', 'surface of the lake'],
    ['に', 'に', 'on'], ['広がり', 'ひろがり', 'spread out'], '、', ['銀色', 'ぎんいろ', 'silver'],
    ['の', 'の', 'links a description to a noun'], ['道', 'みち', 'road, path'], ['のように', 'のように', 'like'],
    ['見えた', 'みえた', 'looked, appeared'], '。', ['遠く', 'とおく', 'in the distance'],
    ['の', 'の', 'links a description to a noun'], ['明かり', 'あかり', 'lights'], ['が', 'が', 'marks the subject'],
    ['一つずつ', 'ひとつずつ', 'one by one'], ['消えた', 'きえた', 'went out'], '。'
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
  ],
  en: [
    ['Late', 'adverb', 'near the end of a period'], ' ', ['at', 'preposition', 'indicates a time'], ' ',
    ['night', 'noun', 'the hours of darkness'], ', ', ['a', 'article', 'introduces one of something'], ' ',
    ['little', 'adjective', 'small'], ' ', ['cat', 'noun', 'a small feline'], ' ', ['jumped', 'jump', 'sprang into the air'], ' ',
    ['onto', 'preposition', 'to a position on top of'], ' ', ['the', 'article', 'points to a specific thing'], ' ', ['roof', 'noun', 'the top covering of a building'], '. ',
    ['Moonlight', 'noun', 'light reflected by the moon'], ' ', ['spread', 'verb', 'extended over an area'], ' ',
    ['across', 'preposition', 'from one side to the other'], ' ', ['the', 'article', 'points to a specific thing'], ' ',
    ['lake', 'noun', 'a body of water surrounded by land'], ' ', ['like', 'preposition', 'resembling'], ' ',
    ['a', 'article', 'introduces one of something'], ' ', ['silver', 'adjective', 'shining grayish-white'], ' ', ['road', 'noun', 'a route for travel'], '. ',
    ['In', 'preposition', 'within'], ' ', ['the', 'article', 'points to a specific thing'], ' ', ['distance', 'noun', 'a place far away'], ', ',
    ['the', 'article', 'points to a specific thing'], ' ', ['lights', 'light', 'sources of illumination'], ' ',
    ['went out', 'go out', 'stopped shining'], ' ', ['one by one', 'phrase', 'individually, in sequence'], '.'
  ],
  de: [
    ['Spät', 'spät', 'late'], ' ', ['in', 'preposition', 'in'], ' ', ['der', 'die', 'the (feminine dative)'], ' ', ['Nacht', 'die Nacht', 'night'], ' ',
    ['sprang', 'springen', 'jumped'], ' ', ['ein', 'article', 'a'], ' ', ['Kätzchen', 'das Kätzchen', 'kitten'], ' ',
    ['aufs', 'auf das', 'onto the'], ' ', ['Dach', 'das Dach', 'roof'], '. ',
    ['Das', 'das', 'the'], ' ', ['Mondlicht', 'das Mondlicht', 'moonlight, from Mond (moon) and Licht (light)'], ' ',
    ['lag', 'liegen', 'lay'], ' ', ['wie', 'comparison', 'like'], ' ', ['ein', 'article', 'a'], ' ',
    ['silberner', 'silbern', 'silver'], ' ', ['Weg', 'der Weg', 'path'], ' ', ['auf', 'preposition', 'on'], ' ',
    ['dem', 'der', 'the (masculine dative)'], ' ', ['See', 'der See', 'lake'], '. ',
    ['In', 'in', 'in'], ' ', ['der', 'die', 'the (feminine dative)'], ' ', ['Ferne', 'die Ferne', 'distance'], ' ',
    ['gingen', 'ausgehen', 'went out, paired with aus'], ' ', ['die', 'article', 'the (plural)'], ' ',
    ['Lichter', 'das Licht', 'lights'], ' ', ['eins nach dem anderen', 'phrase', 'one by one'], ' ', ['aus', 'ausgehen', 'completes gingen … aus (went out)'], '.'
  ],
  fr: [
    ['Tard', 'adverb', 'late'], ' ', ['dans', 'preposition', 'in'], ' ', ['la', 'article', 'the (feminine)'], ' ', ['nuit', 'la nuit', 'night'], ', ',
    ['un', 'article', 'a'], ' ', ['chaton', 'le chaton', 'kitten'], ' ', ['sauta', 'sauter', 'jumped'], ' ',
    ['sur', 'preposition', 'on, onto'], ' ', ['le', 'article', 'the (masculine)'], ' ', ['toit', 'le toit', 'roof'], '. ',
    ['Le', 'article', 'the (masculine)'], ' ', ['clair de lune', 'le clair de lune', 'moonlight'], ' ',
    ['dessinait', 'dessiner', 'traced, drew'], ' ', ['un', 'article', 'a'], ' ', ['chemin', 'le chemin', 'path'], ' ',
    ['argenté', 'adjective', 'silvery'], ' ', ['sur', 'preposition', 'on, onto'], ' ', ['le', 'article', 'the (masculine)'], ' ', ['lac', 'le lac', 'lake'], '. ',
    ['Au loin', 'phrase', 'in the distance'], ', ', ['les', 'article', 'the (plural)'], ' ', ['lumières', 'la lumière', 'lights'], ' ',
    ['s’éteignirent', 's’éteindre', 'went out'], ' ', ['une à une', 'phrase', 'one by one'], '.'
  ],
  es: [
    ['Ya', 'adverb', 'already'], ' ', ['era', 'ser', 'it was'], ' ', ['muy', 'adverb', 'very'], ' ', ['tarde', 'adverb', 'late'], ' ',
    ['cuando', 'conjunction', 'when'], ' ', ['un', 'article', 'a'], ' ', ['gatito', 'el gato', 'kitten, little cat'], ' ',
    ['saltó', 'saltar', 'jumped'], ' ', ['al', 'a + el', 'onto the'], ' ', ['tejado', 'el tejado', 'roof'], '. ',
    ['La', 'article', 'the (feminine)'], ' ', ['luz', 'la luz', 'light'], ' ', ['de', 'preposition', 'of'], ' ',
    ['la', 'article', 'the (feminine)'], ' ', ['luna', 'la luna', 'moon'], ' ', ['dibujaba', 'dibujar', 'traced, drew'], ' ',
    ['un', 'article', 'a'], ' ', ['camino', 'el camino', 'road, path'], ' ', ['plateado', 'adjective', 'silvery'], ' ',
    ['sobre', 'preposition', 'across, over'], ' ', ['el', 'article', 'the (masculine)'], ' ', ['lago', 'el lago', 'lake'], '. ',
    ['A lo lejos', 'phrase', 'in the distance'], ', ', ['las', 'article', 'the (feminine plural)'], ' ',
    ['luces', 'la luz', 'lights'], ' ', ['se apagaron', 'apagarse', 'went out'], ' ', ['una a una', 'phrase', 'one by one'], '.'
  ]
};

const examples = {
  'zh-Hans': ['月光', 'Switch between Simplified and Traditional Chinese as you read. 屋顶 becomes 屋頂.'],
  ja: ['月明かり', 'Show furigana only on unfamiliar words, or add a pitch dictionary to see pitch accent patterns.'],
  ko: ['달빛이', 'Look up conjugated verbs directly in the text. 꺼졌다 leads back to 꺼지다.'],
  en: ['went out', 'Look up phrasal verbs as a unit. Here, “went out” means the lights stopped shining.'],
  de: ['Mondlicht', 'Break compounds into parts and look up verbs even when they split across a sentence, like gingen … aus.'],
  fr: ['s’éteignirent', 'Look up a verb in its literary past tense to find the infinitive, like s’éteignirent → s’éteindre.'],
  es: ['luces', 'Check noun gender and find verbs with attached pronouns. For example, dímelo leads back to decir.']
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
const languageNames = new Map(Array.from(choices, choice => [choice.dataset.lang, choice.textContent]));

function wordKey(word) {
  return story.lang + ':' + word;
}

function showSaved() {
  const active = vocabulary.has(wordKey(entry.textContent));
  save.setAttribute('aria-pressed', String(active));
  save.querySelector('span').textContent = active ? 'Unsave word' : 'Save word';
  for (const word of story.children) {
    word.classList.toggle('saved', vocabulary.has(wordKey(word.textContent)));
  }
  collection.hidden = vocabulary.size === 0;
  saved.textContent = Array.from(vocabulary.values(), row => row[0]).join(' · ');
}

function selectWord(button, [text, pronunciation, gloss]) {
  for (const word of story.children) word.setAttribute('aria-pressed', String(word === button));
  entry.textContent = text;
  reading.textContent = pronunciation;
  meaning.textContent = gloss;
  showSaved();
}

function updateTranslation() {
  const target = story.lang === 'en' ? 'zh-Hans' : 'en';
  translation.lang = target;
  translation.textContent = stories[target].map(part => typeof part === 'string' ? part : part[0]).join('');
  translate.setAttribute('aria-pressed', String(!translation.hidden));
  translate.textContent = (translation.hidden ? 'Show ' : 'Hide ') + languageNames.get(target);
}

function loadStory(lang) {
  const [example, tip] = examples[lang];
  document.getElementById('language-tip').textContent = tip;
  for (const choice of choices) choice.setAttribute('aria-pressed', String(choice.dataset.lang === lang));
  story.lang = entry.lang = lang;
  updateTranslation();
  story.replaceChildren();
  let initial;
  for (const part of stories[lang]) {
    if (typeof part === 'string') {
      story.append(part);
      continue;
    }
    const button = document.createElement('button');
    button.textContent = part[0];
    button.addEventListener('click', () => selectWord(button, part));
    story.append(button);
    if (part[0] === example) initial = button;
  }
  (initial || story.firstElementChild).click();
}

for (const choice of choices) choice.addEventListener('click', () => loadStory(choice.dataset.lang));
translate.addEventListener('click', () => {
  translation.hidden = !translation.hidden;
  updateTranslation();
});
save.addEventListener('click', () => {
  const word = entry.textContent;
  const key = wordKey(word);
  if (!vocabulary.delete(key)) vocabulary.set(key, [word, reading.textContent, meaning.textContent, languageNames.get(story.lang)]);
  showSaved();
});
document.getElementById('export').addEventListener('click', () => {
  const rows = [['Word', 'Reading or form', 'Meaning', 'Language'], ...vocabulary.values()];
  const content = rows.map(row => row.map(field => '"' + field.replaceAll('"', '""') + '"').join(',')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF', content], {type: 'text/csv;charset=utf-8'}));
  link.download = 'yedu-words.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
loadStory('zh-Hans');
document.querySelector('.sample').hidden = false;
