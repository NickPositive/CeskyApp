'use strict';
/* ===================== Česky — app engine ===================== */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const DAY = 864e5;
const dk = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const strip = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const norm = s => String(s).toLowerCase().replace(/[.,!?;:„“”"«»()…–—\-]/g, ' ').replace(/\s+/g, ' ').trim();

/* ---------- interface language (ru / uk) ---------- */
const LANG_KEY = 'cesky.lang';
const UK = window.LANG === 'uk';
const U = (ru, uk) => UK ? uk : ru;
let needLang = false;
try { if (!localStorage.getItem(LANG_KEY)) { if (localStorage.getItem('cesky.v1')) localStorage.setItem(LANG_KEY, 'ru'); else needLang = true; } } catch (e) {}
function setLang(l) { try { localStorage.setItem(LANG_KEY, l); } catch (e) {} location.reload(); }
document.documentElement.lang = UK ? 'uk' : 'ru';
// plural: n → form for 1 / 2–4 / 5+
const plural = (n, f1, f2, f5) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? f1 : a >= 2 && a <= 4 && (b < 12 || b > 14) ? f2 : f5; };
const daysWord = n => UK ? plural(n, 'день', 'дні', 'днів') : plural(n, 'день', 'дня', 'дней');

/* ---------- persistent state ---------- */
const KEY = 'cesky.v1';
const DEF = () => ({ v: 1, cards: {}, done: {}, days: {}, set: { goal: 30, rate: 0.9, auto: true, mode: 'mix' }, created: Date.now() });
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); S.set = Object.assign(DEF().set, S.set); } catch (e) { S = DEF(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(U('Не удалось сохранить прогресс', 'Не вдалося зберегти прогрес')); } }
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

/* ---------- content index ---------- */
const ITEMS = {}, DECK_IDS = {};
DECKS.forEach(d => {
  DECK_IDS[d.id] = [];
  d.words.forEach(w => {
    let id = 'v:' + d.id + ':' + w[0]; while (ITEMS[id]) id += '+';
    ITEMS[id] = { id, cz: w[0], ru: w[1], tag: w[2] || '', ex: w[3] || '', exRu: w[4] || '', deck: d.id };
    DECK_IDS[d.id].push(id);
  });
});
PHRASES.forEach(sec => {
  const key = 'p:' + sec.id; DECK_IDS[key] = [];
  sec.items.forEach(p => {
    let id = 'p:' + sec.id + ':' + p[0]; while (ITEMS[id]) id += '+';
    ITEMS[id] = { id, cz: p[0], ru: p[1], note: p[2] || '', deck: key, phrase: true };
    DECK_IDS[key].push(id);
  });
});
const GR = {}; GRAMMAR.forEach(g => GR[g.id] = g);
const DECK = {}; DECKS.forEach(d => DECK[d.id] = d);
const PSEC = {}; PHRASES.forEach(p => PSEC[p.id] = p);

/* course → flat list of lessons */
const LESSONS = [];
COURSE.forEach((u, ui) => {
  u.items.forEach(ref => {
    const [type, id] = ref.split(':');
    if (type === 'g') { const g = GR[id]; if (!g) return console.warn('no grammar', id); LESSONS.push({ key: 'g:' + id, type: 'g', gid: id, title: g.title, level: u.level, unit: ui }); }
    else {
      const deckKey = type === 'p' ? 'p:' + id : id; const ids = DECK_IDS[deckKey]; if (!ids) return console.warn('no deck', ref);
      const title = type === 'p' ? PSEC[id].title : DECK[id].title;
      const parts = Math.ceil(ids.length / 8);
      for (let i = 0; i < parts; i++) {
        const chunk = ids.slice(i * 8, i * 8 + 8);
        LESSONS.push({ key: ref + ':' + i, type, ids: chunk, title: title + (parts > 1 ? ' · ' + (i + 1) : ''), level: u.level, unit: ui });
      }
    }
  });
});
const LESSON = {}; LESSONS.forEach(l => LESSON[l.key] = l);
const lessonDone = L => !!S.done[L.key] || (L.ids && L.ids.every(id => S.cards[id]));
const nextLesson = () => LESSONS.find(l => !lessonDone(l));

/* ---------- FSRS-4.5 spaced repetition ---------- */
const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const F = 19 / 81, C = -0.5, RET = 0.9;
const d0 = g => clamp(W[4] - (g - 3) * W[5], 1, 10);
const retr = (t, s) => Math.pow(1 + F * t / s, C);
const ivl = s => s / F * (Math.pow(RET, 1 / C) - 1);
function fsrs(card, g, now) {
  const c = Object.assign({ reps: 0, lapses: 0 }, card);
  if (!c.reps) { c.s = W[g - 1]; c.d = d0(g); }
  else {
    const t = Math.max(0, (now - c.last) / DAY), r = retr(t, c.s);
    if (g === 1) { c.s = Math.min(c.s, W[11] * Math.pow(c.d, -W[12]) * (Math.pow(c.s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r))); c.lapses++; }
    else c.s = c.s * (1 + Math.exp(W[8]) * (11 - c.d) * Math.pow(c.s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
    c.d = clamp(W[7] * d0(3) + (1 - W[7]) * (c.d - W[6] * (g - 3)), 1, 10);
  }
  let days;
  if (g === 1) days = 10 / 1440;
  else {
    days = ivl(c.s);
    if (!c.reps) days = Math.min(days, g === 4 ? 3 : g === 3 ? 1 : 0.5);
    if (days >= 1) days = Math.max(1, Math.round(days * (days > 2 ? 0.95 + Math.random() * 0.1 : 1)));
  }
  c.reps++; c.last = now; c.due = now + days * DAY; c.ivl = days;
  return c;
}
function grade(id, g) { S.cards[id] = fsrs(S.cards[id], g, Date.now()); }
const fmtIvl = d => d < 1 / 24 ? U('<10 мин', '<10 хв') : d < 1 ? Math.round(d * 24) + U(' ч', ' год') : d < 30 ? Math.round(d) + ' д' : d < 365 ? Math.round(d / 30) + U(' мес', ' міс') : (d / 365).toFixed(1) + U(' г', ' р');
const dueIds = () => { const now = Date.now(); return Object.keys(S.cards).filter(id => ITEMS[id] && S.cards[id].due <= now).sort((a, b) => S.cards[a].due - S.cards[b].due); };
const status = id => { const c = S.cards[id]; return !c ? '' : c.s >= 21 ? 'k' : 'l'; };

/* ---------- XP / streak ---------- */
const today = () => dk(Date.now());
function addXP(n) { const k = today(); S.days[k] = (S.days[k] || 0) + n; save(); }
function streak() {
  let n = 0, d = Date.now();
  if (!S.days[dk(d)]) d -= DAY;
  while (S.days[dk(d)]) { n++; d -= DAY; }
  return n;
}

/* ---------- speech ---------- */
let czVoice = null, voicesChecked = false;
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const v = speechSynthesis.getVoices();
  if (v.length) voicesChecked = true;
  const cs = v.filter(x => /^cs/i.test(x.lang));
  czVoice = cs.find(x => /premium|enhanced|vylepš/i.test(x.name)) || cs.find(x => x.localService) || cs[0] || null;
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = () => { loadVoices(); if (!SS) render(); }; }
function say(text, slow) {
  if (!text || !('speechSynthesis' in window)) return;
  const t = String(text).replace(/\([^)]*\)/g, '').replace(/\s\/\s/g, ', ').replace(/_+/g, ' ').replace(/[…]/g, '').trim();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = 'cs-CZ'; if (czVoice) u.voice = czVoice;
  u.rate = slow ? Math.max(0.45, S.set.rate * 0.6) : S.set.rate;
  speechSynthesis.speak(u);
}
const spk = (text, cls = '') => `<button class="spk ${cls}" data-a="say" data-v="${esc(text)}" aria-label="${U('Слушать', 'Слухати')}">🔊</button>`;
const spkSlow = text => `<button class="spk slow" data-a="sayslow" data-v="${esc(text)}" aria-label="${U('Медленно', 'Повільно')}">🐢</button>`;

/* ---------- answer checking ---------- */
function alts(ans) {
  const out = new Set();
  String(ans).split('|').forEach(a => { out.add(a); if (a.includes(' / ')) a.split(' / ').forEach(p => out.add(p)); });
  return [...out].map(norm);
}
function checkAns(input, ans) {
  const n = norm(input); if (!n) return 0;
  const A = alts(ans);
  if (A.includes(n)) return 2;
  if (A.map(strip).includes(strip(n))) return 1;
  return 0;
}

