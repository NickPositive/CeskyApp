/* Грамматика. Чешские слова в <i>…</i> можно нажать — они озвучиваются.
   Упражнения: {q:'... ___ ...', a:'ответ', o:[неверные варианты], ru:'перевод', e:'пояснение'}
   t:'c' — выбор, t:'w' — ввод (a может содержать варианты через |), t:'o' — собрать предложение из слов. */
(function () {
const tb = (head, rows) => `<div class="tw"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => c.startsWith('!') ? `<td>${c.slice(1)}</td>` : `<td><i>${c}</i></td>`).join('')}</tr>`).join('')}</table></div>`;

window.GRAMMAR = [
/* ============================ A1 ============================ */
{ id: 'vyslovnost', level: 'A1', title: 'Алфавит и произношение', short: 'Háček, čárka, ř, ударение',
theory: `
<p>Хорошая новость: чешский читается <b>почти так, как пишется</b>. Выучите правила один раз — и сможете прочитать любое слово. Нажимайте на <i>синие слова</i>, чтобы послушать.</p>
<div class="note"><b>Ударение — всегда на первый слог.</b> <i>Praha</i> — ПРага, <i>dobrý den</i> — ДОбры ден, <i>nemocnice</i> — НЕмоцнице. Это главная причина «русского акцента», следите за ним!</div>
<h3>Čárka и kroužek = долгота (не ударение!)</h3>
<p><b>á é í ó ú ů ý</b> — гласный тянется примерно в 2 раза дольше. Долгота меняет смысл: <i>byt</i> (квартира) — <i>být</i> (быть), <i>sud</i> (бочка) — <i>soud</i> (суд).</p>
<p><b>ů</b> (с кружком) — это тоже долгое «у». Пишется в середине и конце слова: <i>dům</i>, <i>stůl</i>. В начале слова — <b>ú</b>: <i>úterý</i>.</p>
<h3>Háček = «смягчает» или делает шипящим</h3>
${tb(['Буква', 'Звук', 'Пример'], [['č', '!ч', 'čaj'], ['š', '!ш', 'škola'], ['ž', '!ж', 'žena'], ['ř', '!р+ж одновременно', 'řeka'], ['ď ť ň', '!дь, ть, нь', 'ťuk, Plzeň'], ['ě', '!смягчает: dě=дье, tě=тье, ně=нье, bě=бье, mě=мнье', 'děti, město']])}
<h3>Буквы-ловушки для русских</h3>
${tb(['Буква', 'Читается', 'Пример'], [['c', '!ц', 'cena'], ['ch', '!х', 'chléb'], ['h', '!звонкое «г» (как в украинском)', 'hora'], ['j', '!й', 'jahoda'], ['y / ý', '!и (не «ы»!)', 'byt'], ['di, ti, ni', '!дьи, тьи, ньи (мягко)', 'ticho'], ['dy, ty, ny', '!ды, ты, ны (твёрдо)', 'tady']])}
<div class="warn"><b>Ř</b> — самый трудный звук. Попробуйте сказать «р» и одновременно «ж», язык вибрирует. Скороговорка: <i>Tři sta třicet tři stříbrných stříkaček</i>. Если не получается — говорите «рж», вас поймут.</div>
<p>Как и в русском, звонкие на конце оглушаются: <i>chléb</i> [хлеп], <i>let</i>.</p>`,
ex: [
  { q: 'Куда падает ударение в чешском?', a: 'Всегда на первый слог', o: ['На последний слог', 'На любой слог', 'На долгий гласный'] },
  { q: 'Что означает čárka (á, í, é)?', a: 'Звук долгий', o: ['На него ударение', 'Звук мягкий', 'Звук не читается'] },
  { q: 'Как читается «c» в слове cena?', a: 'ц', o: ['к', 'с', 'ч'] },
  { q: 'Как читается «ch» в слове chléb?', a: 'х', o: ['ч', 'ц', 'к'] },
  { q: 'Как читается «y» в слове byt?', a: 'как «и»', o: ['как «ы»', 'как «у»', 'как «й»'] },
  { q: 'Как читается «h» в слове hora?', a: 'как звонкое украинское «г»', o: ['как русское «х»', 'не читается', 'как «к»'] },
  { q: 'Какая буква читается как «ж»?', a: 'ž', o: ['z', 'š', 'ř'] },
  { q: 'Как пишется «дом» (долгое у в середине)?', a: 'dům', o: ['dúm', 'dum', 'doum'] },
  { q: 'Как читается «ně» в слове někdo?', a: 'нье (мягко)', o: ['не (твёрдо)', 'нё', 'нэ'] },
]},

{ id: 'byt', level: 'A1', title: 'Глагол být и местоимения', short: 'jsem, jsi, je…',
theory: `
<p>Глагол <i>být</i> (быть) — самый важный. В отличие от русского, в настоящем времени его <b>нельзя пропускать</b>: не «я студент», а «я <b>есть</b> студент» — <i>Jsem student</i>.</p>
${tb(['', 'Быть', 'Не быть'], [['já', 'jsem', 'nejsem'], ['ty', 'jsi', 'nejsi'], ['on / ona / ono', 'je', 'není'], ['my', 'jsme', 'nejsme'], ['vy', 'jste', 'nejste'], ['oni / ony / ona', 'jsou', 'nejsou']])}
<div class="note">Местоимения обычно <b>опускаются</b> — форма глагола и так показывает лицо: <i>Jsem z Ruska</i> (Я из России). <i>Já</i> говорят только для акцента.</div>
<div class="warn">Отрицание от <i>je</i> — особое: <i>není</i>. <i>Pan Novák tady není</i> — Пана Новака здесь нет.</div>
<p><i>Vy</i> — вежливое «вы» (как в русском): <i>Odkud jste?</i> — Откуда вы?</p>
<p>Полезное: <i>Jsem z Ukrajiny / z Ruska / z Kazachstánu</i>. <i>Jsem doma / v práci</i> — я дома / на работе.</p>`,
ex: [
  { q: 'Já ___ student.', a: 'jsem', o: ['jsi', 'je', 'jsou'], ru: 'Я студент.' },
  { q: 'Ty ___ doma?', a: 'jsi', o: ['jsem', 'je', 'jste'], ru: 'Ты дома?' },
  { q: 'Petr ___ v práci.', a: 'je', o: ['jsou', 'jsi', 'jsem'], ru: 'Петр на работе.' },
  { q: 'My ___ z Ukrajiny.', a: 'jsme', o: ['jste', 'jsou', 'jsem'], ru: 'Мы из Украины.' },
  { q: 'Odkud ___?', a: 'jste', o: ['jsme', 'jsi', 'jsou'], ru: 'Откуда вы?' },
  { q: 'Oni ___ Češi.', a: 'jsou', o: ['jsme', 'je', 'jste'], ru: 'Они чехи.' },
  { q: 'Pan Novák tady ___.', a: 'není', o: ['nejsi', 'neje', 'nejsou'], ru: 'Пана Новака здесь нет.', e: 'Отрицание от <b>je</b> — особая форма <b>není</b>.' },
  { t: 'w', q: 'Já ___ unavený.', a: 'nejsem', ru: 'Я не устал.' },
  { t: 'o', ru: 'Я из России.', a: 'Jsem z Ruska.' },
  { t: 'o', ru: 'Мы не дома.', a: 'Nejsme doma.' },
]},

{ id: 'negace', level: 'A1', title: 'Отрицание и вопросы', short: 'ne- слитно, двойное отрицание',
theory: `
<p><b>ne-</b> пишется <b>слитно</b> с глаголом: <i>mám → nemám</i>, <i>vím → nevím</i>, <i>rozumím → nerozumím</i>.</p>
<p>Как и в русском, отрицаний может быть несколько: <i>Nikdo nic neví</i> — Никто ничего не знает. <i>Nikdy nepiju kávu</i> — Я никогда не пью кофе.</p>
<h3>Вопросы</h3>
<p>Вопрос «да/нет» делается просто интонацией, порядок слов не меняется: <i>Je to daleko?</i> — Это далеко? <i>Máš čas?</i> — У тебя есть время?</p>
<div class="note">Чехи часто отвечают не «да/нет», а повторяя глагол: <i>Máš čas? — Mám.</i> / <i>Nemám.</i> <i>Rozumíte? — Rozumím.</i></div>
${tb(['Вопрос', 'Перевод'], [['Kdo?', '!Кто?'], ['Co?', '!Что?'], ['Kde?', '!Где?'], ['Kam?', '!Куда?'], ['Kdy?', '!Когда?'], ['Proč?', '!Почему?'], ['Jak?', '!Как?'], ['Kolik?', '!Сколько?']])}`,
ex: [
  { t: 'w', q: 'Promiňte, ___. (не понимаю)', a: 'nerozumím', ru: 'Извините, я не понимаю.' },
  { q: 'Как правильно написать «не знаю»?', a: 'nevím', o: ['ne vím', 'nevim', 'ne-vím'] },
  { q: 'Nikdo ___ neví.', a: 'nic', o: ['něco', 'všechno', 'co'], ru: 'Никто ничего не знает.', e: 'Как и в русском — двойное отрицание.' },
  { q: 'Máš čas? — Ne, ___.', a: 'nemám', o: ['ne mám', 'nemáš', 'mám'], ru: 'У тебя есть время? — Нет.' },
  { q: 'Je to drahé? — Ne, ___ to drahé.', a: 'není', o: ['nejsi', 'nemá', 'ne je'], ru: 'Это дорого? — Нет, не дорого.' },
  { t: 'o', ru: 'Я никогда не пью кофе.', a: 'Nikdy nepiju kávu.' },
  { t: 'o', ru: 'Это далеко?', a: 'Je to daleko?' },
  { t: 'w', q: 'Переведите: Я не знаю.', a: 'Nevím|Já nevím' },
  { t: 'o', ru: 'Где ты живёшь?', a: 'Kde bydlíš?' },
]},

{ id: 'rod', level: 'A1', title: 'Род существительных', short: 'ten, ta, to',
theory: `
<p>Как и в русском, три рода. Определяется в основном <b>по окончанию</b>. Указательные слова: <i>ten</i> (м.р.), <i>ta</i> (ж.р.), <i>to</i> (ср.р.).</p>
${tb(['Род', 'Окончание', 'Примеры'], [['ten', '!согласная', 'stůl, dům, čaj, muž'], ['ta', '!-a, часто -e/-ě', 'káva, žena, ulice, židle'], ['to', '!-o, -í, иногда -e', 'pivo, okno, náměstí, moře']])}
<div class="warn"><b>Исключения</b>: некоторые слова ж.р. оканчиваются на согласную — <i>postel</i> (кровать), <i>kancelář</i>, <i>noc</i>, <i>tramvaj</i>, <i>věc</i>. Их запоминаем. В словаре они помечены «ж.р.».</div>
<div class="note">Мужчины всегда мужского рода, даже на -a: <i>ten táta</i>, <i>ten kolega</i>.</div>
<p>Часто род совпадает с русским, но не всегда: <i>to auto</i> (ср.р.) — «машина» (ж.р.), <i>ta židle</i> — «стул».</p>
<p>Мужской род делится на <b>одушевлённый</b> (люди, животные) и <b>неодушевлённый</b> — это важно для падежей.</p>`,
ex: [
  { q: '___ okno', a: 'to', o: ['ten', 'ta'], ru: 'окно' },
  { q: '___ káva', a: 'ta', o: ['ten', 'to'], ru: 'кофе' },
  { q: '___ stůl', a: 'ten', o: ['ta', 'to'], ru: 'стол' },
  { q: '___ náměstí', a: 'to', o: ['ten', 'ta'], ru: 'площадь', e: 'Слова на -í чаще всего среднего рода.' },
  { q: '___ postel', a: 'ta', o: ['ten', 'to'], ru: 'кровать', e: '<b>postel</b> — женский род на согласную. Такие слова надо запомнить.' },
  { q: '___ táta', a: 'ten', o: ['ta', 'to'], ru: 'папа' },
  { q: '___ ulice', a: 'ta', o: ['ten', 'to'], ru: 'улица' },
  { q: '___ město', a: 'to', o: ['ten', 'ta'], ru: 'город' },
  { q: '___ čaj', a: 'ten', o: ['ta', 'to'], ru: 'чай' },
  { q: '___ tramvaj', a: 'ta', o: ['ten', 'to'], ru: 'трамвай', e: 'В чешском <b>tramvaj</b> — женского рода!' },
]},

{ id: 'pridavna', level: 'A1', title: 'Прилагательные', short: 'nový / nová / nové',
theory: `
<p>Прилагательное согласуется с существительным по роду. Есть два типа:</p>
<h3>Твёрдые: -ý / -á / -é</h3>
${tb(['М.р.', 'Ж.р.', 'Ср.р.'], [['nový dům', 'nová kniha', 'nové auto'], ['dobrý čaj', 'dobrá káva', 'dobré pivo'], ['velký problém', 'velká ulice', 'velké město']])}
<h3>Мягкие: -í (для всех родов одинаково)</h3>
${tb(['М.р.', 'Ж.р.', 'Ср.р.'], [['moderní dům', 'moderní kuchyně', 'moderní auto'], ['hlavní problém', 'hlavní ulice', 'hlavní město']])}
<div class="note">Мягкие прилагательные — лёгкие: <i>-í</i> всегда. К ним относятся <i>první, třetí, cizí, moderní, hlavní, zahraniční</i> и др.</div>
<p>Можно и после глагола: <i>Polévka je studená</i> — Суп холодный. <i>Čeština je těžká</i> — Чешский трудный (čeština — ж.р.).</p>`,
ex: [
  { q: 'To je ___ auto.', a: 'nové', o: ['nový', 'nová'], ru: 'Это новая машина.', e: '<b>auto</b> — средний род → -é.' },
  { q: 'Praha je ___ město.', a: 'krásné', o: ['krásný', 'krásná'], ru: 'Прага — красивый город.' },
  { q: 'To je ___ problém.', a: 'velký', o: ['velká', 'velké'], ru: 'Это большая проблема.' },
  { q: 'Čeština je ___.', a: 'těžká', o: ['těžký', 'těžké'], ru: 'Чешский трудный.' },
  { q: 'Ten dům je ___.', a: 'moderní', o: ['moderný', 'moderná'], ru: 'Этот дом современный.', e: 'Мягкие прилагательные на -í не меняются по родам.' },
  { q: 'Polévka je ___.', a: 'studená', o: ['studený', 'studené'], ru: 'Суп холодный.' },
  { q: 'Pivo je ___.', a: 'dobré', o: ['dobrý', 'dobrá'], ru: 'Пиво хорошее.' },
  { t: 'w', q: 'To je ___ nápad. (хороший)', a: 'dobrý', ru: 'Это хорошая идея.', e: '<b>nápad</b> — мужской род.' },
  { t: 'w', q: 'Moje sestra je ___. (молодая)', a: 'mladá', ru: 'Моя сестра молодая.' },
  { t: 'o', ru: 'Это очень красивая улица.', a: 'To je moc hezká ulice.' },
]},

{ id: 'slovesa', level: 'A1', title: 'Спряжение глаголов', short: 'Три типа: -ám, -ím, -uju',
theory: `
<p>Почти все глаголы спрягаются по <b>трём образцам</b>. Определяете тип по инфинитиву — и знаете все формы.</p>
${tb(['', '1) -at → -ám', '2) -it/-et → -ím', '3) -ovat → -uju'], [['já', 'dělám', 'mluvím', 'pracuju'], ['ty', 'děláš', 'mluvíš', 'pracuješ'], ['on/ona', 'dělá', 'mluví', 'pracuje'], ['my', 'děláme', 'mluvíme', 'pracujeme'], ['vy', 'děláte', 'mluvíte', 'pracujete'], ['oni', 'dělají', 'mluví', 'pracujou']])}
<div class="note">Окончания запомнить легко: <b>ты</b> — всегда <b>-š</b>, <b>мы</b> — <b>-me</b>, <b>вы</b> — <b>-te</b>. Как в русском «-шь», «-м», «-те».</div>
<p>Тип 1: <i>dělat, čekat, hledat, znát, mít (mám)</i>. Тип 2: <i>mluvit, bydlet, vařit, platit, rozumět, vidět</i>. Тип 3: <i>pracovat, potřebovat, studovat, cestovat</i>.</p>
<p><i>pracuju</i> и <i>pracuji</i>, <i>pracujou</i> и <i>pracují</i> — оба варианта правильные; с <b>-i</b> звучит более книжно.</p>
<h3>Неправильные — учим наизусть</h3>
${tb(['', 'chtít', 'jít', 'jíst', 'psát'], [['já', 'chci', 'jdu', 'jím', 'píšu'], ['ty', 'chceš', 'jdeš', 'jíš', 'píšeš'], ['on', 'chce', 'jde', 'jí', 'píše'], ['my', 'chceme', 'jdeme', 'jíme', 'píšeme'], ['vy', 'chcete', 'jdete', 'jíte', 'píšete'], ['oni', 'chtějí', 'jdou', 'jedí', 'píšou']])}`,
ex: [
  { q: 'Co ___? (ty, dělat)', a: 'děláš', o: ['dělám', 'dělá', 'děláte'], ru: 'Что ты делаешь?' },
  { q: 'Já ___ v Praze. (bydlet)', a: 'bydlím', o: ['bydlíš', 'bydlí', 'bydlám'], ru: 'Я живу в Праге.' },
  { q: 'Kde ___? (vy, pracovat)', a: 'pracujete', o: ['pracuješ', 'pracujeme', 'pracovate'], ru: 'Где вы работаете?' },
  { q: 'My ___ česky. (mluvit)', a: 'mluvíme', o: ['mluvíte', 'mluví', 'mluvame'], ru: 'Мы говорим по-чешски.' },
  { q: 'Oni ___ večeři. (vařit)', a: 'vaří', o: ['vařím', 'vaříte', 'vařou'], ru: 'Они готовят ужин.' },
  { t: 'w', q: 'Já ___ na autobus. (čekat)', a: 'čekám', ru: 'Я жду автобус.' },
  { t: 'w', q: 'Ty ___ rusky? (mluvit)', a: 'mluvíš', ru: 'Ты говоришь по-русски?' },
  { t: 'w', q: 'Petr ___ v bance. (pracovat)', a: 'pracuje', ru: 'Петр работает в банке.' },
  { t: 'w', q: 'Vy ___ kávu? (chtít)', a: 'chcete', ru: 'Вы хотите кофе?' },
  { t: 'o', ru: 'Мы живём в Брно.', a: 'Bydlíme v Brně.' },
]},

{ id: 'mit', level: 'A1', title: 'Глагол mít и «любить»', short: 'mám, mít rád, je mi … let',
theory: `
<p><i>mít</i> (иметь) — по-чешски говорят «я имею», а не «у меня есть»: <i>Mám bratra</i> — У меня есть брат.</p>
${tb(['', 'mít', 'nemít'], [['já', 'mám', 'nemám'], ['ty', 'máš', 'nemáš'], ['on/ona', 'má', 'nemá'], ['my', 'máme', 'nemáme'], ['vy', 'máte', 'nemáte'], ['oni', 'mají', 'nemají']])}
<p>Устойчивые выражения: <i>mám hlad</i> (голоден), <i>mám žízeň</i> (хочу пить), <i>mám čas</i> (есть время), <i>mám pravdu</i> (я прав), <i>mám rád</i> (люблю).</p>
<h3>Любить: mít rád</h3>
<p><i>rád</i> меняется по роду говорящего: мужчина — <i>mám rád</i>, женщина — <i>mám ráda</i>, мы/они — <i>máme rádi</i>.</p>
<p><b>rád + глагол</b> = люблю делать: <i>Rád čtu</i> (люблю читать), <i>Ráda vařím</i> (люблю готовить, говорит женщина).</p>
<div class="warn">Возраст — не через <i>mít</i>! <i>Kolik je ti let? — Je mi třicet let.</i> (Мне 30 лет.)</div>`,
ex: [
  { q: '___ hlad? (ты)', a: 'Máš', o: ['Mám', 'Má', 'Máte'], ru: 'Ты голоден?' },
  { q: 'Oni ___ dvě děti.', a: 'mají', o: ['máme', 'má', 'mát'], ru: 'У них двое детей.' },
  { q: 'Marie ___ ráda čokoládu.', a: 'má', o: ['mám', 'máš', 'mají'], ru: 'Мария любит шоколад.' },
  { q: 'Já (женщина) mám ___ kávu.', a: 'ráda', o: ['rád', 'rádi'], ru: 'Я люблю кофе.' },
  { q: 'My máme ___ hory.', a: 'rádi', o: ['rád', 'ráda'], ru: 'Мы любим горы.' },
  { q: 'Kolik je ti let? — ___ mi dvacet let.', a: 'Je', o: ['Mám', 'Jsem', 'Má'], ru: 'Сколько тебе лет? — Мне двадцать.', e: 'Возраст: <b>Je mi 20 let</b>.' },
  { t: 'o', ru: 'Я люблю читать.', a: 'Rád čtu.', e: 'Мужчина — <b>rád</b>, женщина — <b>ráda</b>.' },
  { t: 'w', q: 'Переведите: У меня нет времени.', a: 'Nemám čas|Já nemám čas' },
  { t: 'w', q: '___ pravdu. (ты прав)', a: 'Máš', ru: 'Ты прав.' },
]},

{ id: 'cisla', level: 'A1', title: 'Числа и «две кроны / пять крон»', short: '1, 2–4, 5+',
theory: `
<p>Отлично для русских: правило <b>как в русском</b>!</p>
${tb(['Число', 'Форма', 'Пример'], [['1', '!им. п. ед. ч.', 'jedna koruna, jeden rohlík, jedno pivo'], ['2–4', '!им. п. мн. ч.', 'dvě koruny, tři rohlíky, čtyři piva'], ['5 и больше', '!род. п. мн. ч.', 'pět korun, deset rohlíků, šest piv']])}
<p><i>jeden</i> (м.р.) / <i>jedna</i> (ж.р.) / <i>jedno</i> (ср.р.). <i>dva</i> (м.р.) / <i>dvě</i> (ж.р. и ср.р.): <i>dva rohlíky</i>, <i>dvě kávy</i>, <i>dvě piva</i>.</p>
<p>Десятки: <i>dvacet, třicet, čtyřicet, padesát, šedesát, sedmdesát, osmdesát, devadesát</i>. 21 = <i>dvacet jedna</i> (или <i>jednadvacet</i>, как в немецком).</p>
<p>Сотни: <i>sto, dvě stě, tři sta, čtyři sta, pět set</i>. Тысяча: <i>tisíc</i>, <i>dva tisíce</i>, <i>pět tisíc</i>.</p>
<div class="note">Цена <b>129 Kč</b> = <i>sto dvacet devět korun</i>. Kč — это «koruna česká».</div>`,
ex: [
  { q: 'Dvě ___, prosím.', a: 'kávy', o: ['káva', 'káv'], ru: 'Два кофе, пожалуйста.' },
  { q: 'Stojí to pět ___.', a: 'korun', o: ['koruny', 'koruna'], ru: 'Это стоит пять крон.' },
  { q: 'Tři ___, prosím.', a: 'piva', o: ['pivo', 'piv'], ru: 'Три пива, пожалуйста.' },
  { q: '___ koruny', a: 'dvě', o: ['dva', 'dvou'], ru: 'две кроны', e: 'koruna — ж.р., поэтому <b>dvě</b>.' },
  { q: '___ rohlíky', a: 'dva', o: ['dvě', 'dvou'], ru: 'два рогалика' },
  { q: 'Deset ___, prosím.', a: 'rohlíků', o: ['rohlíky', 'rohlík'], ru: 'Десять рогаликов, пожалуйста.' },
  { t: 'w', q: 'Напишите словами: 15', a: 'patnáct' },
  { t: 'w', q: 'Напишите словами: 47', a: 'čtyřicet sedm|sedmačtyřicet' },
  { t: 'w', q: 'Напишите словами: 200', a: 'dvě stě' },
]},

{ id: 'akuzativ', level: 'A1', title: 'Винительный падеж', short: 'Кого? Что? — kávu, bratra',
theory: `
<p>Отвечает на вопрос <b>кого? что?</b> После глаголов <i>mít, chtít, vidět, potřebovat, kupovat, pít, jíst, hledat, znát, čekat na</i>.</p>
${tb(['Род', 'Им. п.', 'Вин. п.'], [['!ж.р. -a → -u', 'káva', 'Chci kávu.'], ['!ж.р. -e → -i', 'ulice', 'Hledám ulici.'], ['!м.р. одуш. + -a', 'bratr', 'Mám bratra.'], ['!м.р. неодуш. — без изменений', 'čaj', 'Piju čaj.'], ['!ср.р. — без изменений', 'pivo', 'Dám si pivo.'], ['!ж.р. на согласную — без изм.', 'tramvaj', 'Vidím tramvaj.']])}
<div class="note">Почти как в русском: «вижу брат<b>а</b>», «пью вод<b>у</b>». Главное отличие: <i>-e → -i</i> (ulice → ulici).</div>
<p>Прилагательные: ж.р. <b>-ou</b> (<i>dobrou kávu</i>), м.р. одуш. <b>-ého</b> (<i>dobrého kamaráda</i>), остальные — как в им. п.</p>
<p>Местоимения: <i>mě</i> (меня), <i>tě</i> (тебя), <i>ho</i> (его), <i>ji</i> (её), <i>nás, vás, je</i> (их).</p>
<p>Предлоги с вин. п.: <i>na</i> (куда — <i>jdu na poštu</i>), <i>pro</i> (для), <i>za</i> (через — <i>za hodinu</i>).</p>`,
ex: [
  { q: 'Chci ___, prosím.', a: 'kávu', o: ['káva', 'kávy', 'kávou'], ru: 'Я хочу кофе, пожалуйста.' },
  { q: 'Mám ___. (bratr)', a: 'bratra', o: ['bratr', 'bratru', 'bratrem'], ru: 'У меня есть брат.' },
  { q: 'Piju ___. (voda)', a: 'vodu', o: ['voda', 'vody', 'vodou'], ru: 'Я пью воду.' },
  { q: 'Piju ___. (čaj)', a: 'čaj', o: ['čaje', 'čaji', 'čajem'], ru: 'Я пью чай.', e: 'Неодушевлённый м.р. в вин. п. не меняется.' },
  { q: 'Hledám ___ Národní. (ulice)', a: 'ulici', o: ['ulice', 'ulicu', 'ulicí'], ru: 'Я ищу улицу Народни.' },
  { q: 'Znáš ___? (Petr)', a: 'Petra', o: ['Petr', 'Petru', 'Petrem'], ru: 'Ты знаешь Петра?' },
  { q: 'Mám ___ kamarádku.', a: 'dobrou', o: ['dobrá', 'dobré', 'dobrý'], ru: 'У меня хорошая подруга.' },
  { t: 'w', q: 'Potřebuju ___. (taška)', a: 'tašku', ru: 'Мне нужен пакет.' },
  { t: 'w', q: 'Vidíš ___? (tramvaj)', a: 'tramvaj', ru: 'Видишь трамвай?', e: 'Женский род на согласную не меняется.' },
  { t: 'o', ru: 'Я жду маму.', a: 'Čekám na mámu.', e: '<b>čekat na</b> + вин. п.' },
]},

{ id: 'modalni', level: 'A1', title: 'Модальные глаголы', short: 'chtít, moct, muset, smět',
theory: `
${tb(['', 'хотеть', 'мочь', 'быть должным', 'сметь (можно)'], [['já', 'chci', 'můžu', 'musím', 'smím'], ['ty', 'chceš', 'můžeš', 'musíš', 'smíš'], ['on', 'chce', 'může', 'musí', 'smí'], ['my', 'chceme', 'můžeme', 'musíme', 'smíme'], ['vy', 'chcete', 'můžete', 'musíte', 'smíte'], ['oni', 'chtějí', 'můžou', 'musí', 'smí']])}
<p>После них — инфинитив: <i>Musím jít.</i> <i>Můžu platit kartou?</i> <i>Chci spát.</i></p>
<div class="warn"><i>nemusím</i> = мне <b>не нужно</b> (не обязан), а «нельзя» = <i>nesmím</i>. <i>Nemusíš to dělat</i> — тебе не нужно это делать. <i>Tady se nesmí kouřit</i> — здесь нельзя курить.</div>
<p><i>můžu</i> = <i>mohu</i> (книжно), <i>můžou</i> = <i>mohou</i>.</p>
<div class="note">Вежливая просьба: <i>Chtěl bych…</i> (муж.) / <i>Chtěla bych…</i> (жен.) — Я бы хотел(а)… Это безопаснее, чем <i>Chci</i>.</div>`,
ex: [
  { q: '___ platit kartou? (я)', a: 'Můžu', o: ['Musím', 'Chci', 'Smíš'], ru: 'Можно оплатить картой?' },
  { q: 'Zítra ___ pracovat.', a: 'musím', o: ['můžu', 'chci', 'smím'], ru: 'Завтра мне надо работать.' },
  { q: 'Co ___ dělat? (вы хотите)', a: 'chcete', o: ['chceš', 'chtějí', 'chceme'], ru: 'Что вы хотите делать?' },
  { q: 'Tady se ___ kouřit.', a: 'nesmí', o: ['nemusí', 'nemůže', 'nechce'], ru: 'Здесь нельзя курить.' },
  { q: '«Nemusíš to dělat» значит…', a: 'Тебе не нужно это делать', o: ['Тебе нельзя это делать', 'Ты не можешь это делать', 'Ты не хочешь это делать'], e: '<b>nemusím</b> = не обязан; «нельзя» = <b>nesmím</b>.' },
  { q: '___ mi pomoct? (вы)', a: 'Můžete', o: ['Můžeš', 'Musíte', 'Chcete'], ru: 'Можете мне помочь?' },
  { t: 'w', q: 'Oni ___ jít domů. (muset)', a: 'musí', ru: 'Им надо идти домой.' },
  { t: 'w', q: 'Já ___ spát. (chtít)', a: 'chci', ru: 'Я хочу спать.' },
  { t: 'o', ru: 'Я бы хотел билет.', a: 'Chtěl bych jízdenku.' },
]},

{ id: 'privlast', level: 'A1', title: 'Притяжательные местоимения', short: 'můj, tvůj, jeho, její…',
theory: `
${tb(['', 'М.р.', 'Ж.р.', 'Ср.р.'], [['!мой', 'můj', 'moje / má', 'moje / mé'], ['!твой', 'tvůj', 'tvoje / tvá', 'tvoje / tvé'], ['!его', 'jeho', 'jeho', 'jeho'], ['!её', 'její', 'její', 'její'], ['!наш', 'náš', 'naše', 'naše'], ['!ваш', 'váš', 'vaše', 'vaše'], ['!их', 'jejich', 'jejich', 'jejich']])}
<p><i>jeho, její, jejich</i> — не меняются. <i>moje</i> и <i>má</i> — одно и то же, <i>moje</i> употребляется чаще.</p>
<div class="note"><i>svůj</i> = «свой» — когда владелец и есть подлежащее: <i>Mám svůj klíč</i> — У меня свой ключ.</div>`,
ex: [
  { q: 'To je ___ bratr. (мой)', a: 'můj', o: ['moje', 'mé', 'můja'], ru: 'Это мой брат.' },
  { q: 'To je ___ sestra. (моя)', a: 'moje', o: ['můj', 'mý', 'mojí'], ru: 'Это моя сестра.' },
  { q: 'Kde je ___ auto? (твоя)', a: 'tvoje', o: ['tvůj', 'tvoji', 'tvou'], ru: 'Где твоя машина?' },
  { q: 'To je ___ dům. (наш)', a: 'náš', o: ['naše', 'naši', 'našo'], ru: 'Это наш дом.' },
  { q: 'To je ___ kniha. (её)', a: 'její', o: ['jeho', 'jejich', 'jí'], ru: 'Это её книга.' },
  { q: 'Jak se jmenuje ___ syn? (ваш)', a: 'váš', o: ['vaše', 'vaš', 'vás'], ru: 'Как зовут вашего сына?' },
  { q: 'To je ___ byt. (их)', a: 'jejich', o: ['jeho', 'její', 'jich'], ru: 'Это их квартира.' },
  { t: 'w', q: '___ máma je doktorka. (моя)', a: 'moje|má', ru: 'Моя мама — врач.' },
  { t: 'o', ru: 'Это наш новый сосед.', a: 'To je náš nový soused.' },
]},

{ id: 'cas', level: 'A1', title: 'Время, дни, часы', short: 'v pondělí, ve tři, půl třetí',
theory: `
<h3>Дни недели — «в» + вин. п.</h3>
<p><i>v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli</i>. Перед сложными сочетаниями согласных <i>v</i> превращается в <i>ve</i>.</p>
<h3>Который час?</h3>
${tb(['Kolik je hodin?', 'Перевод'], [['Je jedna.', '!Час.'], ['Jsou dvě / tři / čtyři.', '!Два / три / четыре.'], ['Je pět. Je deset.', '!Пять. Десять.'], ['Je půl třetí.', '!Половина третьего (2:30).'], ['Je čtvrt na tři.', '!Четверть третьего (2:15).'], ['Jsou tři čtvrtě na tři.', '!Без четверти три (2:45).']])}
<div class="note">Как и в русском: <i>půl třetí</i> = «половина третьего» = 2:30. А <i>čtvrt na tři</i> = «четверть на три» = 2:15.</div>
<h3>Во сколько? — V kolik?</h3>
<p><i>v jednu, ve dvě, ve tři, ve čtyři, v pět, v šest…</i> <i>V osm ráno</i> — в восемь утра. <i>V poledne</i> — в полдень.</p>
<p>Месяцы — <i>v</i> + предл. п.: <i>v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci</i>.</p>
<div class="warn"><i>listopad</i> = ноябрь (а не октябрь!), <i>září</i> = сентябрь, <i>říjen</i> = октябрь.</div>`,
ex: [
  { q: 'Přijdu ___ pondělí.', a: 'v', o: ['ve', 'na', 'o'], ru: 'Я приду в понедельник.' },
  { q: 'Kino je ___ středu.', a: 've', o: ['v', 'na', 'o'], ru: 'Кино в среду.' },
  { q: 'Kolik je hodin? — ___ tři.', a: 'Jsou', o: ['Je', 'Jsem', 'Jsi'], e: '2–4 часа → <b>jsou</b>, 1 и 5+ → <b>je</b>.' },
  { q: 'Kolik je hodin? — ___ pět.', a: 'Je', o: ['Jsou', 'Jsem', 'Jste'] },
  { q: 'Sejdeme se ___ tři.', a: 've', o: ['v', 'na', 'o'], ru: 'Встретимся в три.' },
  { q: '«Půl třetí» — это…', a: '2:30', o: ['3:30', '3:00', '2:15'] },
  { q: '«Čtvrt na pět» — это…', a: '4:15', o: ['5:15', '4:45', '5:45'] },
  { q: '«Listopad» — это…', a: 'ноябрь', o: ['октябрь', 'сентябрь', 'декабрь'] },
  { t: 'w', q: 'Переведите: в субботу', a: 'v sobotu' },
  { t: 'o', ru: 'В воскресенье я не работаю.', a: 'V neděli nepracuju.' },
]},

{ id: 'lokal', level: 'A1', title: 'Предложный падеж: где?', short: 'v Praze, v obchodě, na poště',
theory: `
<p>Отвечает на <b>где?</b> (с <i>v/ve</i> или <i>na</i>) и <b>о чём?</b> (с <i>o</i>).</p>
${tb(['Им. п.', 'Где?', 'Правило'], [['Praha', 'v Praze', '!h → z'], ['banka', 'v bance', '!k → c'], ['pošta', 'na poště', '!-a → -ě'], ['škola', 've škole', '!-a → -e'], ['ulice', 'na ulici', '!-e → -i'], ['obchod', 'v obchodě', '!м.р. → -ě/-e'], ['park', 'v parku', '!м.р. на k/h/g → -u'], ['město', 've městě', '!ср.р. -o → -ě/-e'], ['metro', 'v metru', '!ср.р. → -u'], ['náměstí', 'na náměstí', '!-í не меняется']])}
<div class="note">Чередования как в русском «рука — в руке»: <b>h→z</b> (Praha → v Praze), <b>k→c</b> (banka → v bance), <b>r→ř</b> (sestra → o sestře), <b>ch→š</b>.</div>
<h3>v или na?</h3>
<p><b>na</b>: <i>na poště, na úřadě, na nádraží, na náměstí, na ulici, na zastávce, na koncertě, na univerzitě</i>. Почти всё остальное — <b>v</b>: <i>v obchodě, v bance, v práci, v Praze, v Česku</i>.</p>
<div class="warn">«На работе» = <i>v práci</i>!</div>`,
ex: [
  { q: 'Bydlím v ___. (Praha)', a: 'Praze', o: ['Praha', 'Prahe', 'Prahu'], ru: 'Я живу в Праге.', e: 'h → z: Praha → v Praze.' },
  { q: 'Jsem v ___. (obchod)', a: 'obchodě', o: ['obchod', 'obchody', 'obchodem'], ru: 'Я в магазине.' },
  { q: 'Čekám na ___. (zastávka)', a: 'zastávce', o: ['zastávka', 'zastávku', 'zastávky'], ru: 'Я жду на остановке.', e: 'k → c.' },
  { q: 'Pracuju v ___. (banka)', a: 'bance', o: ['banka', 'banku', 'bankě'], ru: 'Я работаю в банке.' },
  { q: 'Jsme ve ___. (škola)', a: 'škole', o: ['školě', 'školu', 'škola'], ru: 'Мы в школе.' },
  { q: 'Sejdeme se na ___. (náměstí)', a: 'náměstí', o: ['náměstě', 'náměstu', 'náměstím'], ru: 'Встретимся на площади.' },
  { q: 'Bydlíme v ___. (Brno)', a: 'Brně', o: ['Brno', 'Brnu', 'Brne'], ru: 'Мы живём в Брно.' },
  { q: 'Jsem na ___. (pošta)', a: 'poště', o: ['poštu', 'pošta', 'pošti'], ru: 'Я на почте.' },
  { t: 'w', q: 'Je to v ___. (kuchyně)', a: 'kuchyni', ru: 'Это на кухне.', e: '-e → -i.' },
  { t: 'w', q: 'Jsem v ___. (práce)', a: 'práci', ru: 'Я на работе.', e: '«На работе» = <b>v práci</b>.' },
  { t: 'o', ru: 'Я живу в маленьком городе.', a: 'Bydlím v malém městě.' },
]},

{ id: 'pohyb', level: 'A1', title: 'Куда? jít и jet', short: 'jdu / jedu, do / na / k',
theory: `
<h3>Пешком или на транспорте?</h3>
<p>В чешском <b>строго различают</b>: <i>jít</i> — идти пешком, <i>jet</i> — ехать на чём-то. «Я иду в Брно» на поезде — ошибка, надо <i>jedu</i>.</p>
${tb(['', 'jít (пешком)', 'jet (ехать)'], [['já', 'jdu', 'jedu'], ['ty', 'jdeš', 'jedeš'], ['on', 'jde', 'jede'], ['my', 'jdeme', 'jedeme'], ['vy', 'jdete', 'jedete'], ['oni', 'jdou', 'jedou']])}
<p>Регулярно, часто: <i>chodit</i> (ходить) и <i>jezdit</i> (ездить): <i>Každý den jezdím metrem</i>.</p>
<h3>Где — куда — откуда</h3>
${tb(['Где?', 'Куда?', 'Откуда?'], [['v obchodě', 'do obchodu', 'z obchodu'], ['v Praze', 'do Prahy', 'z Prahy'], ['na poště', 'na poštu', 'z pošty'], ['u lékaře', 'k lékaři', 'od lékaře'], ['doma', 'domů', 'z domova']])}
<div class="note"><b>do</b> + род. п. — внутрь (do práce, do školy, do města). <b>na</b> + вин. п. — туда, где говорят «na» (na poštu, na úřad, na nádraží, na pivo). <b>k</b> + дат. п. — к человеку (k lékaři, k mámě).</div>`,
ex: [
  { q: 'Zítra ___ do Brna vlakem.', a: 'jedu', o: ['jdu', 'chodím', 'jdou'], ru: 'Завтра я еду в Брно на поезде.' },
  { q: 'Teď ___ do obchodu. (пешком)', a: 'jdu', o: ['jedu', 'jezdím', 'jede'], ru: 'Сейчас я иду в магазин.' },
  { q: 'Každý den ___ do práce autobusem.', a: 'jezdím', o: ['jedu', 'chodím', 'jdu'], ru: 'Каждый день я езжу на работу на автобусе.', e: 'Регулярно на транспорте — <b>jezdit</b>.' },
  { q: 'Jdu ___ poštu.', a: 'na', o: ['do', 'k', 'v'], ru: 'Я иду на почту.' },
  { q: 'Jedeme ___ Prahy.', a: 'do', o: ['na', 'k', 'v'], ru: 'Мы едем в Прагу.' },
  { q: 'Musím jít ___ lékaři.', a: 'k', o: ['do', 'na', 'u'], ru: 'Мне надо сходить к врачу.' },
  { q: 'Jsem ___ Ruska.', a: 'z', o: ['do', 'od', 'na'], ru: 'Я из России.' },
  { t: 'w', q: 'Jdu ___. (домой)', a: 'domů', ru: 'Я иду домой.' },
  { t: 'o', ru: 'Я иду в магазин.', a: 'Jdu do obchodu.' },
  { t: 'o', ru: 'Мы едем на вокзал.', a: 'Jedeme na nádraží.' },
]},

{ id: 'minuly', level: 'A1', title: 'Прошедшее время', short: 'byl jsem, dělala jsi',
theory: `
<p>Формула: <b>-l форма + jsem/jsi</b> (только для «я», «ты», «мы», «вы»). Для «он/она/они» — просто <b>-l</b> форма, как в русском.</p>
${tb(['', 'Мужчина', 'Женщина'], [['já', 'dělal jsem', 'dělala jsem'], ['ty', 'dělal jsi', 'dělala jsi'], ['on / ona', 'dělal', 'dělala'], ['my', 'dělali jsme', 'dělaly jsme'], ['vy', 'dělali jste', 'dělaly jste'], ['oni', 'dělali', 'dělaly']])}
<p>Образование простое: <i>dělat → dělal</i>, <i>mluvit → mluvil</i>, <i>pracovat → pracoval</i>.</p>
<h3>Неправильные</h3>
${tb(['Инфинитив', 'Прош.'], [['být', 'byl'], ['mít', 'měl'], ['jít', 'šel, šla'], ['jíst', 'jedl'], ['chtít', 'chtěl'], ['moct', 'mohl'], ['říct', 'řekl'], ['číst', 'četl'], ['vzít', 'vzal']])}
<div class="warn"><i>jsem/jsi</i> всегда на <b>втором месте</b> в предложении: <i>Včera jsem byl doma</i>, но <i>Byl jsem doma</i>. Нельзя: «Včera byl jsem».</div>
<p>Вежливо к одному человеку: <i>Byl jste v Praze?</i> (Вы были в Праге?)</p>`,
ex: [
  { q: 'Včera jsem ___ v kině. (быть, я — мужчина)', a: 'byl', o: ['být', 'byla', 'byli'], ru: 'Вчера я был в кино.' },
  { q: 'Marie ___ v práci.', a: 'byla', o: ['byl', 'bylo', 'byli'], ru: 'Мария была на работе.' },
  { q: 'Co jsi ___ včera? (dělat)', a: 'dělal', o: ['dělat', 'dělám', 'dělá'], ru: 'Что ты делал вчера?' },
  { q: 'My jsme ___ v Brně.', a: 'byli', o: ['byl', 'byla', 'bylo'], ru: 'Мы были в Брно.' },
  { q: 'Petr ___ do práce. (jít)', a: 'šel', o: ['jdel', 'jil', 'jdu'], ru: 'Петр пошёл на работу.' },
  { q: 'Včera jsem ___ hodně práce. (mít)', a: 'měl', o: ['mál', 'mít', 'mělo'], ru: 'Вчера у меня было много работы.' },
  { q: 'Какой порядок правильный?', a: 'Včera jsem byl doma.', o: ['Včera byl jsem doma.', 'Jsem včera byl doma.', 'Včera byl doma jsem.'] },
  { t: 'w', q: 'Já (женщина) jsem ___ doma. (být)', a: 'byla', ru: 'Я была дома.' },
  { t: 'w', q: 'Oni ___ česky. (mluvit)', a: 'mluvili', ru: 'Они говорили по-чешски.' },
  { t: 'o', ru: 'Я забыл ключи.', a: 'Zapomněl jsem klíče.' },
  { t: 'o', ru: 'Где ты был?', a: 'Kde jsi byl?' },
]},

/* ============================ A2 ============================ */
{ id: 'genitiv', level: 'A2', title: 'Родительный падеж', short: 'do, z, bez, u + kávy, města',
theory: `
<p>Вопрос: <b>кого? чего?</b> Очень частый, потому что после многих предлогов:</p>
<p><i>do</i> (в, до), <i>z</i> (из), <i>od</i> (от), <i>u</i> (у, около), <i>bez</i> (без), <i>vedle</i> (рядом), <i>kolem</i> (вокруг), <i>podle</i> (по), <i>kromě</i> (кроме), <i>během</i> (во время).</p>
<p>И после количества: <i>hodně, málo, kolik, láhev, kilo</i> + род. п.</p>
${tb(['Тип', 'Им. п.', 'Род. п.'], [['!ж.р. -a → -y', 'káva', 'bez kávy'], ['!ж.р. -e → -e', 'ulice', 'z ulice'], ['!м.р. одуш. → -a', 'bratr', 'u bratra'], ['!м.р. неодуш. → -u', 'obchod', 'do obchodu'], ['!м.р. мягкий → -e', 'čaj', 'bez čaje'], ['!ср.р. -o → -a', 'město', 'do města'], ['!ср.р. -í → -í', 'náměstí', 'z náměstí']])}
<p>Прилагательные: м.р./ср.р. <b>-ého</b> (<i>z velkého města</i>), ж.р. <b>-é</b> (<i>do nové školy</i>).</p>
<p>Местоимения: <i>mě, tě, ho / něj, jí / ní, nás, vás, jich / nich</i>. После предлога — вариант на н-: <i>u něj, bez ní</i> (как в русском «у него»).</p>`,
ex: [
  { q: 'Jdu do ___. (práce)', a: 'práce', o: ['práci', 'prácu', 'prácí'], ru: 'Я иду на работу.' },
  { q: 'Jsem z ___. (Ukrajina)', a: 'Ukrajiny', o: ['Ukrajina', 'Ukrajině', 'Ukrajinu'], ru: 'Я из Украины.' },
  { q: 'Kávu bez ___, prosím. (cukr)', a: 'cukru', o: ['cukr', 'cukrem', 'cukra'], ru: 'Кофе без сахара, пожалуйста.' },
  { q: 'Bydlím u ___. (kamarád)', a: 'kamaráda', o: ['kamarád', 'kamarádu', 'kamarádem'], ru: 'Я живу у друга.' },
  { q: 'Láhev ___, prosím. (voda)', a: 'vody', o: ['voda', 'vodu', 'vodě'], ru: 'Бутылку воды, пожалуйста.' },
  { q: 'Jedeme do ___. (město)', a: 'města', o: ['město', 'městu', 'městě'], ru: 'Мы едем в город.' },
  { q: 'Vedle ___ je pošta. (obchod)', a: 'obchodu', o: ['obchod', 'obchodě', 'obchodem'], ru: 'Рядом с магазином — почта.' },
  { t: 'w', q: 'Jdu do ___. (škola)', a: 'školy', ru: 'Я иду в школу.' },
  { t: 'w', q: 'Přijel jsem z ___. (Rusko)', a: 'Ruska', ru: 'Я приехал из России.' },
  { t: 'o', ru: 'Я без денег.', a: 'Jsem bez peněz.' },
]},

{ id: 'dativ', level: 'A2', title: 'Дательный падеж', short: 'Кому? — mámě, Petrovi; líbí se mi',
theory: `
<p>Вопрос: <b>кому? чему?</b> После глаголов <i>dát, říct, volat, psát, pomáhat, děkovat, věřit</i> и предлогов <i>k</i> (к), <i>díky</i> (благодаря), <i>kvůli</i> (из-за), <i>proti</i> (против).</p>
${tb(['Тип', 'Им. п.', 'Дат. п.'], [['!ж.р. -a → -ě/-e', 'máma', 'mámě'], ['!ж.р. -e → -i', 'kolegyně', 'kolegyni'], ['!м.р. одуш. → -ovi', 'Petr', 'Petrovi'], ['!м.р. неодуш. → -u', 'obchod', 'k obchodu'], ['!ср.р. → -u', 'město', 'k městu']])}
<h3>Местоимения — очень важны!</h3>
${tb(['', 'Краткая', 'Полная (после предлога, для акцента)'], [['!мне', 'mi', 'mně'], ['!тебе', 'ti', 'tobě'], ['!ему', 'mu', 'jemu / k němu'], ['!ей', 'jí', 'jí / k ní'], ['!нам', 'nám', 'nám'], ['!вам', 'vám', 'vám'], ['!им', 'jim', 'jim / k nim']])}
<div class="note">Конструкции с дательным: <i>Líbí se mi to</i> — мне это нравится. <i>Je mi zima</i> — мне холодно. <i>Je mi špatně</i> — мне плохо. <i>Je mi 30 let</i> — мне 30 лет. <i>Chybíš mi</i> — я скучаю по тебе.</div>`,
ex: [
  { q: 'Praha se ___ líbí.', a: 'mi', o: ['mě', 'já', 'můj'], ru: 'Мне нравится Прага.' },
  { q: 'Zavolám ___. (máma)', a: 'mámě', o: ['máma', 'mámu', 'mámy'], ru: 'Я позвоню маме.' },
  { q: 'Dám to ___. (Petr)', a: 'Petrovi', o: ['Petr', 'Petra', 'Petrem'], ru: 'Я дам это Петру.' },
  { q: 'Je ___ zima.', a: 'mi', o: ['mě', 'já', 'mého'], ru: 'Мне холодно.' },
  { q: 'Můžete ___ pomoct?', a: 'mi', o: ['mě', 'já', 'mnou'], ru: 'Можете мне помочь?' },
  { q: 'Jdu k ___. (lékař)', a: 'lékaři', o: ['lékař', 'lékaře', 'lékařem'], ru: 'Я иду к врачу.' },
  { q: 'Líbí se ___ to? (тебе)', a: 'ti', o: ['tě', 'ty', 'tobou'], ru: 'Тебе это нравится?' },
  { q: 'Napíšu ___. (ему)', a: 'mu', o: ['ho', 'on', 'jeho'], ru: 'Я ему напишу.' },
  { t: 'w', q: 'Děkuju ___. (вам)', a: 'vám', ru: 'Благодарю вас.' },
  { t: 'o', ru: 'Мне нравится этот город.', a: 'Líbí se mi to město.' },
]},

{ id: 'instrumental', level: 'A2', title: 'Творительный падеж', short: 's kým? čím? — autobusem, s mámou',
theory: `
<p>Вопрос: <b>кем? чем? с кем?</b> Используется с предлогом <i>s</i> (с) и предлогами места <i>před</i> (перед), <i>za</i> (за), <i>nad</i> (над), <i>pod</i> (под), <i>mezi</i> (между).</p>
${tb(['Тип', 'Им. п.', 'Твор. п.'], [['!м.р. → -em', 'autobus', 'autobusem'], ['!ср.р. → -em', 'metro', 'metrem'], ['!ж.р. -a → -ou', 'káva', 's kávou'], ['!ж.р. -e → -í', 'tramvaj', 'tramvají']])}
<div class="note"><b>Транспорт без предлога!</b> <i>Jedu autobusem, tramvají, metrem, vlakem, autem</i>. Но «на велосипеде» = <i>na kole</i>.</div>
<p>Местоимения: <i>se mnou</i> (со мной), <i>s tebou, s ním, s ní, s námi, s vámi, s nimi</i>.</p>
<p>Перед словами на с/з и сочетания согласных: <i>se</i>: <i>se sestrou, se mnou, se psem</i>.</p>`,
ex: [
  { q: 'Jedu do práce ___. (tramvaj)', a: 'tramvají', o: ['tramvaj', 'tramvaje', 'tramvajem'], ru: 'Я еду на работу на трамвае.' },
  { q: 'Jezdím ___. (metro)', a: 'metrem', o: ['metro', 'metru', 'metra'], ru: 'Я езжу на метро.' },
  { q: 'Kávu s ___, prosím. (mléko)', a: 'mlékem', o: ['mléko', 'mléka', 'mlékou'], ru: 'Кофе с молоком, пожалуйста.' },
  { q: 'Bydlím s ___. (kamarádka)', a: 'kamarádkou', o: ['kamarádka', 'kamarádku', 'kamarádky'], ru: 'Я живу с подругой.' },
  { q: 'Mluvil jsem s ___. (šéf)', a: 'šéfem', o: ['šéf', 'šéfa', 'šéfovi'], ru: 'Я говорил с начальником.' },
  { q: 'Půjdeš se ___?', a: 'mnou', o: ['mě', 'mi', 'já'], ru: 'Пойдёшь со мной?' },
  { q: 'Auto je před ___. (dům)', a: 'domem', o: ['dům', 'domu', 'domě'], ru: 'Машина перед домом.' },
  { t: 'w', q: 'Jedu ___. (autobus)', a: 'autobusem', ru: 'Я еду на автобусе.' },
  { t: 'w', q: 'Jedeme ___. (vlak)', a: 'vlakem', ru: 'Мы едем на поезде.' },
  { t: 'o', ru: 'Я иду с другом в кино.', a: 'Jdu s kamarádem do kina.' },
]},

{ id: 'budouci', level: 'A2', title: 'Будущее время', short: 'budu dělat / udělám / půjdu',
theory: `
<h3>1. Несовершенный вид: budu + инфинитив</h3>
${tb(['', 'быть (буд.)', 'Пример'], [['já', 'budu', 'budu pracovat'], ['ty', 'budeš', 'budeš spát'], ['on', 'bude', 'bude pršet'], ['my', 'budeme', 'budeme čekat'], ['vy', 'budete', 'budete doma'], ['oni', 'budou', 'budou jíst']])}
<h3>2. Совершенный вид: форма настоящего = будущее</h3>
<p><i>Zavolám ti</i> — я тебе позвоню. <i>Napíšu</i> — напишу. <i>Koupím</i> — куплю. Точно как в русском!</p>
<div class="warn">Нельзя смешивать: «budu zavolat» — ошибка (по-русски тоже не скажешь «буду позвонить»).</div>
<h3>3. Глаголы движения: по-</h3>
<p><i>jít → půjdu</i> (пойду), <i>jet → pojedu</i> (поеду), <i>letět → poletím</i> (полечу).</p>`,
ex: [
  { q: 'Zítra ___ pracovat.', a: 'budu', o: ['jsem', 'bych', 'budou'], ru: 'Завтра я буду работать.' },
  { q: 'Co ___ dělat o víkendu?', a: 'budeš', o: ['bude', 'budu', 'jsi'], ru: 'Что ты будешь делать на выходных?' },
  { q: 'Zítra ___ do Brna. (я поеду)', a: 'pojedu', o: ['budu jet', 'jedu', 'jel'], ru: 'Завтра я поеду в Брно.', e: 'Будущее от <b>jet</b> — <b>pojedu</b>.' },
  { q: 'Večer ti ___. (позвоню)', a: 'zavolám', o: ['budu zavolat', 'zavolal', 'volám'], ru: 'Вечером я тебе позвоню.', e: 'Совершенный вид + форма настоящего = будущее.' },
  { q: 'Zítra ___ hezky.', a: 'bude', o: ['je', 'budu', 'byl'], ru: 'Завтра будет хорошая погода.' },
  { q: 'Kdy ___? (вы придёте)', a: 'přijdete', o: ['budete přijít', 'přišli', 'jdete'], ru: 'Когда вы придёте?' },
  { q: 'Zítra ___ doma.', a: 'budeme', o: ['jsme', 'budete', 'budou'], ru: 'Завтра мы будем дома.' },
  { t: 'w', q: 'Zítra ___ do práce. (я пойду)', a: 'půjdu', ru: 'Завтра я пойду на работу.' },
  { t: 'o', ru: 'Завтра будет дождь.', a: 'Zítra bude pršet.' },
]},

{ id: 'vid', level: 'A2', title: 'Вид глагола', short: 'dělat / udělat — как в русском',
theory: `
<p>Главная радость для русскоговорящих: вид работает <b>так же, как в русском</b>. Несовершенный — процесс, повторение. Совершенный — результат, одно законченное действие.</p>
${tb(['Несов.', 'Сов.', 'Перевод'], [['dělat', 'udělat', '!делать / сделать'], ['psát', 'napsat', '!писать / написать'], ['platit', 'zaplatit', '!платить / заплатить'], ['volat', 'zavolat', '!звонить / позвонить'], ['kupovat', 'koupit', '!покупать / купить'], ['dávat', 'dát', '!давать / дать'], ['brát', 'vzít', '!брать / взять'], ['říkat', 'říct', '!говорить / сказать']])}
<p>Совершенный вид обычно образуется <b>приставкой</b> (u-, na-, za-, při-, vy-, po-) или <b>сменой суффикса</b> (kupovat / koupit).</p>
<div class="note"><i>Každý den volám mámě</i> — Каждый день звоню маме (несов.).<br><i>Včera jsem zavolal mámě</i> — Вчера я позвонил маме (сов.).</div>`,
ex: [
  { q: 'Každý den ___ kávu.', a: 'piju', o: ['vypiju', 'vypil', 'napiju'], ru: 'Каждый день я пью кофе.', e: 'Повторяющееся действие → несовершенный вид.' },
  { q: 'Už jsem to ___. (сделал)', a: 'udělal', o: ['dělal', 'dělám', 'udělat'], ru: 'Я уже это сделал.' },
  { q: 'Celý den jsem ___ e-maily. (писал)', a: 'psal', o: ['napsal', 'napíšu', 'psát'], ru: 'Весь день я писал письма.' },
  { q: 'Zítra ti to ___. (пошлю)', a: 'pošlu', o: ['posílám', 'poslal', 'posílat'], ru: 'Завтра я тебе это пошлю.' },
  { q: 'Často ___ mámě. (звоню)', a: 'volám', o: ['zavolám', 'zavolal', 'zavolat'], ru: 'Я часто звоню маме.' },
  { q: 'Počkej, hned to ___. (куплю)', a: 'koupím', o: ['kupuju', 'kupoval', 'koupit'], ru: 'Подожди, сейчас куплю.' },
  { t: 'w', q: 'Совершенный вид от «platit»:', a: 'zaplatit' },
  { t: 'w', q: 'Совершенный вид от «psát»:', a: 'napsat' },
  { t: 'w', q: 'Несовершенный вид от «dát»:', a: 'dávat' },
]},

{ id: 'se_si', level: 'A2', title: 'Возвратные se и si', short: 'jmenuju se, dám si',
theory: `
<p>Русское <b>-ся</b> в чешском — отдельное слово <i>se</i>. А ещё есть <i>si</i> = «себе».</p>
${tb(['С se', '', 'С si', ''], [['jmenovat se', '!называться', 'dát si', '!взять себе (еду)'], ['učit se', '!учиться', 'koupit si', '!купить себе'], ['bát se', '!бояться', 'myslet si', '!думать, считать'], ['dívat se', '!смотреть', 'sednout si', '!сесть'], ['ptát se', '!спрашивать', 'pamatovat si', '!помнить'], ['líbit se', '!нравиться', 'odpočinout si', '!отдохнуть']])}
<div class="note"><i>se/si</i> стоят на <b>втором месте</b>: <i>Jak se jmenuješ?</i> <i>Zítra se uvidíme.</i> <i>Dám si pivo.</i></div>
<p>«Неопределённо-личное» с <i>se</i>: <i>Tady se nekouří</i> — здесь не курят. <i>Jak se to řekne česky?</i> — Как это сказать по-чешски?</p>
<p>В прошедшем <i>jsi + se = ses</i>: <i>Jak ses měl?</i> — Как ты провёл время?</p>`,
ex: [
  { q: 'Jak ___ jmenuješ?', a: 'se', o: ['si', 'sebe', 'jsi'], ru: 'Как тебя зовут?' },
  { q: 'Dám ___ pivo.', a: 'si', o: ['se', 'sebe', 'sobě'], ru: 'Я возьму пиво.' },
  { q: 'Učím ___ česky.', a: 'se', o: ['si', 'sebe', 'mě'], ru: 'Я учу чешский.' },
  { q: 'Myslím ___, že máš pravdu.', a: 'si', o: ['se', 'že', 'mě'], ru: 'Я думаю, что ты прав.' },
  { q: 'Sedněte ___, prosím.', a: 'si', o: ['se', 'sebe', 'vás'], ru: 'Садитесь, пожалуйста.' },
  { q: 'Bojím ___ psů.', a: 'se', o: ['si', 'sebe', 'mě'], ru: 'Я боюсь собак.' },
  { q: 'Jak ___ to řekne česky?', a: 'se', o: ['si', 'jsi', 'je'], ru: 'Как это сказать по-чешски?' },
  { q: 'Koupím ___ nový telefon.', a: 'si', o: ['se', 'sebe', 'mi'], ru: 'Я куплю себе новый телефон.' },
  { t: 'o', ru: 'Я смотрю телевизор.', a: 'Dívám se na televizi.' },
  { t: 'o', ru: 'Как тебя зовут?', a: 'Jak se jmenuješ?' },
]},

{ id: 'imperativ', level: 'A2', title: 'Повелительное наклонение', short: 'Počkej! Mluvte pomalu!',
theory: `
<p>Образуется от формы <b>«они»</b> настоящего времени, отбрасываем окончание:</p>
${tb(['Они', 'Ты!', 'Вы!'], [['dělají', 'dělej', 'dělejte'], ['čekají', 'čekej', 'čekejte'], ['mluví', 'mluv', 'mluvte'], ['pracujou', 'pracuj', 'pracujte'], ['píšou', 'piš', 'pište'], ['zavřou', 'zavři', 'zavřete']])}
<h3>Неправильные — очень частые</h3>
${tb(['Инф.', 'Ты!', 'Вы!'], [['být', 'buď', 'buďte'], ['jít (идти сюда)', 'pojď', 'pojďte'], ['jít (уходить)', 'jdi', 'jděte'], ['dát', 'dej', 'dejte'], ['jíst', 'jez', 'jezte'], ['vzít', 'vezmi', 'vezměte'], ['posadit se', 'posaď se', 'posaďte se']])}
<div class="note">Вы будете это часто слышать: <i>Počkejte!</i> (Подождите!), <i>Pojďte dál!</i> (Проходите!), <i>Podepište tady.</i> (Подпишите здесь.), <i>Ukažte mi to.</i> (Покажите.)</div>`,
ex: [
  { q: '___ pomalu, prosím! (vy, mluvit)', a: 'Mluvte', o: ['Mluvíte', 'Mluv', 'Mluvit'], ru: 'Говорите медленно, пожалуйста!' },
  { q: '___ chvilku! (ty, počkat)', a: 'Počkej', o: ['Počkejte', 'Počkáš', 'Počkat'], ru: 'Подожди минутку!' },
  { q: '___ sem! (ty, иди сюда)', a: 'Pojď', o: ['Pojďte', 'Jdeš', 'Jít'], ru: 'Иди сюда!' },
  { q: '___ to tady. (vy, podepsat)', a: 'Podepište', o: ['Podepíšete', 'Podepiš', 'Podepsat'], ru: 'Подпишите здесь.' },
  { q: '___ dveře, prosím. (vy, zavřít)', a: 'Zavřete', o: ['Zavřít', 'Zavřeš', 'Zavři'], ru: 'Закройте дверь, пожалуйста.' },
  { q: '___ klíče! (ty, не забудь)', a: 'Nezapomeň', o: ['Nezapomínáš', 'Nezapomenout', 'Nezapomněl'], ru: 'Не забудь ключи!' },
  { q: '___ klidný! (ty, быть)', a: 'Buď', o: ['Jsi', 'Být', 'Budeš'], ru: 'Будь спокоен!' },
  { t: 'w', q: '___ mi to, prosím. (vy, dát)', a: 'Dejte', ru: 'Дайте мне это, пожалуйста.' },
  { t: 'w', q: '___ dál! (vy, проходите)', a: 'Pojďte', ru: 'Проходите!' },
]},

{ id: 'mnozne', level: 'A2', title: 'Множественное число', short: 'stoly, ženy, města, studenti',
theory: `
${tb(['Тип', 'Ед.', 'Мн.'], [['!м.р. неодуш. → -y', 'rohlík', 'rohlíky'], ['!м.р. мягкий → -e', 'klíč', 'klíče'], ['!м.р. одуш. → -i', 'student', 'studenti'], ['!м.р. одуш. → -ové', 'syn', 'synové'], ['!ж.р. -a → -y', 'žena', 'ženy'], ['!ж.р. -e → -e', 'židle', 'židle'], ['!ср.р. -o → -a', 'město', 'města'], ['!ср.р. -í → -í', 'náměstí', 'náměstí']])}
<p>У одушевлённых м.р. перед <b>-i</b> чередование: <i>kluk → kluci</i>, <i>Čech → Češi</i>, <i>bratr → bratři</i>.</p>
<h3>Особые</h3>
<p><i>dítě → děti</i>, <i>člověk → lidé</i> (разг. <i>lidi</i>), <i>oko → oči</i>, <i>ucho → uši</i>, <i>ruka → ruce</i>.</p>
<h3>Прилагательные во мн. ч.</h3>
<p>М.р. одушевлённый: <b>-í</b> (<i>noví studenti</i>). Ср.р.: <b>-á</b> (<i>nová auta</i>). Остальные: <b>-é</b> (<i>nové knihy, nové stoly</i>).</p>
<div class="note">В разговоре почти всегда <b>-ý</b> для всего: <i>nový auta, nový lidi</i>. Это нормально, но в письме — по правилам.</div>`,
ex: [
  { q: 'Dva ___, prosím. (rohlík)', a: 'rohlíky', o: ['rohlíků', 'rohlík', 'rohlíka'], ru: 'Два рогалика, пожалуйста.' },
  { q: 'Ta ___ jsou drahá. (auto)', a: 'auta', o: ['auty', 'auto', 'aute'], ru: 'Эти машины дорогие.' },
  { q: 'Kde jsou ___? (klíč)', a: 'klíče', o: ['klíčy', 'klíčů', 'klíč'], ru: 'Где ключи?' },
  { q: 'Mám dvě ___. (dítě)', a: 'děti', o: ['dítě', 'dítěta', 'dětí'], ru: 'У меня двое детей.' },
  { q: 'To jsou moje ___. (kamarádka)', a: 'kamarádky', o: ['kamarádka', 'kamarádek', 'kamarádku'], ru: 'Это мои подруги.' },
  { q: 'Ve třídě jsou noví ___. (student)', a: 'studenti', o: ['studentů', 'student', 'studentem'], ru: 'В классе новые студенты.' },
  { q: 'Kluci jsou ___. (unavený, книжно)', a: 'unavení', o: ['unavené', 'unavená', 'unaveného'], ru: 'Парни устали.', e: 'М.р. одушевлённые во мн.ч. → <b>-í</b>. В разговоре скажут «unavený».' },
  { t: 'w', q: 'jedno město → dvě ___', a: 'města' },
  { t: 'w', q: 'jedna židle → dvě ___', a: 'židle' },
  { t: 'w', q: 'jeden člověk → dva ___', a: 'lidé|lidi' },
]},

{ id: 'slovosled', level: 'A2', title: 'Порядок слов: второе место', short: 'Včera jsem si to koupil',
theory: `
<p>В чешском порядок слов свободный, <b>кроме одного железного правила</b>: короткие безударные слова (клитики) стоят на <b>втором месте</b> в предложении.</p>
<p>Клитики: <i>jsem, jsi, jsme, jste</i> (в прош. вр.), <i>bych, bys, by</i>, <i>se, si</i>, <i>mi, ti, mu</i>, <i>mě, tě, ho</i>, <i>to</i>.</p>
<h3>Если их несколько — строгий порядок:</h3>
${tb(['1', '2', '3', '4'], [['jsem / bych', 'se / si', 'mi / ti / mu', 'ho / to']])}
<p><i>Včera <b>jsem si to</b> koupil.</i> — Вчера я это себе купил.<br><i>Dal <b>jsem mu ho</b>.</i> — Я дал его ему.<br><i>Líbí <b>se mi to</b>.</i> — Мне это нравится.</p>
<div class="warn">«Первое место» — это первое <b>слово или словосочетание</b>: <i>Můj starší bratr <b>se</b> jmenuje Pavel.</i></div>`,
ex: [
  { t: 'o', ru: 'Вчера я это себе купил.', a: 'Včera jsem si to koupil.' },
  { t: 'o', ru: 'Мне это нравится.', a: 'Líbí se mi to.' },
  { t: 'o', ru: 'Я тебе это дал.', a: 'Dal jsem ti to.' },
  { t: 'o', ru: 'Как его зовут?', a: 'Jak se jmenuje?' },
  { q: 'Какой порядок правильный?', a: 'Zítra se uvidíme.', o: ['Zítra uvidíme se.', 'Se zítra uvidíme.', 'Zítra uvidíme my se.'] },
  { q: 'Какой порядок правильный?', a: 'Ráno jsem se učil.', o: ['Ráno se jsem učil.', 'Ráno učil jsem se.', 'Jsem se ráno učil.'] },
  { q: 'Какой порядок правильный?', a: 'Dal bych si pivo.', o: ['Dal si bych pivo.', 'Bych si dal pivo.', 'Dal pivo si bych.'] },
  { t: 'o', ru: 'Я его не знаю.', a: 'Neznám ho.' },
]},

{ id: 'vokativ', level: 'A2', title: 'Звательный падеж', short: 'pane Nováku, Petře, Jano',
theory: `
<p>Особая форма для <b>обращения</b>. Без неё чешская речь звучит неестественно, особенно с <i>pane</i>.</p>
${tb(['Им. п.', 'Обращение', 'Правило'], [['pan', 'pane', '!м.р. → -e'], ['Petr', 'Petře', '!r → ř'], ['Pavel', 'Pavle', '!беглое e'], ['Novák', 'pane Nováku', '!после k, h, ch → -u'], ['doktor', 'pane doktore', '!→ -e'], ['Tomáš', 'Tomáši', '!после мягких → -i'], ['Jana', 'Jano', '!ж.р. -a → -o'], ['paní Nováková', 'paní Nováková', '!-ová не меняется']])}
<div class="note">Вежливо к врачу: <i>pane doktore / paní doktorko</i>. К незнакомому мужчине: просто <i>pane</i> — «Promiňte, pane…».</div>
<p>Ласково: <i>mami, tati, babi</i> (мама, папа, бабушка).</p>`,
ex: [
  { q: 'Dobrý den, pane ___! (Novák)', a: 'Nováku', o: ['Novák', 'Nováka', 'Novákovi'] },
  { q: 'Ahoj, ___! (Jana)', a: 'Jano', o: ['Jana', 'Janu', 'Jany'] },
  { q: '___, pojď sem! (Petr)', a: 'Petře', o: ['Petr', 'Petra', 'Petru'] },
  { q: 'Děkuju, pane ___. (doktor)', a: 'doktore', o: ['doktor', 'doktora', 'doktoru'] },
  { q: 'Dobrý den, paní ___. (Svobodová)', a: 'Svobodová', o: ['Svobodovo', 'Svobodové', 'Svobodovou'], e: 'Фамилии на -ová в обращении не меняются.' },
  { q: 'Ahoj, ___! (Tomáš)', a: 'Tomáši', o: ['Tomáš', 'Tomáše', 'Tomášu'] },
  { q: 'Ahoj, ___! (Pavel)', a: 'Pavle', o: ['Pavel', 'Pavla', 'Pavele'] },
]},

{ id: 'obecna', level: 'A2', title: 'Разговорный чешский', short: 'Почему вы не понимаете чехов',
theory: `
<div class="note">На улице, на работе и дома чехи (особенно в Праге и Чехии) говорят на <b>obecná čeština</b> — «общем чешском». Он заметно отличается от учебника. Если понимаете эти 8 правил — понимание речи резко вырастет.</div>
${tb(['Правило', 'Учебник', 'Улица'], [['!1. ý → ej', 'dobrý, být, týden', 'dobrej, bejt, tejden'], ['!2. é → ý/í', 'dobré pivo, mléko, polévka', 'dobrý pivo, mlíko, polívka'], ['!3. o- → vo-', 'okno, on, oba', 'vokno, von, voba'], ['!4. jsem → sem', 'jsem, jsi, jsme, jste', 'sem, seš, sme, ste'], ['!5. -l выпадает', 'řekl, mohl, přinesl', 'řek, moh, přines'], ['!6. твор. мн. -ma', 's kamarády, s lidmi', 's kamarádama, s lidma'], ['!7. прилаг. мн. -ý', 'noví lidé, dobré knihy', 'nový lidi, dobrý knihy'], ['!8. -ají → -aj', 'dělají, umějí', 'dělaj, uměj']])}
<h3>Слова-паразиты (их много!)</h3>
<p><i>no</i> — ну / да (часто значит «да»!), <i>jako</i> — типа, <i>prostě</i> — просто, <i>teda</i> — то есть / ну, <i>hele</i> — слушай, <i>víš</i> — знаешь, <i>fakt</i> — реально.</p>
<h3>Ответы</h3>
<p><i>Jak se máš? — Dobrý.</i> (= нормально). <i>Jo, jasně.</i> (Да, конечно.) <i>V pohodě.</i> (Всё ок.) <i>Nevadí.</i> (Ничего страшного.)</p>
<div class="warn">Сами говорите на стандартном чешском — это всегда правильно и вежливо. А разговорный нужен, чтобы <b>понимать</b>.</div>
<p>В Моравии (Брно, Острава) говорят ближе к книжному, но есть свои слова: в Брно трамвай = <i>šalina</i>.</p>`,
ex: [
  { q: 'Что значит «Sem doma»?', a: 'Я дома', o: ['Здесь дома', 'Иди домой', 'Семь домов'] },
  { q: 'Стандартная форма слова «vokno»:', a: 'okno', o: ['voko', 'vokna', 'okénko'] },
  { q: '«Kde seš?» значит…', a: 'Где ты?', o: ['Где сесть?', 'Где семь?', 'Где сидишь?'] },
  { q: 'Как на улице скажут «mléko»?', a: 'mlíko', o: ['mlejko', 'mlako', 'mlíčko'] },
  { q: '«Řek mi to» по-книжному:', a: 'Řekl mi to', o: ['Řekni mi to', 'Řeknu mi to', 'Řeka mi to'] },
  { q: '«To je dobrý pivo» по-книжному:', a: 'To je dobré pivo', o: ['To je dobrá pivo', 'To jsou dobrá piva', 'To je dobrej pivo'] },
  { q: 'Что обычно значит «No.» в ответ?', a: 'Да', o: ['Нет', 'Не знаю', 'Ну и что'] },
  { q: '«Nekecej!» значит…', a: 'Да ладно! Не ври!', o: ['Не кури!', 'Не кричи!', 'Не кашляй!'] },
  { q: '«Jak se máš? — Dobrý.» Ответ значит…', a: 'Нормально', o: ['Добрый', 'Хороший человек', 'Добро пожаловать'] },
  { q: '«Von je fakt dobrej» значит…', a: 'Он реально хороший', o: ['Вон там хороший факт', 'Он делает добро', 'Это хороший факт'] },
]},

/* ============================ B1 ============================ */
{ id: 'kondicional', level: 'B1', title: 'Условное наклонение', short: 'bych, bys, by…; kdyby, aby',
theory: `
<p>Аналог русского «бы»: <b>-l форма + bych/bys/by…</b> Но «бы» в чешском <b>изменяется по лицам</b>:</p>
${tb(['', 'бы', 'Пример'], [['já', 'bych', 'dělal bych'], ['ty', 'bys', 'dělal bys'], ['on/ona', 'by', 'dělal by'], ['my', 'bychom', 'dělali bychom'], ['vy', 'byste', 'dělali byste'], ['oni', 'by', 'dělali by']])}
<p>В разговоре вместо <i>bychom</i> часто говорят <i>bysme</i>.</p>
<h3>Вежливость</h3>
<p><i>Chtěl bych…</i> (Я бы хотел), <i>Mohl byste…?</i> (Не могли бы вы…?), <i>Dal bych si…</i> (Я бы взял…).</p>
<h3>kdyby = если бы</h3>
<p><i>kdyby</i> тоже меняется: <i>kdybych, kdybys, kdyby, kdybychom, kdybyste, kdyby</i>.<br><i>Kdybych měl čas, šel bych s tebou.</i> — Если бы у меня было время, я бы пошёл с тобой.</p>
<h3>aby = чтобы</h3>
<p><i>abych, abys, aby, abychom, abyste, aby</i>: <i>Řekl mi, abych počkal.</i> — Он сказал мне подождать.</p>`,
ex: [
  { q: 'Chtěl ___ kávu. (я)', a: 'bych', o: ['bys', 'by', 'bychom'], ru: 'Я бы хотел кофе.' },
  { q: 'Mohl ___ mi pomoct? (ты)', a: 'bys', o: ['bych', 'by', 'byste'], ru: 'Ты не мог бы мне помочь?' },
  { q: 'Mohli ___ zavřít okno? (вы)', a: 'byste', o: ['bychom', 'bys', 'by'], ru: 'Не могли бы вы закрыть окно?' },
  { q: '___ měl čas, šel bych s tebou.', a: 'Kdybych', o: ['Když', 'Kdyby', 'Jestli'], ru: 'Если бы у меня было время, я бы пошёл с тобой.' },
  { q: 'Rádi ___ jeli k moři. (мы)', a: 'bychom', o: ['byste', 'bych', 'by'], ru: 'Мы бы с удовольствием поехали на море.' },
  { q: 'Řekl mi, ___ počkal.', a: 'abych', o: ['že', 'bych', 'aby'], ru: 'Он сказал мне, чтобы я подождал.' },
  { q: 'Co ___ mi doporučil? (вы, вежливо)', a: 'byste', o: ['bys', 'by', 'bych'], ru: 'Что бы вы мне посоветовали?' },
  { t: 'w', q: 'Chtěla ___ se objednat. (я)', a: 'bych', ru: 'Я хотела бы записаться.' },
  { t: 'o', ru: 'Я бы взял пиво.', a: 'Dal bych si pivo.' },
  { t: 'o', ru: 'Не могли бы вы мне помочь?', a: 'Mohl byste mi pomoct?' },
]},

{ id: 'ktery', level: 'B1', title: 'Сложные предложения', short: 'který, že, aby, jestli',
theory: `
<h3>který / která / které — который</h3>
<p>Согласуется по роду с тем, к чему относится, а падеж берёт из своей части: <i>To je muž, <b>který</b> tady bydlí.</i> <i>Kde je ta kniha, <b>kterou</b> jsem ti dal?</i> (книгу — вин. п.)</p>
${tb(['Падеж', 'М.р.', 'Ж.р.', 'Ср.р.'], [['!Им.', 'který', 'která', 'které'], ['!Род.', 'kterého', 'které', 'kterého'], ['!Дат.', 'kterému', 'které', 'kterému'], ['!Вин.', 'kterého / který', 'kterou', 'které'], ['!Предл.', 'o kterém', 'o které', 'o kterém'], ['!Твор.', 's kterým', 's kterou', 's kterým']])}
<h3>že — что (союз)</h3>
<p><i>Myslím, že máš pravdu.</i> <i>Vím, že je to těžké.</i> Перед союзами всегда <b>запятая</b>.</p>
<h3>jestli — ли</h3>
<p><i>Nevím, jestli přijde.</i> — Не знаю, придёт ли он. <i>Zeptám se, jestli mají otevřeno.</i></p>
<h3>aby — чтобы</h3>
<p><i>Učím se česky, abych rozuměl lidem.</i> — Учу чешский, чтобы понимать людей.</p>`,
ex: [
  { q: 'To je muž, ___ tady bydlí.', a: 'který', o: ['která', 'které', 'že'], ru: 'Это мужчина, который здесь живёт.' },
  { q: 'Kde je ta kniha, ___ jsem ti dal?', a: 'kterou', o: ['která', 'který', 'kterého'], ru: 'Где книга, которую я тебе дал?', e: 'Книгу (вин. п.) → <b>kterou</b>.' },
  { q: 'Myslím, ___ máš pravdu.', a: 'že', o: ['aby', 'jestli', 'který'], ru: 'Я думаю, что ты прав.' },
  { q: 'Nevím, ___ přijde.', a: 'jestli', o: ['že', 'aby', 'který'], ru: 'Не знаю, придёт ли он.' },
  { q: 'Učím se česky, ___ rozuměl lidem.', a: 'abych', o: ['že', 'protože', 'jestli'], ru: 'Я учу чешский, чтобы понимать людей.' },
  { q: 'Auto, ___ stojí venku, je moje.', a: 'které', o: ['který', 'která', 'kterou'], ru: 'Машина, которая стоит на улице, моя.' },
  { q: 'To je kamarádka, ___ jsem ti říkal.', a: 'o které', o: ['která', 'kterou', 'o který'], ru: 'Это подруга, о которой я тебе говорил.' },
  { t: 'o', ru: 'Я знаю, что это трудно.', a: 'Vím, že je to těžké.' },
  { t: 'o', ru: 'Спроси, есть ли у них открыто.', a: 'Zeptej se, jestli mají otevřeno.' },
]},

{ id: 'stupnovani', level: 'B1', title: 'Степени сравнения', short: 'větší, lepší, nejlepší',
theory: `
<h3>Сравнительная: -ejší / -ší</h3>
${tb(['Прил.', 'Сравн.', 'Превосх.'], [['rychlý', 'rychlejší', 'nejrychlejší'], ['levný', 'levnější', 'nejlevnější'], ['mladý', 'mladší', 'nejmladší'], ['starý', 'starší', 'nejstarší'], ['drahý', 'dražší', 'nejdražší']])}
<h3>Неправильные</h3>
${tb(['Прил.', 'Сравн.', 'Превосх.'], [['dobrý', 'lepší', 'nejlepší'], ['špatný', 'horší', 'nejhorší'], ['velký', 'větší', 'největší'], ['malý', 'menší', 'nejmenší'], ['dlouhý', 'delší', 'nejdelší']])}
<p>Превосходная = <b>nej-</b> + сравнительная. «Чем» = <i>než</i>: <i>Praha je větší než Brno.</i></p>
<h3>Наречия</h3>
<p><i>rychle → rychleji</i>, <i>pomalu → pomaleji</i>, <i>dobře → lépe / líp</i>, <i>špatně → hůř</i>, <i>hodně → víc</i>, <i>málo → míň / méně</i>.</p>`,
ex: [
  { q: 'Praha je ___ než Brno.', a: 'větší', o: ['velkější', 'vícší', 'velký'], ru: 'Прага больше, чем Брно.' },
  { q: 'Tohle pivo je ___. (лучше)', a: 'lepší', o: ['dobřejší', 'dobrější', 'nejlepší'], ru: 'Это пиво лучше.' },
  { q: 'Můj bratr je ___ než já.', a: 'mladší', o: ['mladější', 'mladý', 'nejmladší'], ru: 'Мой брат младше меня.' },
  { q: 'To je ___ restaurace ve městě.', a: 'nejlepší', o: ['lepší', 'nejdobrší', 'nejdobrá'], ru: 'Это лучший ресторан в городе.' },
  { q: 'Tramvaj je ___ než autobus.', a: 'rychlejší', o: ['rychlší', 'rychlý', 'nejrychlý'], ru: 'Трамвай быстрее автобуса.' },
  { q: 'Mluvte ___, prosím. (медленнее)', a: 'pomaleji', o: ['pomalejší', 'pomalý', 'pomalu'], ru: 'Говорите медленнее, пожалуйста.' },
  { q: 'Je to ___ než minule. (дороже)', a: 'dražší', o: ['drahější', 'drahší', 'dražejší'], ru: 'Это дороже, чем в прошлый раз.' },
  { t: 'w', q: 'Сравнительная от «levný»:', a: 'levnější' },
  { t: 'w', q: 'Dnes se mám ___ než včera. (лучше)', a: 'lépe|líp', ru: 'Сегодня мне лучше, чем вчера.' },
]},

{ id: 'pady', level: 'B1', title: 'Все 7 падежей: шпаргалка', short: 'Сводная таблица',
theory: `
<p>В чешском 7 падежей: 6 как в русском + <b>звательный</b>. Нумеруются (чехи часто говорят «1. pád», «4. pád»).</p>
${tb(['№', 'Вопрос', 'Предлоги'], [['!1. nominativ', '!кто? что?', '!—'], ['!2. genitiv', '!кого? чего?', '!do, z, od, u, bez, vedle'], ['!3. dativ', '!кому? чему?', '!k, díky, kvůli, proti'], ['!4. akuzativ', '!кого? что?', '!na (куда), pro, za, přes'], ['!5. vokativ', '!обращение', '!—'], ['!6. lokál', '!о ком? где?', '!v, na (где), o, po, při'], ['!7. instrumentál', '!кем? чем?', '!s, před, za, nad, pod, mezi']])}
<h3>Образцы в единственном числе</h3>
${tb(['', 'pán', 'hrad', 'žena', 'město'], [['!1', 'pán', 'hrad', 'žena', 'město'], ['!2', 'pána', 'hradu', 'ženy', 'města'], ['!3', 'pánovi', 'hradu', 'ženě', 'městu'], ['!4', 'pána', 'hrad', 'ženu', 'město'], ['!5', 'pane', 'hrade', 'ženo', 'město'], ['!6', 'pánovi', 'hradě', 'ženě', 'městě'], ['!7', 'pánem', 'hradem', 'ženou', 'městem']])}
<div class="note">Совет: не зубрите таблицы. Учите <b>готовые фразы</b> — <i>do práce, v práci, z práce, s kamarádem</i> — и падежи «встанут» сами.</div>`,
ex: [
  { q: 'Какой падеж в «s kamarádem»?', a: '7 — творительный', o: ['2 — родительный', '4 — винительный', '6 — предложный'] },
  { q: 'Какой падеж в «do práce»?', a: '2 — родительный', o: ['3 — дательный', '4 — винительный', '6 — предложный'] },
  { q: 'Какой падеж в «v Praze»?', a: '6 — предложный', o: ['2 — родительный', '3 — дательный', '7 — творительный'] },
  { q: 'Какой падеж в «Chci kávu»?', a: '4 — винительный', o: ['1 — именительный', '2 — родительный', '7 — творительный'] },
  { q: 'Какой падеж в «k lékaři»?', a: '3 — дательный', o: ['2 — родительный', '6 — предложный', '4 — винительный'] },
  { q: 'Какой падеж в «Pane Nováku!»?', a: '5 — звательный', o: ['1 — именительный', '3 — дательный', '7 — творительный'] },
]},
];
})();
