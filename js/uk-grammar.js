/* Граматика українською (A1). Чеські слова в <i>…</i> озвучуються при натисканні. */
(function () {
const tb = (head, rows) => `<div class="tw"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => c.startsWith('!') ? `<td>${c.slice(1)}</td>` : `<td><i>${c}</i></td>`).join('')}</tr>`).join('')}</table></div>`;

window.GRAMMAR = [
{ id: 'vyslovnost', level: 'A1', title: 'Абетка і вимова', short: 'Háček, čárka, ř, наголос',
theory: `
<p>Добра новина: чеська читається <b>майже так, як пишеться</b>. Вивчіть правила один раз — і зможете прочитати будь-яке слово. Натискайте на <i>сині слова</i>, щоб послухати.</p>
<div class="note"><b>Наголос — завжди на перший склад.</b> <i>Praha</i> — ПРага, <i>dobrý den</i> — ДОбрі ден, <i>nemocnice</i> — НЕмоцніце. Це головна причина «слов’янського акценту», стежте за ним!</div>
<h3>Čárka і kroužek = довгота (не наголос!)</h3>
<p><b>á é í ó ú ů ý</b> — голосний тягнеться приблизно вдвічі довше. Довгота змінює зміст: <i>byt</i> (квартира) — <i>být</i> (бути), <i>sud</i> (бочка) — <i>soud</i> (суд).</p>
<p><b>ů</b> (з кружечком) — це теж довге «у». Пишеться в середині й у кінці слова: <i>dům</i>, <i>stůl</i>. На початку слова — <b>ú</b>: <i>úterý</i>.</p>
<h3>Háček = «пом’якшує» або робить шиплячим</h3>
${tb(['Літера', 'Звук', 'Приклад'], [['č', '!ч', 'čaj'], ['š', '!ш', 'škola'], ['ž', '!ж', 'žena'], ['ř', '!р+ж одночасно', 'řeka'], ['ď ť ň', '!дь, ть, нь', 'ťuk, Plzeň'], ['ě', '!пом’якшує: dě=дє, tě=тє, ně=нє, bě=б’є, mě=мнє', 'děti, město']])}
<h3>Літери-пастки</h3>
${tb(['Літера', 'Читається', 'Приклад'], [['c', '!ц', 'cena'], ['ch', '!х', 'chléb'], ['h', '!як українське «г» — точно так само!', 'hora'], ['g', '!як «ґ»', 'guma'], ['j', '!й', 'jahoda'], ['i / y', '!однаково, як «і» (y — не «и»!)', 'byt, pivo'], ['di, ti, ni', '!ді, ті, ні (м’яко)', 'ticho'], ['dy, ty, ny', '!ди, ти, ни (твердо)', 'tady']])}
<div class="warn"><b>Ř</b> — найважчий звук. Спробуйте сказати «р» і водночас «ж», язик вібрує. Скоромовка: <i>Tři sta třicet tři stříbrných stříkaček</i>. Якщо не виходить — кажіть «рж», вас зрозуміють.</div>
<p>На відміну від української, дзвінкі в кінці слова <b>оглушуються</b>: <i>chléb</i> [хлеп], <i>let</i>, <i>muž</i> [муш].</p>`,
ex: [
  { q: 'Куди падає наголос у чеській?', a: 'Завжди на перший склад', o: ['На останній склад', 'На будь-який склад', 'На довгий голосний'] },
  { q: 'Що означає čárka (á, í, é)?', a: 'Звук довгий', o: ['На нього наголос', 'Звук м’який', 'Звук не читається'] },
  { q: 'Як читається «c» у слові cena?', a: 'ц', o: ['к', 'с', 'ч'] },
  { q: 'Як читається «ch» у слові chléb?', a: 'х', o: ['ч', 'ц', 'к'] },
  { q: 'Як читається «y» у слові byt?', a: 'як «і»', o: ['як «и»', 'як «у»', 'як «й»'] },
  { q: 'Як читається «h» у слові hora?', a: 'як українське «г»', o: ['як «х»', 'не читається', 'як «ґ»'] },
  { q: 'Яка літера читається як «ж»?', a: 'ž', o: ['z', 'š', 'ř'] },
  { q: 'Як пишеться «дім» (довге у в середині)?', a: 'dům', o: ['dúm', 'dum', 'doum'] },
  { q: 'Як читається «ně» у слові někdo?', a: 'нє (м’яко)', o: ['не (твердо)', 'ньо', 'ни'] },
]},

{ id: 'byt', level: 'A1', title: 'Дієслово být і займенники', short: 'jsem, jsi, je…',
theory: `
<p>Дієслово <i>být</i> (бути) — найважливіше. На відміну від української, в теперішньому часі його <b>не можна пропускати</b>: не «я студент», а «я <b>є</b> студент» — <i>Jsem student</i>.</p>
${tb(['', 'Бути', 'Не бути'], [['já', 'jsem', 'nejsem'], ['ty', 'jsi', 'nejsi'], ['on / ona / ono', 'je', 'není'], ['my', 'jsme', 'nejsme'], ['vy', 'jste', 'nejste'], ['oni / ony / ona', 'jsou', 'nejsou']])}
<div class="note">Займенники зазвичай <b>пропускають</b> — форма дієслова й так показує особу: <i>Jsem z Ukrajiny</i> (Я з України). <i>Já</i> кажуть лише для наголосу.</div>
<div class="warn">Заперечення від <i>je</i> — особливе: <i>není</i>. <i>Pan Novák tady není</i> — Пана Новака тут немає.</div>
<p><i>Vy</i> — ввічливе «ви» (як в українській): <i>Odkud jste?</i> — Звідки ви?</p>
<p>Корисне: <i>Jsem z Ukrajiny / z Kyjeva / ze Lvova</i>. <i>Jsem doma / v práci</i> — я вдома / на роботі.</p>`,
ex: [
  { q: 'Já ___ student.', a: 'jsem', o: ['jsi', 'je', 'jsou'], ru: 'Я студент.' },
  { q: 'Ty ___ doma?', a: 'jsi', o: ['jsem', 'je', 'jste'], ru: 'Ти вдома?' },
  { q: 'Petr ___ v práci.', a: 'je', o: ['jsou', 'jsi', 'jsem'], ru: 'Петр на роботі.' },
  { q: 'My ___ z Ukrajiny.', a: 'jsme', o: ['jste', 'jsou', 'jsem'], ru: 'Ми з України.' },
  { q: 'Odkud ___?', a: 'jste', o: ['jsme', 'jsi', 'jsou'], ru: 'Звідки ви?' },
  { q: 'Oni ___ Češi.', a: 'jsou', o: ['jsme', 'je', 'jste'], ru: 'Вони чехи.' },
  { q: 'Pan Novák tady ___.', a: 'není', o: ['nejsi', 'neje', 'nejsou'], ru: 'Пана Новака тут немає.', e: 'Заперечення від <b>je</b> — особлива форма <b>není</b>.' },
  { t: 'w', q: 'Já ___ unavený.', a: 'nejsem', ru: 'Я не втомився.' },
  { t: 'o', ru: 'Я з України.', a: 'Jsem z Ukrajiny.' },
  { t: 'o', ru: 'Ми не вдома.', a: 'Nejsme doma.' },
]},

{ id: 'negace', level: 'A1', title: 'Заперечення і питання', short: 'ne- разом, подвійне заперечення',
theory: `
<p><b>ne-</b> пишеться <b>разом</b> із дієсловом: <i>mám → nemám</i>, <i>vím → nevím</i>, <i>rozumím → nerozumím</i>.</p>
<p>Як і в українській, заперечень може бути кілька: <i>Nikdo nic neví</i> — Ніхто нічого не знає. <i>Nikdy nepiju kávu</i> — Я ніколи не п’ю каву.</p>
<h3>Питання</h3>
<p>Питання «так/ні» ставлять просто інтонацією, порядок слів не змінюється: <i>Je to daleko?</i> — Це далеко? <i>Máš čas?</i> — Маєш час?</p>
<div class="note">Чехи часто відповідають не «так/ні», а повторюючи дієслово: <i>Máš čas? — Mám.</i> / <i>Nemám.</i> <i>Rozumíte? — Rozumím.</i></div>
${tb(['Питання', 'Переклад'], [['Kdo?', '!Хто?'], ['Co?', '!Що?'], ['Kde?', '!Де?'], ['Kam?', '!Куди?'], ['Kdy?', '!Коли?'], ['Proč?', '!Чому?'], ['Jak?', '!Як?'], ['Kolik?', '!Скільки?']])}`,
ex: [
  { t: 'w', q: 'Promiňte, ___. (не розумію)', a: 'nerozumím', ru: 'Вибачте, я не розумію.' },
  { q: 'Як правильно написати «не знаю»?', a: 'nevím', o: ['ne vím', 'nevim', 'ne-vím'] },
  { q: 'Nikdo ___ neví.', a: 'nic', o: ['něco', 'všechno', 'co'], ru: 'Ніхто нічого не знає.', e: 'Як і в українській — подвійне заперечення.' },
  { q: 'Máš čas? — Ne, ___.', a: 'nemám', o: ['ne mám', 'nemáš', 'mám'], ru: 'Маєш час? — Ні, не маю.' },
  { q: 'Je to drahé? — Ne, ___ to drahé.', a: 'není', o: ['nejsi', 'nemá', 'ne je'], ru: 'Це дорого? — Ні, не дорого.' },
  { t: 'o', ru: 'Я ніколи не п’ю каву.', a: 'Nikdy nepiju kávu.' },
  { t: 'o', ru: 'Це далеко?', a: 'Je to daleko?' },
  { t: 'w', q: 'Перекладіть: Я не знаю.', a: 'Nevím|Já nevím' },
  { t: 'o', ru: 'Де ти живеш?', a: 'Kde bydlíš?' },
]},

{ id: 'rod', level: 'A1', title: 'Рід іменників', short: 'ten, ta, to',
theory: `
<p>Як і в українській, три роди. Визначається переважно <b>за закінченням</b>. Вказівні слова: <i>ten</i> (ч.р.), <i>ta</i> (ж.р.), <i>to</i> (с.р.) — як «той, та, те».</p>
${tb(['Рід', 'Закінчення', 'Приклади'], [['ten', '!приголосна', 'stůl, dům, čaj, muž'], ['ta', '!-a, часто -e/-ě', 'káva, žena, ulice, židle'], ['to', '!-o, -í, іноді -e', 'pivo, okno, náměstí, moře']])}
<div class="warn"><b>Винятки</b>: деякі слова ж.р. закінчуються на приголосну — <i>postel</i> (ліжко), <i>kancelář</i>, <i>noc</i>, <i>tramvaj</i>, <i>věc</i>. Їх запам’ятовуємо. У словнику вони позначені «ж.р.».</div>
<div class="note">Чоловіки завжди чоловічого роду, навіть на -a: <i>ten táta</i>, <i>ten kolega</i>.</div>
<p>Часто рід збігається з українським, але не завжди: <i>ta židle</i> — «стілець» (ч.р.), <i>ta tramvaj</i> — «трамвай» (ч.р.).</p>
<p>Чоловічий рід поділяється на <b>істоти</b> (люди, тварини) і <b>неістоти</b> — це важливо для відмінків.</p>`,
ex: [
  { q: '___ okno', a: 'to', o: ['ten', 'ta'], ru: 'вікно' },
  { q: '___ káva', a: 'ta', o: ['ten', 'to'], ru: 'кава' },
  { q: '___ stůl', a: 'ten', o: ['ta', 'to'], ru: 'стіл' },
  { q: '___ náměstí', a: 'to', o: ['ten', 'ta'], ru: 'площа', e: 'Слова на -í найчастіше середнього роду.' },
  { q: '___ postel', a: 'ta', o: ['ten', 'to'], ru: 'ліжко', e: '<b>postel</b> — жіночий рід на приголосну. Такі слова треба запам’ятати.' },
  { q: '___ táta', a: 'ten', o: ['ta', 'to'], ru: 'тато' },
  { q: '___ ulice', a: 'ta', o: ['ten', 'to'], ru: 'вулиця' },
  { q: '___ město', a: 'to', o: ['ten', 'ta'], ru: 'місто' },
  { q: '___ čaj', a: 'ten', o: ['ta', 'to'], ru: 'чай' },
  { q: '___ tramvaj', a: 'ta', o: ['ten', 'to'], ru: 'трамвай', e: 'У чеській <b>tramvaj</b> — жіночого роду!' },
]},

{ id: 'pridavna', level: 'A1', title: 'Прикметники', short: 'nový / nová / nové',
theory: `
<p>Прикметник узгоджується з іменником за родом — майже як в українській: <i>nový / nová / nové</i> = новий / нова / нове. Є два типи:</p>
<h3>Тверді: -ý / -á / -é</h3>
${tb(['Ч.р.', 'Ж.р.', 'С.р.'], [['nový dům', 'nová kniha', 'nové auto'], ['dobrý čaj', 'dobrá káva', 'dobré pivo'], ['velký problém', 'velká ulice', 'velké město']])}
<h3>М’які: -í (для всіх родів однаково)</h3>
${tb(['Ч.р.', 'Ж.р.', 'С.р.'], [['moderní dům', 'moderní kuchyně', 'moderní auto'], ['hlavní problém', 'hlavní ulice', 'hlavní město']])}
<div class="note">М’які прикметники — легкі: завжди <i>-í</i>. До них належать <i>první, třetí, cizí, moderní, hlavní, zahraniční</i> та ін.</div>
<p>Можна й після дієслова: <i>Polévka je studená</i> — Суп холодний. <i>Čeština je těžká</i> — Чеська складна (čeština — ж.р.).</p>`,
ex: [
  { q: 'To je ___ auto.', a: 'nové', o: ['nový', 'nová'], ru: 'Це нове авто.', e: '<b>auto</b> — середній рід → -é.' },
  { q: 'Praha je ___ město.', a: 'krásné', o: ['krásný', 'krásná'], ru: 'Прага — гарне місто.' },
  { q: 'To je ___ problém.', a: 'velký', o: ['velká', 'velké'], ru: 'Це велика проблема.' },
  { q: 'Čeština je ___.', a: 'těžká', o: ['těžký', 'těžké'], ru: 'Чеська складна.' },
  { q: 'Ten dům je ___.', a: 'moderní', o: ['moderný', 'moderná'], ru: 'Цей будинок сучасний.', e: 'М’які прикметники на -í не змінюються за родами.' },
  { q: 'Polévka je ___.', a: 'studená', o: ['studený', 'studené'], ru: 'Суп холодний.' },
  { q: 'Pivo je ___.', a: 'dobré', o: ['dobrý', 'dobrá'], ru: 'Пиво добре.' },
  { t: 'w', q: 'To je ___ nápad. (гарна)', a: 'dobrý', ru: 'Це гарна ідея.', e: '<b>nápad</b> — чоловічий рід.' },
  { t: 'w', q: 'Moje sestra je ___. (молода)', a: 'mladá', ru: 'Моя сестра молода.' },
  { t: 'o', ru: 'Це дуже гарна вулиця.', a: 'To je moc hezká ulice.' },
]},

{ id: 'slovesa', level: 'A1', title: 'Дієвідмінювання', short: 'Три типи: -ám, -ím, -uju',
theory: `
<p>Майже всі дієслова відмінюються за <b>трьома зразками</b>. Визначаєте тип за інфінітивом — і знаєте всі форми.</p>
${tb(['', '1) -at → -ám', '2) -it/-et → -ím', '3) -ovat → -uju'], [['já', 'dělám', 'mluvím', 'pracuju'], ['ty', 'děláš', 'mluvíš', 'pracuješ'], ['on/ona', 'dělá', 'mluví', 'pracuje'], ['my', 'děláme', 'mluvíme', 'pracujeme'], ['vy', 'děláte', 'mluvíte', 'pracujete'], ['oni', 'dělají', 'mluví', 'pracujou']])}
<div class="note">Закінчення запам’ятати легко: <b>ти</b> — завжди <b>-š</b>, <b>ми</b> — <b>-me</b>, <b>ви</b> — <b>-te</b>. Як в українській: робиш, робимо, робите.</div>
<p>Тип 1: <i>dělat, čekat, hledat, znát, mít (mám)</i>. Тип 2: <i>mluvit, bydlet, vařit, platit, rozumět, vidět</i>. Тип 3: <i>pracovat, potřebovat, studovat, cestovat</i> (як укр. працювати → працюю).</p>
<p><i>pracuju</i> і <i>pracuji</i>, <i>pracujou</i> і <i>pracují</i> — обидва варіанти правильні; з <b>-i</b> звучить більш книжно.</p>
<h3>Неправильні — вчимо напам’ять</h3>
${tb(['', 'chtít', 'jít', 'jíst', 'psát'], [['já', 'chci', 'jdu', 'jím', 'píšu'], ['ty', 'chceš', 'jdeš', 'jíš', 'píšeš'], ['on', 'chce', 'jde', 'jí', 'píše'], ['my', 'chceme', 'jdeme', 'jíme', 'píšeme'], ['vy', 'chcete', 'jdete', 'jíte', 'píšete'], ['oni', 'chtějí', 'jdou', 'jedí', 'píšou']])}`,
ex: [
  { q: 'Co ___? (ty, dělat)', a: 'děláš', o: ['dělám', 'dělá', 'děláte'], ru: 'Що ти робиш?' },
  { q: 'Já ___ v Praze. (bydlet)', a: 'bydlím', o: ['bydlíš', 'bydlí', 'bydlám'], ru: 'Я живу в Празі.' },
  { q: 'Kde ___? (vy, pracovat)', a: 'pracujete', o: ['pracuješ', 'pracujeme', 'pracovate'], ru: 'Де ви працюєте?' },
  { q: 'My ___ česky. (mluvit)', a: 'mluvíme', o: ['mluvíte', 'mluví', 'mluvame'], ru: 'Ми говоримо чеською.' },
  { q: 'Oni ___ večeři. (vařit)', a: 'vaří', o: ['vařím', 'vaříte', 'vařou'], ru: 'Вони готують вечерю.' },
  { t: 'w', q: 'Já ___ na autobus. (čekat)', a: 'čekám', ru: 'Я чекаю на автобус.' },
  { t: 'w', q: 'Ty ___ ukrajinsky? (mluvit)', a: 'mluvíš', ru: 'Ти говориш українською?' },
  { t: 'w', q: 'Petr ___ v bance. (pracovat)', a: 'pracuje', ru: 'Петр працює в банку.' },
  { t: 'w', q: 'Vy ___ kávu? (chtít)', a: 'chcete', ru: 'Ви хочете каву?' },
  { t: 'o', ru: 'Ми живемо в Брно.', a: 'Bydlíme v Brně.' },
]},

{ id: 'mit', level: 'A1', title: 'Дієслово mít і «любити»', short: 'mám, mít rád, je mi … let',
theory: `
<p><i>mít</i> = <b>мати</b>, і вживається точно як в українській: <i>Mám bratra</i> — Я маю брата. <i>Mám čas</i> — Маю час.</p>
${tb(['', 'mít', 'nemít'], [['já', 'mám', 'nemám'], ['ty', 'máš', 'nemáš'], ['on/ona', 'má', 'nemá'], ['my', 'máme', 'nemáme'], ['vy', 'máte', 'nemáte'], ['oni', 'mají', 'nemají']])}
<p>Сталі вирази: <i>mám hlad</i> (я голодний), <i>mám žízeň</i> (хочу пити), <i>mám čas</i> (маю час), <i>mám pravdu</i> (маю рацію), <i>mám rád</i> (люблю).</p>
<h3>Любити: mít rád</h3>
<p><i>rád</i> змінюється за родом мовця: чоловік — <i>mám rád</i>, жінка — <i>mám ráda</i>, ми/вони — <i>máme rádi</i>. (Як укр. «радий / рада / раді».)</p>
<p><b>rád + дієслово</b> = люблю робити: <i>Rád čtu</i> (люблю читати), <i>Ráda vařím</i> (люблю готувати, каже жінка).</p>
<div class="warn">Вік — не через <i>mít</i>, а як в українській: <i>Kolik je ti let? — Je mi třicet let.</i> (Мені 30 років.)</div>`,
ex: [
  { q: '___ hlad? (ти)', a: 'Máš', o: ['Mám', 'Má', 'Máte'], ru: 'Ти голодний?' },
  { q: 'Oni ___ dvě děti.', a: 'mají', o: ['máme', 'má', 'mát'], ru: 'Вони мають двох дітей.' },
  { q: 'Marie ___ ráda čokoládu.', a: 'má', o: ['mám', 'máš', 'mají'], ru: 'Марія любить шоколад.' },
  { q: 'Já (жінка) mám ___ kávu.', a: 'ráda', o: ['rád', 'rádi'], ru: 'Я люблю каву.' },
  { q: 'My máme ___ hory.', a: 'rádi', o: ['rád', 'ráda'], ru: 'Ми любимо гори.' },
  { q: 'Kolik je ti let? — ___ mi dvacet let.', a: 'Je', o: ['Mám', 'Jsem', 'Má'], ru: 'Скільки тобі років? — Мені двадцять.', e: 'Вік: <b>Je mi 20 let</b>.' },
  { t: 'o', ru: 'Я люблю читати.', a: 'Rád čtu.', e: 'Чоловік — <b>rád</b>, жінка — <b>ráda</b>.' },
  { t: 'w', q: 'Перекладіть: Я не маю часу.', a: 'Nemám čas|Já nemám čas' },
  { t: 'w', q: '___ pravdu. (ти маєш рацію)', a: 'Máš', ru: 'Ти маєш рацію.' },
]},

{ id: 'cisla', level: 'A1', title: 'Числа і «дві крони / п’ять крон»', short: '1, 2–4, 5+',
theory: `
<p>Чудово для українців: правило <b>як в українській</b>!</p>
${tb(['Число', 'Форма', 'Приклад'], [['1', '!наз. відм. одн.', 'jedna koruna, jeden rohlík, jedno pivo'], ['2–4', '!наз. відм. мн.', 'dvě koruny, tři rohlíky, čtyři piva'], ['5 і більше', '!род. відм. мн.', 'pět korun, deset rohlíků, šest piv']])}
<p><i>jeden</i> (ч.р.) / <i>jedna</i> (ж.р.) / <i>jedno</i> (с.р.). <i>dva</i> (ч.р.) / <i>dvě</i> (ж.р. і с.р.): <i>dva rohlíky</i>, <i>dvě kávy</i>, <i>dvě piva</i> — як «два / дві».</p>
<p>Десятки: <i>dvacet, třicet, čtyřicet, padesát, šedesát, sedmdesát, osmdesát, devadesát</i>. 21 = <i>dvacet jedna</i> (або <i>jednadvacet</i>, як у німецькій).</p>
<p>Сотні: <i>sto, dvě stě, tři sta, čtyři sta, pět set</i>. Тисяча: <i>tisíc</i>, <i>dva tisíce</i>, <i>pět tisíc</i>.</p>
<div class="note">Ціна <b>129 Kč</b> = <i>sto dvacet devět korun</i>. Kč — це «koruna česká».</div>`,
ex: [
  { q: 'Dvě ___, prosím.', a: 'kávy', o: ['káva', 'káv'], ru: 'Дві кави, будь ласка.' },
  { q: 'Stojí to pět ___.', a: 'korun', o: ['koruny', 'koruna'], ru: 'Це коштує п’ять крон.' },
  { q: 'Tři ___, prosím.', a: 'piva', o: ['pivo', 'piv'], ru: 'Три пива, будь ласка.' },
  { q: '___ koruny', a: 'dvě', o: ['dva', 'dvou'], ru: 'дві крони', e: 'koruna — ж.р., тому <b>dvě</b>.' },
  { q: '___ rohlíky', a: 'dva', o: ['dvě', 'dvou'], ru: 'два рогалики' },
  { q: 'Deset ___, prosím.', a: 'rohlíků', o: ['rohlíky', 'rohlík'], ru: 'Десять рогаликів, будь ласка.' },
  { t: 'w', q: 'Напишіть словами: 15', a: 'patnáct' },
  { t: 'w', q: 'Напишіть словами: 47', a: 'čtyřicet sedm|sedmačtyřicet' },
  { t: 'w', q: 'Напишіть словами: 200', a: 'dvě stě' },
]},

{ id: 'akuzativ', level: 'A1', title: 'Знахідний відмінок', short: 'Кого? Що? — kávu, bratra',
theory: `
<p>Відповідає на питання <b>кого? що?</b> Після дієслів <i>mít, chtít, vidět, potřebovat, kupovat, pít, jíst, hledat, znát, čekat na</i>.</p>
${tb(['Рід', 'Наз. в.', 'Знах. в.'], [['!ж.р. -a → -u', 'káva', 'Chci kávu.'], ['!ж.р. -e → -i', 'ulice', 'Hledám ulici.'], ['!ч.р. істота + -a', 'bratr', 'Mám bratra.'], ['!ч.р. неістота — без змін', 'čaj', 'Piju čaj.'], ['!с.р. — без змін', 'pivo', 'Dám si pivo.'], ['!ж.р. на приголосну — без змін', 'tramvaj', 'Vidím tramvaj.']])}
<div class="note">Майже як в українській: «бачу брат<b>а</b>», «п’ю вод<b>у</b>». Головна відмінність: <i>-e → -i</i> (ulice → ulici).</div>
<p>Прикметники: ж.р. <b>-ou</b> (<i>dobrou kávu</i>), ч.р. істоти <b>-ého</b> (<i>dobrého kamaráda</i>), решта — як у наз. в.</p>
<p>Займенники: <i>mě</i> (мене), <i>tě</i> (тебе), <i>ho</i> (його), <i>ji</i> (її), <i>nás, vás, je</i> (їх).</p>
<p>Прийменники зі знах. в.: <i>na</i> (куди — <i>jdu na poštu</i>), <i>pro</i> (для), <i>za</i> (через — <i>za hodinu</i>, за годину).</p>`,
ex: [
  { q: 'Chci ___, prosím.', a: 'kávu', o: ['káva', 'kávy', 'kávou'], ru: 'Я хочу каву, будь ласка.' },
  { q: 'Mám ___. (bratr)', a: 'bratra', o: ['bratr', 'bratru', 'bratrem'], ru: 'Я маю брата.' },
  { q: 'Piju ___. (voda)', a: 'vodu', o: ['voda', 'vody', 'vodou'], ru: 'Я п’ю воду.' },
  { q: 'Piju ___. (čaj)', a: 'čaj', o: ['čaje', 'čaji', 'čajem'], ru: 'Я п’ю чай.', e: 'Ч.р. неістота у знах. в. не змінюється.' },
  { q: 'Hledám ___ Národní. (ulice)', a: 'ulici', o: ['ulice', 'ulicu', 'ulicí'], ru: 'Я шукаю вулицю Народні.' },
  { q: 'Znáš ___? (Petr)', a: 'Petra', o: ['Petr', 'Petru', 'Petrem'], ru: 'Ти знаєш Петра?' },
  { q: 'Mám ___ kamarádku.', a: 'dobrou', o: ['dobrá', 'dobré', 'dobrý'], ru: 'Я маю гарну подругу.' },
  { t: 'w', q: 'Potřebuju ___. (taška)', a: 'tašku', ru: 'Мені потрібен пакет.' },
  { t: 'w', q: 'Vidíš ___? (tramvaj)', a: 'tramvaj', ru: 'Бачиш трамвай?', e: 'Жіночий рід на приголосну не змінюється.' },
  { t: 'o', ru: 'Я чекаю на маму.', a: 'Čekám na mámu.', e: '<b>čekat na</b> + знах. в. — як «чекати на».' },
]},

{ id: 'modalni', level: 'A1', title: 'Модальні дієслова', short: 'chtít, moct, muset, smět',
theory: `
${tb(['', 'хотіти', 'могти', 'мусити', 'сміти (можна)'], [['já', 'chci', 'můžu', 'musím', 'smím'], ['ty', 'chceš', 'můžeš', 'musíš', 'smíš'], ['on', 'chce', 'může', 'musí', 'smí'], ['my', 'chceme', 'můžeme', 'musíme', 'smíme'], ['vy', 'chcete', 'můžete', 'musíte', 'smíte'], ['oni', 'chtějí', 'můžou', 'musí', 'smí']])}
<p>Після них — інфінітив: <i>Musím jít.</i> <i>Můžu platit kartou?</i> <i>Chci spát.</i></p>
<div class="warn"><i>nemusím</i> = мені <b>не треба</b> (не мушу), а «не можна» = <i>nesmím</i>. <i>Nemusíš to dělat</i> — тобі не треба цього робити. <i>Tady se nesmí kouřit</i> — тут не можна курити.</div>
<p><i>můžu</i> = <i>mohu</i> (книжно), <i>můžou</i> = <i>mohou</i>.</p>
<div class="note">Ввічливе прохання: <i>Chtěl bych…</i> (чол.) / <i>Chtěla bych…</i> (жін.) — Я б хотів / хотіла… Це безпечніше, ніж <i>Chci</i>.</div>`,
ex: [
  { q: '___ platit kartou? (я)', a: 'Můžu', o: ['Musím', 'Chci', 'Smíš'], ru: 'Можна заплатити карткою?' },
  { q: 'Zítra ___ pracovat.', a: 'musím', o: ['můžu', 'chci', 'smím'], ru: 'Завтра я мушу працювати.' },
  { q: 'Co ___ dělat? (ви хочете)', a: 'chcete', o: ['chceš', 'chtějí', 'chceme'], ru: 'Що ви хочете робити?' },
  { q: 'Tady se ___ kouřit.', a: 'nesmí', o: ['nemusí', 'nemůže', 'nechce'], ru: 'Тут не можна курити.' },
  { q: '«Nemusíš to dělat» означає…', a: 'Тобі не треба цього робити', o: ['Тобі не можна цього робити', 'Ти не можеш цього робити', 'Ти не хочеш цього робити'], e: '<b>nemusím</b> = не мушу; «не можна» = <b>nesmím</b>.' },
  { q: '___ mi pomoct? (ви)', a: 'Můžete', o: ['Můžeš', 'Musíte', 'Chcete'], ru: 'Можете мені допомогти?' },
  { t: 'w', q: 'Oni ___ jít domů. (muset)', a: 'musí', ru: 'Вони мусять іти додому.' },
  { t: 'w', q: 'Já ___ spát. (chtít)', a: 'chci', ru: 'Я хочу спати.' },
  { t: 'o', ru: 'Я хотів би квиток.', a: 'Chtěl bych jízdenku.' },
]},

{ id: 'privlast', level: 'A1', title: 'Присвійні займенники', short: 'můj, tvůj, jeho, její…',
theory: `
${tb(['', 'Ч.р.', 'Ж.р.', 'С.р.'], [['!мій', 'můj', 'moje / má', 'moje / mé'], ['!твій', 'tvůj', 'tvoje / tvá', 'tvoje / tvé'], ['!його', 'jeho', 'jeho', 'jeho'], ['!її', 'její', 'její', 'její'], ['!наш', 'náš', 'naše', 'naše'], ['!ваш', 'váš', 'vaše', 'vaše'], ['!їхній', 'jejich', 'jejich', 'jejich']])}
<p><i>jeho, její, jejich</i> — не змінюються. <i>moje</i> і <i>má</i> — одне й те саме, <i>moje</i> вживається частіше.</p>
<div class="note"><i>svůj</i> = «свій» — коли власник і є підметом: <i>Mám svůj klíč</i> — Я маю свій ключ.</div>`,
ex: [
  { q: 'To je ___ bratr. (мій)', a: 'můj', o: ['moje', 'mé', 'můja'], ru: 'Це мій брат.' },
  { q: 'To je ___ sestra. (моя)', a: 'moje', o: ['můj', 'mý', 'mojí'], ru: 'Це моя сестра.' },
  { q: 'Kde je ___ auto? (твоє)', a: 'tvoje', o: ['tvůj', 'tvoji', 'tvou'], ru: 'Де твоє авто?' },
  { q: 'To je ___ dům. (наш)', a: 'náš', o: ['naše', 'naši', 'našo'], ru: 'Це наш будинок.' },
  { q: 'To je ___ kniha. (її)', a: 'její', o: ['jeho', 'jejich', 'jí'], ru: 'Це її книжка.' },
  { q: 'Jak se jmenuje ___ syn? (ваш)', a: 'váš', o: ['vaše', 'vaš', 'vás'], ru: 'Як звати вашого сина?' },
  { q: 'To je ___ byt. (їхня)', a: 'jejich', o: ['jeho', 'její', 'jich'], ru: 'Це їхня квартира.' },
  { t: 'w', q: '___ máma je doktorka. (моя)', a: 'moje|má', ru: 'Моя мама — лікарка.' },
  { t: 'o', ru: 'Це наш новий сусід.', a: 'To je náš nový soused.' },
]},

{ id: 'cas', level: 'A1', title: 'Час, дні, години', short: 'v pondělí, ve tři, půl třetí',
theory: `
<h3>Дні тижня — «в» + знах. в.</h3>
<p><i>v pondělí, v úterý, ve středu, ve čtvrtek, v pátek, v sobotu, v neděli</i> — як «у понеділок, у середу, у неділю». Перед складними сполученнями приголосних <i>v</i> перетворюється на <i>ve</i>.</p>
<h3>Котра година?</h3>
${tb(['Kolik je hodin?', 'Переклад'], [['Je jedna.', '!Перша.'], ['Jsou dvě / tři / čtyři.', '!Друга / третя / четверта.'], ['Je pět. Je deset.', '!П’ята. Десята.'], ['Je půl třetí.', '!Пів на третю (2:30).'], ['Je čtvrt na tři.', '!Чверть на третю (2:15).'], ['Jsou tři čtvrtě na tři.', '!За чверть третя (2:45).']])}
<div class="note">Українцям легко: <i>půl třetí</i> = «пів на третю» = 2:30, а <i>čtvrt na tři</i> = «чверть на третю» = 2:15 — логіка та сама!</div>
<h3>О котрій? — V kolik?</h3>
<p><i>v jednu, ve dvě, ve tři, ve čtyři, v pět, v šest…</i> <i>V osm ráno</i> — о восьмій ранку. <i>V poledne</i> — опівдні.</p>
<p>Місяці — <i>v</i> + місц. в.: <i>v lednu, v únoru, v březnu, v dubnu, v květnu, v červnu, v červenci, v srpnu, v září, v říjnu, v listopadu, v prosinci</i>.</p>
<div class="warn">Збігаються з українськими: <i>listopad</i> = листопад, <i>červen</i> = червень, <i>srpen</i> = серпень, <i>březen</i> = березень. Але <i>červenec</i> = липень (не червень!), а <i>září</i> = вересень.</div>`,
ex: [
  { q: 'Přijdu ___ pondělí.', a: 'v', o: ['ve', 'na', 'o'], ru: 'Я прийду в понеділок.' },
  { q: 'Kino je ___ středu.', a: 've', o: ['v', 'na', 'o'], ru: 'Кіно в середу.' },
  { q: 'Kolik je hodin? — ___ tři.', a: 'Jsou', o: ['Je', 'Jsem', 'Jsi'], e: '2–4 години → <b>jsou</b>, 1 і 5+ → <b>je</b>.' },
  { q: 'Kolik je hodin? — ___ pět.', a: 'Je', o: ['Jsou', 'Jsem', 'Jste'] },
  { q: 'Sejdeme se ___ tři.', a: 've', o: ['v', 'na', 'o'], ru: 'Зустрінемося о третій.' },
  { q: '«Půl třetí» — це…', a: '2:30', o: ['3:30', '3:00', '2:15'] },
  { q: '«Čtvrt na pět» — це…', a: '4:15', o: ['5:15', '4:45', '5:45'] },
  { q: '«Červenec» — це…', a: 'липень', o: ['червень', 'серпень', 'вересень'] },
  { t: 'w', q: 'Перекладіть: у суботу', a: 'v sobotu' },
  { t: 'o', ru: 'У неділю я не працюю.', a: 'V neděli nepracuju.' },
]},

{ id: 'lokal', level: 'A1', title: 'Місцевий відмінок: де?', short: 'v Praze, v obchodě, na poště',
theory: `
<p>Відповідає на <b>де?</b> (з <i>v/ve</i> або <i>na</i>) і <b>про що?</b> (з <i>o</i>).</p>
${tb(['Наз. в.', 'Де?', 'Правило'], [['Praha', 'v Praze', '!h → z'], ['banka', 'v bance', '!k → c'], ['pošta', 'na poště', '!-a → -ě'], ['škola', 've škole', '!-a → -e'], ['ulice', 'na ulici', '!-e → -i'], ['obchod', 'v obchodě', '!ч.р. → -ě/-e'], ['park', 'v parku', '!ч.р. на k/h/g → -u'], ['město', 've městě', '!с.р. -o → -ě/-e'], ['metro', 'v metru', '!с.р. → -u'], ['náměstí', 'na náměstí', '!-í не змінюється']])}
<div class="note">Чергування — точнісінько як в українській: <b>h→z</b> (Praha → v Praze, як Прага → у Празі), <b>k→c</b> (banka → v bance, як рука → у руці), <b>r→ř</b> (sestra → o sestře), <b>ch→š</b>.</div>
<h3>v чи na?</h3>
<p><b>na</b>: <i>na poště, na úřadě, na nádraží, na náměstí, na ulici, na zastávce, na koncertě, na univerzitě</i>. Майже все інше — <b>v</b>: <i>v obchodě, v bance, v práci, v Praze, v Česku</i>.</p>
<div class="warn">«На роботі» = <i>v práci</i>!</div>`,
ex: [
  { q: 'Bydlím v ___. (Praha)', a: 'Praze', o: ['Praha', 'Prahe', 'Prahu'], ru: 'Я живу в Празі.', e: 'h → z: Praha → v Praze (як Прага → у Празі).' },
  { q: 'Jsem v ___. (obchod)', a: 'obchodě', o: ['obchod', 'obchody', 'obchodem'], ru: 'Я в магазині.' },
  { q: 'Čekám na ___. (zastávka)', a: 'zastávce', o: ['zastávka', 'zastávku', 'zastávky'], ru: 'Я чекаю на зупинці.', e: 'k → c.' },
  { q: 'Pracuju v ___. (banka)', a: 'bance', o: ['banka', 'banku', 'bankě'], ru: 'Я працюю в банку.' },
  { q: 'Jsme ve ___. (škola)', a: 'škole', o: ['školě', 'školu', 'škola'], ru: 'Ми в школі.' },
  { q: 'Sejdeme se na ___. (náměstí)', a: 'náměstí', o: ['náměstě', 'náměstu', 'náměstím'], ru: 'Зустрінемося на площі.' },
  { q: 'Bydlíme v ___. (Brno)', a: 'Brně', o: ['Brno', 'Brnu', 'Brne'], ru: 'Ми живемо в Брно.' },
  { q: 'Jsem na ___. (pošta)', a: 'poště', o: ['poštu', 'pošta', 'pošti'], ru: 'Я на пошті.' },
  { t: 'w', q: 'Je to v ___. (kuchyně)', a: 'kuchyni', ru: 'Це на кухні.', e: '-e → -i.' },
  { t: 'w', q: 'Jsem v ___. (práce)', a: 'práci', ru: 'Я на роботі.', e: '«На роботі» = <b>v práci</b>.' },
  { t: 'o', ru: 'Я живу в маленькому місті.', a: 'Bydlím v malém městě.' },
]},

{ id: 'pohyb', level: 'A1', title: 'Куди? jít і jet', short: 'jdu / jedu, do / na / k',
theory: `
<h3>Пішки чи транспортом?</h3>
<p>Як і в українській, <b>чітко розрізняють</b>: <i>jít</i> — іти пішки, <i>jet</i> — їхати. «Я йду в Брно», коли їдете потягом, — помилка, треба <i>jedu</i>.</p>
${tb(['', 'jít (пішки)', 'jet (їхати)'], [['já', 'jdu', 'jedu'], ['ty', 'jdeš', 'jedeš'], ['on', 'jde', 'jede'], ['my', 'jdeme', 'jedeme'], ['vy', 'jdete', 'jedete'], ['oni', 'jdou', 'jedou']])}
<p>Регулярно, часто: <i>chodit</i> (ходити) і <i>jezdit</i> (їздити): <i>Každý den jezdím metrem</i>.</p>
<h3>Де — куди — звідки</h3>
${tb(['Де?', 'Куди?', 'Звідки?'], [['v obchodě', 'do obchodu', 'z obchodu'], ['v Praze', 'do Prahy', 'z Prahy'], ['na poště', 'na poštu', 'z pošty'], ['u lékaře', 'k lékaři', 'od lékaře'], ['doma', 'domů', 'z domova']])}
<div class="note"><b>do</b> + род. в. — всередину (do práce, do školy, do města — як «до школи»). <b>na</b> + знах. в. — туди, де кажуть «na» (na poštu, na úřad, na nádraží, na pivo). <b>k</b> + дав. в. — до людини (k lékaři, k mámě — до лікаря, до мами).</div>`,
ex: [
  { q: 'Zítra ___ do Brna vlakem.', a: 'jedu', o: ['jdu', 'chodím', 'jdou'], ru: 'Завтра я їду в Брно потягом.' },
  { q: 'Teď ___ do obchodu. (пішки)', a: 'jdu', o: ['jedu', 'jezdím', 'jede'], ru: 'Зараз я йду в магазин.' },
  { q: 'Každý den ___ do práce autobusem.', a: 'jezdím', o: ['jedu', 'chodím', 'jdu'], ru: 'Щодня я їжджу на роботу автобусом.', e: 'Регулярно транспортом — <b>jezdit</b>.' },
  { q: 'Jdu ___ poštu.', a: 'na', o: ['do', 'k', 'v'], ru: 'Я йду на пошту.' },
  { q: 'Jedeme ___ Prahy.', a: 'do', o: ['na', 'k', 'v'], ru: 'Ми їдемо до Праги.' },
  { q: 'Musím jít ___ lékaři.', a: 'k', o: ['do', 'na', 'u'], ru: 'Мені треба піти до лікаря.' },
  { q: 'Jsem ___ Ukrajiny.', a: 'z', o: ['do', 'od', 'na'], ru: 'Я з України.' },
  { t: 'w', q: 'Jdu ___. (додому)', a: 'domů', ru: 'Я йду додому.' },
  { t: 'o', ru: 'Я йду в магазин.', a: 'Jdu do obchodu.' },
  { t: 'o', ru: 'Ми їдемо на вокзал.', a: 'Jedeme na nádraží.' },
]},

{ id: 'minuly', level: 'A1', title: 'Минулий час', short: 'byl jsem, dělala jsi',
theory: `
<p>Формула: <b>-l форма + jsem/jsi</b> (лише для «я», «ти», «ми», «ви»). Для «він/вона/вони» — просто <b>-l</b> форма. Чеське <b>-l</b> відповідає українському <b>-в</b>: <i>dělal</i> = робив, <i>dělala</i> = робила.</p>
${tb(['', 'Чоловік', 'Жінка'], [['já', 'dělal jsem', 'dělala jsem'], ['ty', 'dělal jsi', 'dělala jsi'], ['on / ona', 'dělal', 'dělala'], ['my', 'dělali jsme', 'dělaly jsme'], ['vy', 'dělali jste', 'dělaly jste'], ['oni', 'dělali', 'dělaly']])}
<p>Утворення просте: <i>dělat → dělal</i>, <i>mluvit → mluvil</i>, <i>pracovat → pracoval</i>.</p>
<h3>Неправильні</h3>
${tb(['Інфінітив', 'Мин.'], [['být', 'byl'], ['mít', 'měl'], ['jít', 'šel, šla'], ['jíst', 'jedl'], ['chtít', 'chtěl'], ['moct', 'mohl'], ['říct', 'řekl'], ['číst', 'četl'], ['vzít', 'vzal']])}
<div class="warn"><i>jsem/jsi</i> завжди на <b>другому місці</b> в реченні: <i>Včera jsem byl doma</i>, але <i>Byl jsem doma</i>. Не можна: «Včera byl jsem».</div>
<p>Ввічливо до однієї людини: <i>Byl jste v Praze?</i> (Ви були в Празі?)</p>`,
ex: [
  { q: 'Včera jsem ___ v kině. (бути, я — чоловік)', a: 'byl', o: ['být', 'byla', 'byli'], ru: 'Учора я був у кіно.' },
  { q: 'Marie ___ v práci.', a: 'byla', o: ['byl', 'bylo', 'byli'], ru: 'Марія була на роботі.' },
  { q: 'Co jsi ___ včera? (dělat)', a: 'dělal', o: ['dělat', 'dělám', 'dělá'], ru: 'Що ти робив учора?' },
  { q: 'My jsme ___ v Brně.', a: 'byli', o: ['byl', 'byla', 'bylo'], ru: 'Ми були в Брно.' },
  { q: 'Petr ___ do práce. (jít)', a: 'šel', o: ['jdel', 'jil', 'jdu'], ru: 'Петр пішов на роботу.' },
  { q: 'Včera jsem ___ hodně práce. (mít)', a: 'měl', o: ['mál', 'mít', 'mělo'], ru: 'Учора я мав багато роботи.' },
  { q: 'Який порядок правильний?', a: 'Včera jsem byl doma.', o: ['Včera byl jsem doma.', 'Jsem včera byl doma.', 'Včera byl doma jsem.'] },
  { t: 'w', q: 'Já (жінка) jsem ___ doma. (být)', a: 'byla', ru: 'Я була вдома.' },
  { t: 'w', q: 'Oni ___ česky. (mluvit)', a: 'mluvili', ru: 'Вони говорили чеською.' },
  { t: 'o', ru: 'Я забув ключі.', a: 'Zapomněl jsem klíče.' },
  { t: 'o', ru: 'Де ти був?', a: 'Kde jsi byl?' },
]},
];
})();