/* ---------- UI helpers ---------- */
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2500); }
const GTAG = UK ? { m: 'ч.р. істота', mi: 'ч.р.', f: 'ж.р.', n: 'с.р.', pl: 'мн.' } : { m: 'м.р. одуш.', mi: 'м.р.', f: 'ж.р.', n: 'ср.р.', pl: 'мн.ч.' };
const gtag = t => t ? `<span class="gtag ${esc(t)}">${esc(GTAG[t] || t)}</span>` : '';
const lvl = l => `<span class="badge ${l}">${l}</span>`;
const DIAC = ['á', 'č', 'ď', 'é', 'ě', 'í', 'ň', 'ó', 'ř', 'š', 'ť', 'ú', 'ů', 'ý', 'ž'];
const diacBar = () => `<div class="diac">${DIAC.map(c => `<button data-ins="${c}">${c}</button>`).join('')}</div>`;
const fmtBlank = q => esc(q).replace(/_{3,}/, '<span style="color:var(--accent);border-bottom:2px solid var(--accent)">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>');

/* ===================== Navigation & views ===================== */
let tab = 'home', stack = [];
function go(page, arg) { stack.push({ page, arg }); render(); window.scrollTo(0, 0); }
function back() { stack.pop(); render(); }
const backBtn = () => `<button class="back" data-a="back">‹ ${U('Назад', 'Назад')}</button>`;
const TAB_NAMES = UK ? { home: 'Головна', course: 'Курс', words: 'Слова', grammar: 'Граматика', more: 'Ще' } : null;
if (TAB_NAMES) document.querySelectorAll('#tabs button').forEach(b => { const ic = b.querySelector('.ti'); b.textContent = TAB_NAMES[b.dataset.tab]; if (ic) b.prepend(ic); });

function langPicker() {
  return `<div style="text-align:center;padding-top:12vh"><div style="font-size:64px">🇨🇿</div><h1 style="margin-bottom:6px">Česky</h1>
    <p class="muted">Выберите язык интерфейса<br>Оберіть мову інтерфейсу</p>
    <div style="display:grid;gap:12px;margin-top:28px"><button class="btn" data-a="setLang" data-v="ru">Русский</button><button class="btn" data-a="setLang" data-v="uk">Українська</button></div>
    <p class="small muted" style="margin-top:18px">Можно поменять позже в настройках · Можна змінити пізніше в налаштуваннях</p></div>`;
}

function render() {
  if (needLang) { $('#tabs').style.display = 'none'; $('#app').innerHTML = langPicker(); return; }
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const top = stack[stack.length - 1];
  const html = top ? (PAGES[top.page] || (() => ''))(top.arg) : VIEWS[tab]();
  $('#app').innerHTML = html;
}

const VIEWS = {
  home() {
    const due = dueIds().length, nl = nextLesson(), xp = S.days[today()] || 0, st = streak();
    const all = PHRASES.flatMap(p => p.items);
    const pd = all[Math.floor(Date.now() / DAY) % all.length];
    const h = new Date().getHours();
    const hi = h < 10 ? 'Dobré ráno' : h < 18 ? 'Dobrý den' : 'Dobrý večer';
    const known = Object.keys(S.cards).length;
    let voiceWarn = '';
    if ('speechSynthesis' in window && voicesChecked && !czVoice) voiceWarn = U(
      `<div class="card" style="border:2px solid var(--yellow)"><b>🔇 Нет чешского голоса</b><div class="small muted">Озвучка может звучать с акцентом. На iPhone: Настройки → Универсальный доступ → Устный контент → Голоса → Чешский → Zuzana (скачать). Потом перезапустите приложение.</div></div>`,
      `<div class="card" style="border:2px solid var(--yellow)"><b>🔇 Немає чеського голосу</b><div class="small muted">Озвучка може звучати з акцентом. На iPhone: Параметри → Доступність → Озвучений вміст (Spoken Content) → Голоси → Чеська → Zuzana (завантажити). Потім перезапустіть застосунок.</div></div>`);
    return `
      <h1>${hi}! 👋</h1>
      <div class="hero">
        <div class="row"><div class="grow"><div class="big">🔥 ${st}</div><div class="lbl">${daysWord(st)} ${U('подряд', 'поспіль')}</div></div>
        <div style="text-align:right"><div class="big" style="font-size:28px">${xp}/${S.set.goal}</div><div class="lbl">${U('очков сегодня', 'балів сьогодні')}</div></div></div>
        <div class="prog" style="margin-top:14px"><i style="width:${Math.min(100, xp / S.set.goal * 100)}%"></i></div>
        <div class="lbl" style="margin-top:8px">${xp >= S.set.goal ? U('Цель на сегодня выполнена! Výborně! 🎉', 'Мету на сьогодні виконано! Výborně! 🎉') : U('Изучено карточек: ', 'Вивчено карток: ') + known}</div>
      </div>
      ${voiceWarn}
      <div class="card">
        <div class="row"><div class="grow"><div style="font-weight:700;font-size:18px">🔁 ${U('Повторение', 'Повторення')}</div>
        <div class="muted small">${due ? U('Карточек к повторению: <b>' + due + '</b>. Начинайте день с них.', 'Карток до повторення: <b>' + due + '</b>. Починайте день з них.') : known ? U('Всё повторено. Следующие появятся позже.', 'Усе повторено. Наступні з’являться пізніше.') : U('Пройдите первый урок — слова появятся здесь.', 'Пройдіть перший урок — слова з’являться тут.')}</div></div></div>
        ${due ? `<button class="btn" style="margin-top:12px" data-a="review">${U('Повторить', 'Повторити')} ${Math.min(due, 40)}</button>` : ''}
      </div>
      ${nl ? `<div class="card">
        <div class="muted small">${U('Следующий урок', 'Наступний урок')} · ${lvl(nl.level)}</div>
        <div style="font-weight:700;font-size:18px;margin:4px 0 12px">${nl.type === 'g' ? '🧩' : nl.type === 'p' ? '💬' : '📖'} ${esc(nl.title)}</div>
        <button class="btn green" data-a="lesson" data-v="${nl.key}">${U('Начать урок', 'Почати урок')}</button></div>` : `<div class="card"><b>🏆 ${U('Курс пройден!', 'Курс пройдено!')}</b><div class="muted small">${U('Продолжайте повторения и аудирование.', 'Продовжуйте повторення й аудіювання.')}</div></div>`}
      <div class="grid2">
        <button class="tile" data-a="listenMenu"><span class="ic">🎧</span><span class="t">${U('Аудирование', 'Аудіювання')}</span><span class="s">${U('Понимать на слух', 'Розуміти на слух')}</span></button>
        <button class="tile" data-a="gmix"><span class="ic">🧩</span><span class="t">${U('Грамматика', 'Граматика')}</span><span class="s">${U('Микс упражнений', 'Мікс вправ')}</span></button>
        <button class="tile" data-a="nav" data-v="phrases"><span class="ic">💬</span><span class="t">${U('Разговорник', 'Розмовник')}</span><span class="s">${U('Ситуации из жизни', 'Ситуації з життя')}</span></button>
        <button class="tile" data-a="nav" data-v="deck" data-w="hovor"><span class="ic">🗣️</span><span class="t">${U('Как говорят', 'Як говорять')}</span><span class="s">${U('Разговорный чешский', 'Розмовна чеська')}</span></button>
      </div>
      <div class="card"><div class="muted small">${U('Фраза дня', 'Фраза дня')}</div>
        <div class="row" style="margin-top:6px"><div class="grow"><div style="font-weight:700;font-size:19px">${esc(pd[0])}</div><div class="muted">${esc(pd[1])}</div>${pd[2] ? `<div class="small muted">${esc(pd[2])}</div>` : ''}</div>${spk(pd[0])}</div></div>`;
  },
  course() {
    let html = `<h1>${U('Курс', 'Курс')}</h1><p class="muted" style="margin-top:-6px">${U('От нуля до B1. Можно проходить по порядку или открыть любой урок.', 'Від нуля до B1. Можна проходити по порядку або відкрити будь-який урок.')}</p>`;
    const nl = nextLesson(); let lastLevel = '', n = 0;
    const LV = UK ? { A1: 'Початковий', A2: 'Базовий', B1: 'Середній' } : { A1: 'Начальный', A2: 'Базовый', B1: 'Средний' };
    COURSE.forEach((u, ui) => {
      if (u.level !== lastLevel) { html += `<h2>${lvl(u.level)} ${LV[u.level] || ''}</h2>`; lastLevel = u.level; }
      const ls = LESSONS.filter(l => l.unit === ui);
      const dn = ls.filter(lessonDone).length;
      html += `<div class="muted small" style="margin:10px 4px 6px;font-weight:600">${esc(u.title)} · ${dn}/${ls.length}</div><div class="list">`;
      ls.forEach(l => {
        n++; const d = lessonDone(l), nx = nl && nl.key === l.key;
        html += `<button class="lesson ${d ? 'done' : ''} ${nx ? 'next' : ''}" data-a="lesson" data-v="${l.key}"><span class="n">${d ? '✓' : n}</span>
          <span class="grow"><div style="font-weight:600">${esc(l.title)}</div><div class="small muted">${l.type === 'g' ? U('🧩 Грамматика', '🧩 Граматика') : l.type === 'p' ? U('💬 Фразы', '💬 Фрази') : U('📖 Слова', '📖 Слова')}</div></span><span class="chev">›</span></button>`;
      });
      html += '</div>';
    });
    return html;
  },
  words() {
    let html = `<h1>${U('Слова', 'Слова')}</h1><input class="search" id="q" placeholder="${U('🔎 Поиск: по-чешски или по-русски', '🔎 Пошук: чеською або українською')}" autocomplete="off" autocorrect="off" spellcheck="false"><div id="qres"></div><div id="decks">`;
    ['A1', 'A2', 'B1'].forEach(L => {
      const ds = DECKS.filter(d => d.level === L); if (!ds.length) return;
      html += `<h2>${lvl(L)}</h2><div class="list">`;
      ds.forEach(d => {
        const ids = DECK_IDS[d.id], k = ids.filter(id => S.cards[id]).length;
        html += `<button class="li" data-a="nav" data-v="deck" data-w="${d.id}"><span class="ic">${d.icon}</span><span class="grow"><div class="t">${esc(d.title)}</div>
          <div class="prog" style="height:5px;margin-top:6px"><i style="width:${k / ids.length * 100}%"></i></div><div class="s">${k} ${U('из', 'з')} ${ids.length}</div></span><span class="chev">›</span></button>`;
      });
      html += '</div>';
    });
    return html + '</div>';
  },
  grammar() {
    let html = `<h1>${U('Грамматика', 'Граматика')}</h1><button class="btn" data-a="gmix" style="margin-bottom:6px">${U('🎲 Микс по пройденной грамматике', '🎲 Мікс із пройденої граматики')}</button>`;
    ['A1', 'A2', 'B1'].forEach(L => {
      const gs = GRAMMAR.filter(g => g.level === L); if (!gs.length) return;
      html += `<h2>${lvl(L)}</h2><div class="list">`;
      gs.forEach(g => {
        const d = S.done['g:' + g.id];
        html += `<button class="li" data-a="nav" data-v="gram" data-w="${g.id}"><span class="ic">${d ? '✅' : '🧩'}</span><span class="grow"><div class="t">${esc(g.title)}</div><div class="s">${esc(g.short || '')}</div></span><span class="chev">›</span></button>`;
      });
      html += '</div>';
    });
    return html;
  },
  more() {
    const it = (ic, t, s, a, v, w) => `<button class="li" data-a="${a}" ${v ? `data-v="${v}"` : ''} ${w ? `data-w="${w}"` : ''}><span class="ic">${ic}</span><span class="grow"><div class="t">${t}</div><div class="s">${s}</div></span><span class="chev">›</span></button>`;
    return `<h1>${U('Ещё', 'Ще')}</h1>
      <div class="list">
        ${it('🎧', U('Аудирование', 'Аудіювання'), U('Понимание на слух и диктант', 'Розуміння на слух і диктант'), 'listenMenu')}
        ${it('💬', U('Разговорник', 'Розмовник'), U('Магазин, врач, úřad, работа…', 'Магазин, лікар, úřad, робота…'), 'nav', 'phrases')}
        ${it('👂', U('Что вам говорят', 'Що вам кажуть'), U('Фразы, которые вы слышите от чехов', 'Фрази, які ви чуєте від чехів'), 'nav', 'psec', 'hear')}
        ${it('🗣️', U('Разговорный чешский', 'Розмовна чеська'), U('Как говорят на самом деле', 'Як говорять насправді'), 'nav', 'gram', 'obecna')}
        ${it('⚠️', U('Ложные друзья', 'Хибні друзі'), U('Похоже на русский, но значит другое', 'Схоже на українське, але означає інше'), 'nav', 'deck', 'falesni')}
      </div>
      <div class="list">
        ${it('📊', U('Статистика', 'Статистика'), U('Прогресс и прогноз повторений', 'Прогрес і прогноз повторень'), 'nav', 'stats')}
        ${it('⚙️', U('Настройки', 'Налаштування'), U('Язык, цель, озвучка, режим повторения', 'Мова, мета, озвучка, режим повторення'), 'nav', 'settings')}
        ${it('💾', U('Резервная копия', 'Резервна копія'), U('Сохранить или перенести прогресс', 'Зберегти або перенести прогрес'), 'nav', 'backup')}
      </div>
      <div class="list">
        ${it('🧠', U('Как учиться эффективно', 'Як вчитися ефективно'), U('Методика и советы', 'Методика й поради'), 'nav', 'tips')}
        ${it('📲', U('Установка на iPhone', 'Встановлення на iPhone'), U('Иконка на экране «Домой»', 'Іконка на початковому екрані'), 'nav', 'install')}
      </div>`;
  }
};

const wordRow = id => {
  const it = ITEMS[id];
  return `<div class="word"><span class="dot ${status(id)}"></span><div class="grow"><div class="cz">${esc(it.cz)}${gtag(it.tag)}</div><div class="ru">${esc(it.ru)}</div>
    ${it.note ? `<div class="ex">${esc(it.note)}</div>` : ''}${it.ex ? `<div class="ex">${esc(it.ex)} — ${esc(it.exRu)}</div>` : ''}</div>${spk(it.ex ? it.cz + '. ' + it.ex : it.cz)}</div>`;
};

const PAGES = {
  deck(id) {
    const d = DECK[id], ids = DECK_IDS[id], learned = ids.filter(i => S.cards[i]).length;
    return `${backBtn()}<h1>${d.icon} ${esc(d.title)}</h1>
      ${d.intro ? `<div class="card small">${d.intro}</div>` : ''}
      <div class="btns" style="margin-bottom:14px"><button class="btn green" data-a="learnDeck" data-v="${id}">${U('Учить новые', 'Вчити нові')}</button><button class="btn sec" data-a="trainDeck" data-v="${id}">${U('Тренировка', 'Тренування')}</button></div>
      <div class="muted small" style="margin:0 4px 6px">${U('Изучено', 'Вивчено')} ${learned} ${U('из', 'з')} ${ids.length} · 🟡 ${U('учится', 'вчиться')} · 🟢 ${U('выучено', 'вивчено')}</div>
      <div class="list">${ids.map(wordRow).join('')}</div>`;
  },
  gram(id) {
    const g = GR[id];
    return `${backBtn()}<div class="row" style="margin-top:6px">${lvl(g.level)}</div><h1>${esc(g.title)}</h1>
      <div class="theory">${g.theory}</div>
      ${g.ex && g.ex.length ? `<button class="btn green" style="margin:18px 0" data-a="gramEx" data-v="${id}">${U('Упражнения', 'Вправи')} (${g.ex.length})</button>` : ''}
      ${id === 'obecna' ? `<button class="btn sec" data-a="nav" data-v="deck" data-w="hovor">🗣️ ${U('Словарик разговорных слов', 'Словничок розмовних слів')}</button>` : ''}`;
  },
  phrases() {
    return `${backBtn()}<h1>${U('Разговорник', 'Розмовник')}</h1><p class="muted" style="margin-top:-6px">${U('Готовые фразы для реальных ситуаций. Нажмите 🔊 чтобы послушать.', 'Готові фрази для реальних ситуацій. Натисніть 🔊, щоб послухати.')}</p>
      <div class="list">${PHRASES.map(p => `<button class="li" data-a="nav" data-v="psec" data-w="${p.id}"><span class="ic">${p.icon}</span><span class="grow"><div class="t">${esc(p.title)}</div><div class="s">${p.items.length} ${U('фраз', 'фраз')} · ${U('выучено', 'вивчено')} ${DECK_IDS['p:' + p.id].filter(i => S.cards[i]).length}</div></span><span class="chev">›</span></button>`).join('')}</div>`;
  },
  psec(id) {
    const p = PSEC[id], ids = DECK_IDS['p:' + id];
    return `${backBtn()}<h1>${p.icon} ${esc(p.title)}</h1>${p.intro ? `<p class="muted">${p.intro}</p>` : ''}
      <div class="btns" style="margin-bottom:14px"><button class="btn green" data-a="learnDeck" data-v="p:${id}">${U('Учить фразы', 'Вчити фрази')}</button><button class="btn sec" data-a="listenDeck" data-v="p:${id}">🎧 ${U('На слух', 'На слух')}</button></div>
      <div class="list">${ids.map(wordRow).join('')}</div>`;
  },
  stats() {
    const ids = Object.keys(S.cards).filter(i => ITEMS[i]);
    const k = ids.filter(i => S.cards[i].s >= 21).length, l = ids.length - k;
    const totalXP = Object.values(S.days).reduce((a, b) => a + b, 0);
    const days = []; for (let i = 13; i >= 0; i--) days.push(dk(Date.now() - i * DAY));
    const mx = Math.max(S.set.goal, ...days.map(d => S.days[d] || 0));
    const now = Date.now(), fc = [];
    for (let i = 1; i <= 7; i++) fc.push(ids.filter(id => { const due = S.cards[id].due; return due > now + (i - 1) * DAY && due <= now + i * DAY; }).length);
    const lessonsDone = LESSONS.filter(lessonDone).length;
    return `${backBtn()}<h1>${U('Статистика', 'Статистика')}</h1>
      <div class="stat3"><div><b>🔥 ${streak()}</b><span>${daysWord(streak())} ${U('подряд', 'поспіль')}</span></div><div><b>${totalXP}</b><span>${U('всего очков', 'усього балів')}</span></div><div><b>${lessonsDone}/${LESSONS.length}</b><span>${U('уроков', 'уроків')}</span></div></div>
      <div class="stat3"><div><b>${ids.length}</b><span>${U('карточек', 'карток')}</span></div><div><b style="color:var(--yellow)">${l}</b><span>${U('учатся', 'вчаться')}</span></div><div><b style="color:var(--green)">${k}</b><span>${U('выучено (21+ д)', 'вивчено (21+ д)')}</span></div></div>
      <div class="card"><b>${U('Очки за 14 дней', 'Бали за 14 днів')}</b><div class="bars">${days.map((d, i) => `<div class="${i === 13 ? 'today' : ''}" style="height:${(S.days[d] || 0) / mx * 100}%"></div>`).join('')}</div></div>
      <div class="card"><b>${U('Прогноз повторений на неделю', 'Прогноз повторень на тиждень')}</b><div class="row" style="justify-content:space-between;margin-top:8px">${fc.map((n, i) => `<div class="center"><div style="font-weight:700">${n}</div><div class="small muted">${i === 0 ? U('завтра', 'завтра') : '+' + (i + 1) + 'д'}</div></div>`).join('')}</div></div>`;
  },
  settings() {
    const s = S.set;
    return `${backBtn()}<h1>${U('Настройки', 'Налаштування')}</h1><div class="list">
      <div class="set"><span>${U('Язык интерфейса', 'Мова інтерфейсу')}</span><select data-lang="1"><option value="ru" ${!UK ? 'selected' : ''}>Русский</option><option value="uk" ${UK ? 'selected' : ''}>Українська</option></select></div>
      <div class="set"><span>${U('Цель в день', 'Мета на день')}</span><select data-set="goal">${[15, 30, 50, 80, 120].map(v => `<option value="${v}" ${s.goal == v ? 'selected' : ''}>${v} ${U('очков', 'балів')}${v === 30 ? U(' (~15 мин)', ' (~15 хв)') : ''}</option>`).join('')}</select></div>
      <div class="set"><span>${U('Режим повторения', 'Режим повторення')}</span><select data-set="mode"><option value="mix" ${s.mode === 'mix' ? 'selected' : ''}>${U('Тесты и ввод', 'Тести й введення')}</option><option value="flash" ${s.mode === 'flash' ? 'selected' : ''}>${U('Карточки (как Anki)', 'Картки (як Anki)')}</option></select></div>
      <div class="set"><span>${U('Скорость речи', 'Швидкість мовлення')}: <b id="rv">${s.rate}</b></span><input type="range" min="0.5" max="1.2" step="0.05" value="${s.rate}" data-set="rate"></div>
      <div class="set"><span>${U('Автоозвучка', 'Автоозвучка')}</span><select data-set="auto"><option value="1" ${s.auto ? 'selected' : ''}>${U('Вкл', 'Увімк.')}</option><option value="0" ${!s.auto ? 'selected' : ''}>${U('Выкл', 'Вимк.')}</option></select></div>
      </div>
      <button class="btn sec" data-a="say" data-v="Dobrý den, jak se máte? Řeřicha, čeština, příliš žluťoučký kůň.">🔊 ${U('Проверить голос', 'Перевірити голос')}</button>
      <p class="small muted">${U('Голос', 'Голос')}: ${czVoice ? esc(czVoice.name) : U('чешский голос не найден', 'чеський голос не знайдено')}. ${U('Для лучшего качества на iPhone скачайте голос «Zuzana (улучшенный)»: Настройки → Универсальный доступ → Устный контент → Голоса → Чешский.', 'Для кращої якості на iPhone завантажте голос «Zuzana (покращений)»: Параметри → Доступність → Озвучений вміст (Spoken Content) → Голоси → Чеська.')}</p>
      <button class="btn ghost" data-a="reset" style="margin-top:20px;color:var(--red)">${U('Сбросить весь прогресс', 'Скинути весь прогрес')}</button>`;
  },
  backup() {
    return `${backBtn()}<h1>${U('Резервная копия', 'Резервна копія')}</h1>
      <p class="muted">${U('Прогресс хранится на этом устройстве. Иногда сохраняйте копию (например, в Заметки или Файлы), чтобы ничего не потерять или перенести на другое устройство.', 'Прогрес зберігається на цьому пристрої. Час від часу зберігайте копію (наприклад, у Нотатки або Файли), щоб нічого не втратити чи перенести на інший пристрій.')}</p>
      <div class="btns" style="margin-bottom:12px"><button class="btn" data-a="exportCopy">📋 ${U('Скопировать', 'Скопіювати')}</button><button class="btn sec" data-a="exportFile">💾 ${U('Файл', 'Файл')}</button></div>
      <h2>${U('Восстановить', 'Відновити')}</h2>
      <textarea class="inp" id="imp" placeholder="${U('Вставьте сюда скопированный текст резервной копии', 'Вставте сюди скопійований текст резервної копії')}"></textarea>
      <div class="btns" style="margin-top:10px"><button class="btn green" data-a="importText">${U('Восстановить', 'Відновити')}</button>
      <label class="btn sec">📂 ${U('Из файла', 'З файлу')}<input type="file" id="impf" accept=".json,application/json,text/plain" style="display:none"></label></div>`;
  },
  tips() {
    if (UK) return `${backBtn()}<h1>Як вчитися</h1><div class="theory">
      <div class="note"><b>Головне правило: потроху, але щодня.</b> 15–20 хвилин щодня дають більше, ніж 3 години раз на тиждень. Тримайте 🔥 серію!</div>
      <h3>Щоденний порядок</h3><ol>
      <li><b>Спочатку повторення 🔁</b> — алгоритм FSRS показує слово саме тоді, коли ви починаєте його забувати. Це найефективніший момент, щоб запам’ятати надовго.</li>
      <li><b>Потім один новий урок</b> із курсу. Не більше 1–2 на день, інакше повторень стане забагато.</li>
      <li><b>5 хвилин аудіювання 🎧</b> — проблему «не розумію, що кажуть» розв’язує лише слухання.</li></ol>
      <h3>Поради</h3><ul>
      <li>Завжди <b>промовляйте вголос</b> слідом за озвучкою (метод «шедоуїнг»). Це тренує і мовлення, і розуміння.</li>
      <li>Під час повторення чесно відповідайте «Не знаю» — алгоритм підлаштується.</li>
      <li>Розділ <b>«Розмовна чеська»</b> обов’язковий: на вулиці кажуть <i>dobrej</i>, <i>sem</i>, <i>vokno</i> — а не як у підручнику.</li>
      <li>З репетитором розбирайте те, що незрозуміло тут, і тренуйте розмову — а слова й форми вчіть у застосунку.</li>
      <li>Говоріть чеською в магазині й на вулиці, навіть якщо вам відповідають англійською. Кожен маленький діалог — перемога.</li>
      <li>Слухайте фоном: Český rozhlas (Radiožurnál), дитячі передачі ČT :D (Déčko) — проста мова, серіали в iVysílání з чеськими субтитрами.</li></ul>
      <h3>Українцям пощастило</h3><p>Чеська дуже близька до української: <i>hodina</i> = година, <i>neděle</i> = неділя, <i>rodina</i> = родина, <i>čas</i> = час, <i>h</i> звучить як українське «г». Користуйтеся цим — але стережіться хибних друзів (Ще → Хибні друзі).</p>
      <h3>Кольори</h3><p>🟡 — слово вчиться, 🟢 — інтервал повторення понад 21 день, слово вважається вивченим.</p></div>`;
    return `${backBtn()}<h1>Как учиться</h1><div class="theory">
      <div class="note"><b>Главное правило: понемногу, но каждый день.</b> 15–20 минут ежедневно дают больше, чем 3 часа раз в неделю. Держите 🔥 серию!</div>
      <h3>Ежедневный порядок</h3><ol>
      <li><b>Сначала повторения 🔁</b> — алгоритм FSRS показывает слово ровно тогда, когда вы начинаете его забывать. Это самое эффективное время, чтобы запомнить надолго.</li>
      <li><b>Потом один новый урок</b> из курса. Не больше 1–2 в день, иначе повторения разрастутся.</li>
      <li><b>5 минут аудирования 🎧</b> — ваша главная проблема «не понимаю, что говорят» решается только слушанием.</li></ol>
      <h3>Советы</h3><ul>
      <li>Всегда <b>произносите вслух</b> вслед за озвучкой (метод «шэдоуинг»). Это тренирует и речь, и понимание.</li>
      <li>При повторении честно отвечайте «Не знаю» — алгоритм подстроится.</li>
      <li>Раздел <b>«Разговорный чешский»</b> обязателен: на улице говорят <i>dobrej</i>, <i>sem</i>, <i>vokno</i> — а не как в учебнике.</li>
      <li>С репетитором разбирайте то, что непонятно здесь, и тренируйте разговор — а слова и формы учите в приложении.</li>
      <li>Используйте чешский в магазине и на улице, даже если ответят по-английски. Каждый маленький диалог — победа.</li>
      <li>Слушайте фоном: Český rozhlas (Radiožurnál), детские передачи ČT :D (Déčko) — простая речь, сериалы в iVysílání с чешскими субтитрами.</li></ul>
      <h3>Цвета</h3><p>🟡 — слово учится, 🟢 — интервал повторения больше 21 дня, считается выученным.</p></div>`;
  },
  install() {
    const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
    if (UK) return `${backBtn()}<h1>Встановлення на iPhone</h1><div class="theory">
      <ol><li>Відкрийте адресу застосунку в <b>Safari</b>.</li>
      <li>Натисніть кнопку <b>«Поділитися»</b> (квадрат зі стрілкою вгору).</li>
      <li>Виберіть <b>«На початковий екран»</b> → «Додати».</li>
      <li>Запускайте з іконки <b>Česky</b> — застосунок відкриється на весь екран і працюватиме навіть без інтернету.</li></ol>
      <div class="warn">Важливо: займайтеся саме через іконку на початковому екрані, а не у вкладці Safari — у них різне сховище прогресу. І час від часу робіть резервну копію в «Ще → Резервна копія».</div>
      <p>${standalone ? '✅ Зараз застосунок запущено з початкового екрана.' : 'ℹ️ Зараз застосунок відкрито в браузері.'}</p></div>`;
    return `${backBtn()}<h1>Установка на iPhone</h1><div class="theory">
      <ol><li>Откройте адрес приложения в <b>Safari</b>.</li>
      <li>Нажмите кнопку <b>«Поделиться»</b> (квадрат со стрелкой вверх).</li>
      <li>Выберите <b>«На экран „Домой“»</b> → «Добавить».</li>
      <li>Запускайте с иконки <b>Česky</b> — приложение откроется на весь экран и будет работать даже без интернета.</li></ol>
      <div class="warn">Важно: занимайтесь именно через иконку на экране «Домой», а не во вкладке Safari — у них разное хранилище прогресса. И иногда делайте резервную копию в «Ещё → Резервная копия».</div>
      <p>${standalone ? '✅ Сейчас приложение запущено с экрана «Домой».' : 'ℹ️ Сейчас приложение открыто в браузере.'}</p></div>`;
  },
  listen() {
    const learned = Object.keys(S.cards).filter(i => ITEMS[i] && (ITEMS[i].ex || ITEMS[i].phrase)).length;
    const li = (v, ic, t, s) => `<button class="li" data-a="listen" data-v="${v}"><span class="ic">${ic}</span><span class="grow"><div class="t">${t}</div><div class="s">${s}</div></span><span class="chev">›</span></button>`;
    return `${backBtn()}<h1>🎧 ${U('Аудирование', 'Аудіювання')}</h1><p class="muted" style="margin-top:-6px">${U('Самый быстрый способ начать понимать чехов — много слушать. Предложения озвучиваются, вы угадываете смысл или записываете.', 'Найшвидший спосіб почати розуміти чехів — багато слухати. Речення озвучуються, ви вгадуєте зміст або записуєте.')}</p>
      <div class="list">
        ${li('mean', '👂', U('Понять смысл', 'Зрозуміти зміст'), U('Слушаете фразу — выбираете перевод', 'Слухаєте фразу — обираєте переклад'))}
        ${li('dict', '✍️', U('Диктант', 'Диктант'), U('Слушаете — пишете по-чешски', 'Слухаєте — пишете чеською'))}
        ${li('word', '🔤', U('Слова на слух', 'Слова на слух'), U('Узнать изученные слова по звуку', 'Впізнати вивчені слова на слух'))}
      </div>
      <p class="small muted">${U('Берутся фразы из изученных слов и разговорника', 'Беруться фрази з вивчених слів і розмовника')} (${learned}). ${U('Если изученного мало — из всего курса уровня A1.', 'Якщо вивченого мало — з усього курсу рівня A1.')}</p>`;
  }
};

/* ===================== Session engine ===================== */
let SS = null;
const ITEM_POOL_WORDS = Object.keys(ITEMS).filter(i => !ITEMS[i].phrase);
const ITEM_POOL_PHR = Object.keys(ITEMS).filter(i => ITEMS[i].phrase);

function optsFor(it, field) {
  const base = DECK_IDS[it.deck] || [];
  const seen = new Set([it[field]]); const out = [];
  const take = pool => { for (const id of shuffle(pool)) { const v = ITEMS[id][field]; if (!seen.has(v)) { seen.add(v); out.push(v); } if (out.length >= 3) break; } };
  take(base);
  if (out.length < 3) take(it.phrase ? ITEM_POOL_PHR : ITEM_POOL_WORDS);
  return shuffle([it[field], ...out]);
}
const T = {
  intro: it => ({ k: 'intro', id: it.id }),
  cz2ru: it => ({ k: 'mc', id: it.id, label: U('Что это значит?', 'Що це означає?'), prompt: it.cz, cz: true, sayText: it.cz, autoSay: true, opts: optsFor(it, 'ru'), ans: it.ru }),
  ru2cz: it => ({ k: 'mc', id: it.id, label: U('Как это по-чешски?', 'Як це чеською?'), prompt: it.ru, opts: optsFor(it, 'cz'), ans: it.cz, sayText: it.cz, sayAfter: true }),
  listen: it => ({ k: 'mc', id: it.id, label: U('Что вы услышали?', 'Що ви почули?'), listen: true, sayText: it.cz, autoSay: true, opts: optsFor(it, 'ru'), ans: it.ru, reveal: it.cz }),
  write: it => ({ k: 'write', id: it.id, label: U('Напишите по-чешски', 'Напишіть чеською'), prompt: it.ru, ans: it.cz, show: it.cz, sayText: it.cz, sayAfter: true, hint: it.cz.length > 2 ? it.cz[0] + '…' : '' }),
  order: it => ({ k: 'order', id: it.id, label: U('Составьте фразу', 'Складіть фразу'), prompt: it.ru, ans: it.cz, sayText: it.cz, sayAfter: true }),
  flash: it => ({ k: 'flash', id: it.id, dir: (S.cards[it.id] && S.cards[it.id].s > 4 && Math.random() < 0.5) ? 'ru' : 'cz' }),
};
const isLong = it => !it.cz.includes(' / ') && !it.cz.includes('…') && it.cz.split(' ').length >= 3;
const produce = it => isLong(it) ? T.order(it) : T.write(it);

function gramTask(ex, gid) {
  const type = ex.t || (ex.o ? 'c' : ex.q ? 'w' : 'o');
  const a0 = String(ex.a).split('|')[0];
  const full = ex.q && /_{3,}/.test(ex.q) ? ex.q.replace(/_{3,}/, a0) : (type !== 'c' ? a0 : null);
  const base = { gid, sub: ex.ru, expl: ex.e, sayText: full, sayAfter: !!full, full: full && full !== a0 ? full : '' };
  if (type === 'c') return Object.assign(base, { k: 'mc', label: U('Выберите правильный вариант', 'Оберіть правильний варіант'), prompt: ex.q, blank: true, opts: shuffle([ex.a, ...ex.o]), ans: ex.a });
  if (type === 'w') return Object.assign(base, { k: 'write', label: /_{3,}/.test(ex.q) ? U('Впишите пропущенное', 'Впишіть пропущене') : U('Переведите на чешский', 'Перекладіть чеською'), prompt: ex.q, blank: true, ans: ex.a, show: a0 });
  return Object.assign(base, { k: 'order', label: U('Составьте предложение', 'Складіть речення'), prompt: ex.ru, sub: '', ans: ex.a, x: ex.x, full: '' });
}

function startSession(cfg) {
  if (!cfg.queue || !cfg.queue.length) return toast(U('Нечего тренировать', 'Немає що тренувати'));
  SS = Object.assign({ i: 0, ok: 0, bad: 0, t0: Date.now(), graded: new Set(), miss: new Set(), n0: cfg.queue.length }, cfg);
  SS.queue.forEach(t => t.rep = 0);
  $('#sess').classList.add('open');
  renderTask();
}
function closeSession() { if ('speechSynthesis' in window) speechSynthesis.cancel(); $('#sess').classList.remove('open'); $('#sess').innerHTML = ''; SS = null; render(); }

const btnIdk = () => `<button class="btn ghost" data-a="idk" style="flex:.6">${U('Не знаю', 'Не знаю')}</button>`;
const btnCheck = () => `<button class="btn" data-a="check" id="chk" disabled>${U('Проверить', 'Перевірити')}</button>`;

function renderTask() {
  const t = SS.queue[SS.i]; if (!t) return finishSession();
  SS.ans = null; SS.revealed = false;
  const pct = SS.i / SS.queue.length * 100;
  let body = '', foot = '';
  const it = t.id ? ITEMS[t.id] : null;
  const head = t.label ? `<div class="kind">${esc(t.label)}</div>` : '';
  const promptHtml = t.blank ? fmtBlank(t.prompt) : esc(t.prompt);
  const subHtml = t.sub ? `<div class="sub">${esc(t.sub)}</div>` : '';
  const listenBox = t.listen ? `<div class="row" style="justify-content:center;margin:20px 0 6px">${spk(t.sayText, 'big')}${spkSlow(t.sayText)}</div>` : '';
  switch (t.k) {
    case 'intro':
      body = `<div class="kind">${it.phrase ? U('Новая фраза', 'Нова фраза') : U('Новое слово', 'Нове слово')}</div><div class="flash">
        <div>${spk(it.cz, 'big')}</div><div class="w">${esc(it.cz)}${gtag(it.tag)}</div><div class="tr">${esc(it.ru)}</div>
        ${it.note ? `<div class="small muted">${esc(it.note)}</div>` : ''}
        ${it.ex ? `<div class="ex"><b>${esc(it.ex)}</b> ${spk(it.ex)}<br>${esc(it.exRu)}</div>` : ''}</div>
        <p class="small muted center">${U('Повторите вслух вслед за озвучкой 🗣️', 'Повторіть уголос слідом за озвучкою 🗣️')}</p>`;
      foot = `<button class="btn" data-a="next">${U('Дальше', 'Далі')}</button>`;
      break;
    case 'theory': {
      const g = GR[t.gid];
      body = `<div class="kind">${U('Теория', 'Теорія')}</div><h1 style="margin-top:0">${esc(g.title)}</h1><div class="theory">${g.theory}</div>`;
      foot = `<button class="btn green" data-a="next">${g.ex && g.ex.length ? U('К упражнениям →', 'До вправ →') : U('Готово', 'Готово')}</button>`;
      break;
    }
    case 'mc':
      body = `${head}${listenBox}${t.listen ? '' : `<div class="row"><div class="prompt grow ${t.cz ? 'cz' : ''}">${promptHtml}</div>${t.cz ? spk(t.sayText) : ''}</div>`}${subHtml}
        <div class="opts">${t.opts.map((o, i) => `<button class="opt" data-a="pick" data-v="${i}">${esc(o)}</button>`).join('')}</div>`;
      foot = `<button class="btn ghost" data-a="idk">${U('Не знаю', 'Не знаю')}</button>`;
      break;
    case 'write':
      body = `${head}${listenBox}${t.prompt ? `<div class="prompt">${promptHtml}</div>` : ''}${subHtml}
        <input class="inp" id="ans" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${t.hint ? U('Подсказка: ', 'Підказка: ') + esc(t.hint) : U('Ответ по-чешски', 'Відповідь чеською')}">${diacBar()}
        <button class="btn ghost" data-a="skip" style="margin-top:6px;font-size:15px;font-weight:600">⏭ ${U('Пропустить правописание', 'Пропустити правопис')}</button>`;
      foot = `<div class="btns">${btnIdk()}${btnCheck()}</div>`;
      break;
    case 'order': {
      if (!t.pool) {
        const words = String(t.ans).split('|')[0].replace(/[.,!?;:„“"]/g, '').split(/\s+/).filter(Boolean);
        t.pool = shuffle([...words, ...(t.x || [])]).map(w => ({ w, used: false })); t.picked = [];
      }
      t.picked = []; t.pool.forEach(p => p.used = false);
      body = `${head}<div class="prompt">${esc(t.prompt)}</div>${subHtml}<div class="tiles" id="picked"></div><div class="tiles pool" id="pool"></div>`;
      foot = `<div class="btns">${btnIdk()}${btnCheck()}</div>`;
      break;
    }
    case 'flash': {
      const front = t.dir === 'cz' ? `<div>${spk(it.cz, 'big')}</div><div class="w">${esc(it.cz)}</div>` : `<div class="w">${esc(it.ru)}</div><div class="small muted">${U('Вспомните по-чешски', 'Пригадайте чеською')}</div>`;
      body = `<div class="kind">${t.dir === 'cz' ? U('Вспомните перевод', 'Пригадайте переклад') : U('Вспомните по-чешски', 'Пригадайте чеською')}</div><div class="flash" id="fc">${front}</div>`;
      foot = `<button class="btn" data-a="reveal">${U('Показать ответ', 'Показати відповідь')}</button>`;
      break;
    }
  }
  $('#sess').innerHTML = `<div class="s-top"><button class="x" data-a="quit" aria-label="${U('Закрыть', 'Закрити')}">✕</button><div class="prog"><i style="width:${pct}%"></i></div><span class="small muted">${SS.i + 1}/${SS.queue.length}</span></div>
    <div class="s-body" id="sb">${body}</div><div class="s-foot" id="foot">${foot}</div>`;
  if (t.k === 'order') drawTiles();
  if (t.k === 'write') { const inp = $('#ans'); inp.addEventListener('input', () => { $('#chk').disabled = !inp.value.trim(); }); inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.value.trim()) { e.preventDefault(); ACT.check(); } }); if (!t.listen) setTimeout(() => inp.focus(), 50); }
  const auto = S.set.auto || t.listen;
  if (t.k === 'intro' && S.set.auto) say(it.cz);
  else if (t.autoSay && auto) say(t.sayText);
  else if (t.k === 'flash' && t.dir === 'cz' && S.set.auto) say(it.cz);
}
function drawTiles() {
  const t = SS.queue[SS.i];
  $('#picked').innerHTML = t.picked.map((pi, i) => `<button class="tl" data-a="untile" data-v="${i}">${esc(t.pool[pi].w)}</button>`).join('');
  $('#pool').innerHTML = t.pool.map((p, i) => `<button class="tl ${p.used ? 'used' : ''}" data-a="tile" data-v="${i}">${esc(p.w)}</button>`).join('');
  const c = $('#chk'); if (c) c.disabled = !t.picked.length;
}

function feedback(ok, almost) {
  const t = SS.queue[SS.i];
  SS.ans = { ok };
  if (ok) { SS.ok++; if (!t.rep) addXP(1); } else { SS.bad++; if (t.id) SS.miss.add(t.id); }
  // SRS grading on first attempt per card in review sessions
  if (SS.srs && t.id && !SS.graded.has(t.id) && t.k !== 'flash') { SS.graded.add(t.id); grade(t.id, ok ? (almost ? 2 : 3) : 1); save(); }
  if (!ok && t.rep < 2) { const c = Object.assign({}, t, { rep: t.rep + 1, pool: null }); if (c.k === 'mc') c.opts = shuffle(c.opts); SS.queue.push(c); }
  const it = t.id ? ITEMS[t.id] : null;
  const shown = t.show || t.ans;
  const praise = UK ? ['Правильно! ✓', 'Výborně! ✓', 'Správně! ✓', 'Super! ✓'] : ['Верно! ✓', 'Výborně! ✓', 'Správně! ✓', 'Super! ✓'];
  let html = `<div class="fb"><div class="h">${ok ? (almost ? U('Почти верно! 👍', 'Майже правильно! 👍') : praise[Math.random() * 4 | 0]) : U('Неверно', 'Неправильно')}</div>`;
  if (!ok || almost) html += `<div class="a">${U('Правильно', 'Правильно')}: <b>${esc(String(shown).split('|')[0])}</b>${almost ? ` <span class="small muted">${U('(обратите внимание на háček и čárka)', '(зверніть увагу на háček і čárka)')}</span>` : ''}</div>`;
  if (t.full) html += `<div class="a">${esc(t.full)}</div>`;
  if (t.reveal) html += `<div class="a">🔊 <b>${esc(t.reveal)}</b></div>`;
  if (it && (t.k === 'mc' || t.k === 'write') && it.ex && !t.listen) html += `<div class="small muted" style="margin-top:4px">${esc(it.ex)} — ${esc(it.exRu)}</div>`;
  if (t.expl) html += `<div class="small" style="margin-top:6px">💡 ${t.expl}</div>`;
  html += `</div><div class="row">${t.sayText ? spk(t.sayText) : ''}<button class="btn ${ok ? 'green' : 'red'} grow" data-a="next">${U('Дальше', 'Далі')}</button></div>`;
  const f = $('#foot'); f.className = 's-foot ' + (ok ? 'ok' : 'bad'); f.innerHTML = html;
  if (t.sayAfter && S.set.auto && t.sayText) say(t.sayText);
}

function finishSession() {
  const s = SS, acc = s.ok + s.bad ? Math.round(s.ok / (s.ok + s.bad) * 100) : 100;
  let bonus = 0, nextKey = null;
  if (s.type === 'lesson' || s.type === 'grammar') {
    bonus = 5;
    if (s.ids) s.ids.forEach(id => { if (!S.cards[id]) grade(id, s.miss.has(id) ? 1 : 3); });
    if (s.lessonKey) S.done[s.lessonKey] = Date.now();
    if (s.gid) S.done['g:' + s.gid] = S.done['g:' + s.gid] || Date.now();
    const nl = nextLesson(); if (nl && s.lessonKey) nextKey = nl.key;
  }
  if (bonus) addXP(bonus); else save();
  const mins = Math.max(1, Math.round((Date.now() - s.t0) / 60000));
  const msgs = acc >= 90 ? ['Výborně! 🎉', 'Skvělé! 🌟'] : acc >= 70 ? ['Dobře! 👍', 'Pěkně! 👏'] : ['Nevadí, jedeme dál! 💪'];
  const left = s.type === 'review' ? dueIds().length : 0;
  $('#sess').innerHTML = `<div class="s-top"><span></span></div><div class="s-body"><div class="done-big">${acc >= 90 ? '🏆' : acc >= 70 ? '🎉' : '💪'}</div>
    <h1 class="center">${msgs[Math.random() * msgs.length | 0]}</h1><p class="center muted">${esc(s.title || '')}</p>
    <div class="stat3"><div><b>${acc}%</b><span>${U('точность', 'точність')}</span></div><div><b>+${s.ok + bonus}</b><span>${U('очков', 'балів')}</span></div><div><b>${mins}</b><span>${U('мин', 'хв')}</span></div></div>
    ${s.type === 'lesson' && s.ids ? `<p class="center small muted">${U('Слова добавлены в повторения 🔁 — алгоритм напомнит о них в нужный момент.', 'Слова додано до повторень 🔁 — алгоритм нагадає про них у потрібний момент.')}</p>` : ''}
    ${left ? `<p class="center small muted">${U('Осталось к повторению', 'Залишилося до повторення')}: ${left}</p>` : ''}
    </div><div class="s-foot">${nextKey ? `<button class="btn green" data-a="lessonNext" data-v="${nextKey}" style="margin-bottom:10px">${U('Следующий урок →', 'Наступний урок →')}</button>` : ''}
    ${left ? `<button class="btn green" data-a="reviewMore" style="margin-bottom:10px">${U('Повторить ещё', 'Повторити ще')}</button>` : ''}
    <button class="btn sec" data-a="close">${U('Готово', 'Готово')}</button></div>`;
}

/* ---------- session builders ---------- */
function vocabTasks(ids) {
  const its = ids.map(id => ITEMS[id]), q = [];
  for (let g = 0; g < its.length; g += 4) {
    const grp = its.slice(g, g + 4);
    grp.forEach(it => q.push(T.intro(it)));
    shuffle(grp).forEach(it => q.push(T.cz2ru(it)));
  }
  shuffle(its).forEach((it, i) => q.push(i % 2 ? T.listen(it) : T.ru2cz(it)));
  shuffle(its).forEach(it => q.push(produce(it)));
  return q;
}
function startLesson(key) {
  const L = LESSON[key]; if (!L) return;
  if (L.type === 'g') return startGrammar(L.gid, key);
  startSession({ type: 'lesson', title: L.title, lessonKey: key, ids: L.ids, queue: vocabTasks(L.ids) });
}
function startGrammar(gid, lessonKey) {
  const g = GR[gid];
  const q = [{ k: 'theory', gid }, ...(g.ex || []).map(e => gramTask(e, gid))];
  startSession({ type: 'grammar', title: g.title, gid, lessonKey: lessonKey || ('g:' + gid), queue: q });
}
function reviewTask(it) {
  if (S.set.mode === 'flash') return T.flash(it);
  const c = S.cards[it.id] || { s: 0 }, r = Math.random();
  if (c.s < 2) return r < 0.5 ? T.cz2ru(it) : T.listen(it);
  if (c.s < 10) return r < 0.4 ? T.ru2cz(it) : r < 0.7 ? T.listen(it) : produce(it);
  return r < 0.65 ? produce(it) : T.listen(it);
}
function startReview() {
  const ids = dueIds().slice(0, 40);
  if (!ids.length) return toast(U('Сейчас нечего повторять 👌', 'Зараз немає що повторювати 👌'));
  startSession({ type: 'review', title: U('Повторение', 'Повторення'), srs: true, queue: shuffle(ids).map(id => reviewTask(ITEMS[id])) });
}

/* ===================== Actions ===================== */
const ACT = {
  nav: (v, el) => go(v, el.dataset.w),
  back,
  setLang,
  say: v => say(v),
  sayslow: v => say(v, true),
  lesson: v => startLesson(v),
  lessonNext: v => { closeSession(); startLesson(v); },
  review: startReview,
  reviewMore: () => { closeSession(); startReview(); },
  close: closeSession,
  quit: () => { if (!SS || SS.i === 0 || SS.type === 'review' || confirm(U('Выйти из урока? Прогресс этого урока не сохранится.', 'Вийти з уроку? Прогрес цього уроку не збережеться.'))) closeSession(); },
  next: () => { SS.i++; renderTask(); $('#sb') && ($('#sb').scrollTop = 0); },
  pick: v => {
    if (SS.ans) return; const t = SS.queue[SS.i], i = +v, ok = t.opts[i] === t.ans;
    document.querySelectorAll('.opt').forEach((b, j) => { b.classList.add(t.opts[j] === t.ans ? 'ok' : j === i ? 'bad' : 'dim'); });
    feedback(ok);
  },
  skip: () => {
    if (SS.ans) return; const t = SS.queue[SS.i];
    // In reviews the card still needs a grade: swap the spelling task for a multiple-choice one on the same word
    if (SS.srs && t.id && !SS.graded.has(t.id)) { SS.queue[SS.i] = Object.assign(T.ru2cz(ITEMS[t.id]), { rep: t.rep }); renderTask(); return; }
    // Otherwise skip without penalty, but show the correct spelling
    SS.ans = { ok: true, skipped: true };
    const inp = $('#ans'); if (inp) { inp.blur(); inp.disabled = true; }
    const shown = String(t.show || t.ans).split('|')[0];
    $('#foot').className = 's-foot';
    $('#foot').innerHTML = `<div class="fb"><div class="h">${U('Пропущено', 'Пропущено')} ⏭</div><div class="a">${U('Правильно', 'Правильно')}: <b>${esc(shown)}</b></div>${t.full ? `<div class="a">${esc(t.full)}</div>` : ''}${t.expl ? `<div class="small" style="margin-top:6px">💡 ${t.expl}</div>` : ''}</div>
      <div class="row">${t.sayText ? spk(t.sayText) : ''}<button class="btn grow" data-a="next">${U('Дальше', 'Далі')}</button></div>`;
    if (S.set.auto && t.sayText) say(t.sayText);
  },
  idk: () => {
    if (SS.ans) return; const t = SS.queue[SS.i];
    if (t.k === 'mc') document.querySelectorAll('.opt').forEach((b, j) => b.classList.add(t.opts[j] === t.ans ? 'ok' : 'dim'));
    feedback(false);
  },
  check: () => {
    if (SS.ans) return; const t = SS.queue[SS.i];
    if (t.k === 'write') { const v = $('#ans').value; const r = checkAns(v, t.ans); $('#ans').blur(); $('#ans').disabled = true; feedback(r > 0, r === 1); }
    else if (t.k === 'order') { const v = t.picked.map(pi => t.pool[pi].w).join(' '); const r = checkAns(v, t.ans); feedback(r > 0, r === 1); }
  },
  tile: v => { const t = SS.queue[SS.i]; if (SS.ans || t.pool[v].used) return; t.pool[v].used = true; t.picked.push(+v); drawTiles(); say(t.pool[v].w); },
  untile: v => { const t = SS.queue[SS.i]; if (SS.ans) return; const pi = t.picked.splice(+v, 1)[0]; t.pool[pi].used = false; drawTiles(); },
  reveal: () => {
    const t = SS.queue[SS.i], it = ITEMS[t.id];
    $('#fc').innerHTML = `<div>${spk(it.cz, 'big')}</div><div class="w">${esc(it.cz)}${gtag(it.tag)}</div><div class="tr">${esc(it.ru)}</div>${it.note ? `<div class="small muted">${esc(it.note)}</div>` : ''}${it.ex ? `<div class="ex"><b>${esc(it.ex)}</b><br>${esc(it.exRu)}</div>` : ''}`;
    if (t.dir === 'ru' || !S.set.auto) { if (S.set.auto) say(it.cz); }
    const now = Date.now(), c = S.cards[t.id];
    const lab = UK ? ['Знову', 'Важко', 'Добре', 'Легко'] : ['Снова', 'Трудно', 'Хорошо', 'Легко'];
    const first = !SS.graded.has(t.id);
    $('#foot').innerHTML = `<div class="rate">${[1, 2, 3, 4].map(g => `<button class="r${g}" data-a="rate" data-v="${g}">${lab[g - 1]}<small>${first ? fmtIvl(fsrs(c, g, now).ivl) : ''}</small></button>`).join('')}</div>`;
  },
  rate: v => {
    const t = SS.queue[SS.i], g = +v;
    if (!SS.graded.has(t.id)) { SS.graded.add(t.id); grade(t.id, g); save(); }
    if (g === 1) { SS.bad++; if (t.rep < 2) SS.queue.push(Object.assign({}, t, { rep: t.rep + 1 })); } else { SS.ok++; if (!t.rep) addXP(1); }
    ACT.next();
  },
  learnDeck: v => {
    const ids = (DECK_IDS[v] || []).filter(id => !S.cards[id]).slice(0, 8);
    if (!ids.length) return toast(U('Все уже в повторениях. Попробуйте «Тренировку» 💪', 'Усе вже в повтореннях. Спробуйте «Тренування» 💪'));
    const title = v.startsWith('p:') ? PSEC[v.slice(2)].title : DECK[v].title;
    startSession({ type: 'lesson', title, ids, queue: vocabTasks(ids) });
  },
  trainDeck: v => {
    let ids = DECK_IDS[v].filter(id => S.cards[id]);
    if (ids.length < 4) ids = DECK_IDS[v];
    ids = shuffle(ids).slice(0, 12);
    startSession({ type: 'train', title: U('Тренировка', 'Тренування'), queue: ids.map(id => { const it = ITEMS[id], r = Math.random(); return r < 0.3 ? T.cz2ru(it) : r < 0.55 ? T.listen(it) : r < 0.75 ? T.ru2cz(it) : produce(it); }) });
  },
  listenDeck: v => startSession({ type: 'listen', title: U('На слух', 'На слух'), queue: shuffle(DECK_IDS[v]).slice(0, 10).map(id => T.listen(ITEMS[id])) }),
  listenMenu: () => go('listen'),
  listen: mode => {
    const learned = Object.keys(S.cards).filter(i => ITEMS[i]);
    if (mode === 'word') {
      let ids = learned.filter(i => !ITEMS[i].phrase); if (ids.length < 6) ids = DECK_IDS[DECKS[0].id].concat(DECK_IDS[DECKS[1].id]);
      return startSession({ type: 'listen', title: U('Слова на слух', 'Слова на слух'), queue: shuffle(ids).slice(0, 12).map(id => T.listen(ITEMS[id])) });
    }
    // sentence pool: examples + phrases
    let pool = [];
    const add = id => { const it = ITEMS[id]; if (it.phrase) pool.push({ cz: it.cz, ru: it.ru, id }); else if (it.ex) pool.push({ cz: it.ex, ru: it.exRu, id }); };
    learned.forEach(add);
    if (pool.length < 8) { pool = []; Object.keys(ITEMS).filter(i => (DECK[ITEMS[i].deck] || {}).level === 'A1' || ITEMS[i].phrase).forEach(add); }
    pool = shuffle(pool).slice(0, 10);
    const ruAll = Object.values(ITEMS).map(it => it.phrase ? it.ru : it.exRu).filter(Boolean);
    const q = pool.map(p => {
      if (mode === 'dict') return { k: 'write', label: U('Диктант: напишите, что услышали', 'Диктант: напишіть, що почули'), listen: true, sayText: p.cz, autoSay: true, ans: p.cz, show: p.cz, prompt: '', full: '', expl: esc(p.ru) };
      const o = new Set([p.ru]); for (const r of shuffle(ruAll)) { o.add(r); if (o.size >= 4) break; }
      return { k: 'mc', label: U('О чём эта фраза?', 'Про що ця фраза?'), listen: true, sayText: p.cz, autoSay: true, opts: shuffle([...o]), ans: p.ru, reveal: p.cz };
    });
    startSession({ type: 'listen', title: mode === 'dict' ? U('Диктант', 'Диктант') : U('Аудирование', 'Аудіювання'), queue: q });
  },
  gramEx: v => { const g = GR[v]; startSession({ type: 'grammar', title: g.title, gid: v, queue: shuffle(g.ex.map(e => gramTask(e, v))) }); },
  gmix: () => {
    let gs = GRAMMAR.filter(g => S.done['g:' + g.id] && g.ex && g.ex.length);
    if (!gs.length) gs = GRAMMAR.filter(g => g.level === 'A1' && g.ex && g.ex.length).slice(0, 3);
    const all = gs.flatMap(g => g.ex.map(e => [e, g.id]));
    startSession({ type: 'gmix', title: U('Грамматика: микс', 'Граматика: мікс'), queue: shuffle(all).slice(0, 12).map(([e, id]) => gramTask(e, id)) });
  },
  reset: () => { if (confirm(U('Удалить весь прогресс? Это нельзя отменить.', 'Видалити весь прогрес? Це не можна скасувати.')) && confirm(U('Точно? Все карточки и серия будут удалены.', 'Точно? Усі картки й серію буде видалено.'))) { S = DEF(); save(); stack = []; tab = 'home'; render(); toast(U('Прогресс сброшен', 'Прогрес скинуто')); } },
  exportCopy: async () => { const t = JSON.stringify(S); try { await navigator.clipboard.writeText(t); toast(U('Скопировано! Вставьте в Заметки 📋', 'Скопійовано! Вставте в Нотатки 📋')); } catch (e) { $('#imp').value = t; $('#imp').select(); toast(U('Скопируйте текст из поля ниже', 'Скопіюйте текст із поля нижче')); } },
  exportFile: () => { const b = new Blob([JSON.stringify(S)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'cesky-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); },
  importText: () => importData($('#imp').value),
};
function importData(txt) {
  try {
    const d = JSON.parse(txt); if (!d || typeof d.cards !== 'object') throw 0;
    if (!confirm(U('Заменить текущий прогресс данными из копии?', 'Замінити поточний прогрес даними з копії?'))) return;
    S = Object.assign(DEF(), d); S.set = Object.assign(DEF().set, d.set); save(); toast(U('Прогресс восстановлен ✅', 'Прогрес відновлено ✅')); stack = []; tab = 'home'; render();
  } catch (e) { toast(U('Не получилось прочитать копию', 'Не вдалося прочитати копію')); }
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const tb = e.target.closest('#tabs button');
  if (tb) { tab = tb.dataset.tab; stack = []; render(); window.scrollTo(0, 0); return; }
  const ti = e.target.closest('.theory i'); if (ti) { say(ti.textContent); return; }
  const el = e.target.closest('[data-a]'); if (!el) return;
  const f = ACT[el.dataset.a]; if (f) f(el.dataset.v, el);
});
function insChar(c) { const i = $('#ans'); if (!i || i.disabled) return; const s = i.selectionStart ?? i.value.length, en = i.selectionEnd ?? s; i.value = i.value.slice(0, s) + c + i.value.slice(en); i.setSelectionRange(s + 1, s + 1); i.dispatchEvent(new Event('input')); }
['touchstart', 'mousedown'].forEach(ev => document.addEventListener(ev, e => { const b = e.target.closest('[data-ins]'); if (b) { e.preventDefault(); insChar(b.dataset.ins); } }, { passive: false }));
document.addEventListener('input', e => {
  if (e.target.id === 'q') {
    const q = strip(e.target.value.trim().toLowerCase());
    $('#decks').style.display = q ? 'none' : '';
    if (!q) return $('#qres').innerHTML = '';
    const res = Object.keys(ITEMS).filter(id => { const it = ITEMS[id]; return strip(it.cz.toLowerCase()).includes(q) || it.ru.toLowerCase().includes(q); }).slice(0, 60);
    $('#qres').innerHTML = res.length ? `<div class="list">${res.map(wordRow).join('')}</div>` : `<p class="muted center">${U('Ничего не найдено', 'Нічого не знайдено')}</p>`;
  }
  if (e.target.dataset.set === 'rate') { $('#rv').textContent = e.target.value; }
});
document.addEventListener('change', e => {
  if (e.target.dataset.lang) { setLang(e.target.value); return; }
  const k = e.target.dataset.set;
  if (k) { let v = e.target.value; if (k === 'goal') v = +v; if (k === 'rate') v = +v; if (k === 'auto') v = v === '1'; S.set[k] = v; save(); if (k === 'rate') say('Dobrý den, jak se máte?'); }
  if (e.target.id === 'impf' && e.target.files[0]) { const r = new FileReader(); r.onload = () => importData(r.result); r.readAsText(e.target.files[0]); }
});

render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
