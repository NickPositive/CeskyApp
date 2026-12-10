/* Граматика українською (A2, B1). */
(function () {
const tb = (head, rows) => `<div class="tw"><table><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => c.startsWith('!') ? `<td>${c.slice(1)}</td>` : `<td><i>${c}</i></td>`).join('')}</tr>`).join('')}</table></div>`;

window.GRAMMAR.push(
/* ============================ A2 ============================ */
{ id: 'genitiv', level: 'A2', title: 'Родовий відмінок', short: 'do, z, bez, u + kávy, města',
theory: `
<p>Питання: <b>кого? чого?</b> Дуже частий, бо вживається після багатьох прийменників:</p>
<p><i>do</i> (до, в), <i>z</i> (з), <i>od</i> (від), <i>u</i> (у, біля), <i>bez</i> (без), <i>vedle</i> (поруч), <i>kolem</i> (навколо), <i>podle</i> (за, згідно з), <i>kromě</i> (крім), <i>během</i> (під час).</p>
<p>І після кількості: <i>hodně, málo, kolik, láhev, kilo</i> + род. в.</p>
${tb(['Тип', 'Наз. в.', 'Род. в.'], [['!ж.р. -a → -y', 'káva', 'bez kávy'], ['!ж.р. -e → -e', 'ulice', 'z ulice'], ['!ч.р. істота → -a', 'bratr', 'u bratra'], ['!ч.р. неістота → -u', 'obchod', 'do obchodu'], ['!ч.р. м’який → -e', 'čaj', 'bez čaje'], ['!с.р. -o → -a', 'město', 'do města'], ['!с.р. -í → -í', 'náměstí', 'z náměstí']])}
<div class="note">Усе дуже схоже на українську: «без кави», «у брата», «до міста». Навіть <i>-a / -u</i> у ч.р. розподіляються майже так само: «брата», але «магазину».</div>
<p>Прикметники: ч.р./с.р. <b>-ého</b> (<i>z velkého města</i>), ж.р. <b>-é</b> (<i>do nové školy</i>).</p>
<p>Займенники: <i>mě, tě, ho / něj, jí / ní, nás, vás, jich / nich</i>. Після прийменника — варіант на н-: <i>u něj, bez ní</i> (як «у нього», «без неї»).</p>`,
ex: [
  { q: 'Jdu do ___. (práce)', a: 'práce', o: ['práci', 'prácu', 'prácí'], ru: 'Я йду на роботу.' },
  { q: 'Jsem z ___. (Ukrajina)', a: 'Ukrajiny', o: ['Ukrajina', 'Ukrajině', 'Ukrajinu'], ru: 'Я з України.' },
  { q: 'Kávu bez ___, prosím. (cukr)', a: 'cukru', o: ['cukr', 'cukrem', 'cukra'], ru: 'Каву без цукру, будь ласка.' },
  { q: 'Bydlím u ___. (kamarád)', a: 'kamaráda', o: ['kamarád', 'kamarádu', 'kamarádem'], ru: 'Я живу в друга.' },
  { q: 'Láhev ___, prosím. (voda)', a: 'vody', o: ['voda', 'vodu', 'vodě'], ru: 'Пляшку води, будь ласка.' },
  { q: 'Jedeme do ___. (město)', a: 'města', o: ['město', 'městu', 'městě'], ru: 'Ми їдемо до міста.' },
  { q: 'Vedle ___ je pošta. (obchod)', a: 'obchodu', o: ['obchod', 'obchodě', 'obchodem'], ru: 'Поруч із магазином — пошта.' },
  { t: 'w', q: 'Jdu do ___. (škola)', a: 'školy', ru: 'Я йду до школи.' },
  { t: 'w', q: 'Přijel jsem z ___. (Polsko)', a: 'Polska', ru: 'Я приїхав з Польщі.' },
  { t: 'o', ru: 'Я без грошей.', a: 'Jsem bez peněz.' },
]},

{ id: 'dativ', level: 'A2', title: 'Давальний відмінок', short: 'Кому? — mámě, Petrovi; líbí se mi',
theory: `
<p>Питання: <b>кому? чому?</b> Після дієслів <i>dát, říct, volat, psát, pomáhat, děkovat, věřit</i> і прийменників <i>k</i> (до), <i>díky</i> (завдяки), <i>kvůli</i> (через), <i>proti</i> (проти).</p>
${tb(['Тип', 'Наз. в.', 'Дав. в.'], [['!ж.р. -a → -ě/-e', 'máma', 'mámě'], ['!ж.р. -e → -i', 'kolegyně', 'kolegyni'], ['!ч.р. істота → -ovi', 'Petr', 'Petrovi'], ['!ч.р. неістота → -u', 'obchod', 'k obchodu'], ['!с.р. → -u', 'město', 'k městu']])}
<div class="note">Закінчення <b>-ovi</b> — як українське <b>-ові</b>: <i>Petrovi</i> = Петрові, <i>bratrovi</i> = братові. Українцям тут дуже легко!</div>
<h3>Займенники — дуже важливі!</h3>
${tb(['', 'Коротка', 'Повна (після прийменника, для наголосу)'], [['!мені', 'mi', 'mně'], ['!тобі', 'ti', 'tobě'], ['!йому', 'mu', 'jemu / k němu'], ['!їй', 'jí', 'jí / k ní'], ['!нам', 'nám', 'nám'], ['!вам', 'vám', 'vám'], ['!їм', 'jim', 'jim / k nim']])}
<div class="note">Конструкції з давальним: <i>Líbí se mi to</i> — мені це подобається. <i>Je mi zima</i> — мені холодно. <i>Je mi špatně</i> — мені погано. <i>Je mi 30 let</i> — мені 30 років. <i>Chybíš mi</i> — я сумую за тобою.</div>`,
ex: [
  { q: 'Praha se ___ líbí.', a: 'mi', o: ['mě', 'já', 'můj'], ru: 'Мені подобається Прага.' },
  { q: 'Zavolám ___. (máma)', a: 'mámě', o: ['máma', 'mámu', 'mámy'], ru: 'Я подзвоню мамі.' },
  { q: 'Dám to ___. (Petr)', a: 'Petrovi', o: ['Petr', 'Petra', 'Petrem'], ru: 'Я дам це Петрові.' },
  { q: 'Je ___ zima.', a: 'mi', o: ['mě', 'já', 'mého'], ru: 'Мені холодно.' },
  { q: 'Můžete ___ pomoct?', a: 'mi', o: ['mě', 'já', 'mnou'], ru: 'Можете мені допомогти?' },
  { q: 'Jdu k ___. (lékař)', a: 'lékaři', o: ['lékař', 'lékaře', 'lékařem'], ru: 'Я йду до лікаря.' },
  { q: 'Líbí se ___ to? (тобі)', a: 'ti', o: ['tě', 'ty', 'tobou'], ru: 'Тобі це подобається?' },
  { q: 'Napíšu ___. (йому)', a: 'mu', o: ['ho', 'on', 'jeho'], ru: 'Я йому напишу.' },
  { t: 'w', q: 'Děkuju ___. (вам)', a: 'vám', ru: 'Дякую вам.' },
  { t: 'o', ru: 'Мені подобається це місто.', a: 'Líbí se mi to město.' },
]},

{ id: 'instrumental', level: 'A2', title: 'Орудний відмінок', short: 's kým? čím? — autobusem, s mámou',
theory: `
<p>Питання: <b>ким? чим? з ким?</b> Вживається з прийменником <i>s</i> (з) і прийменниками місця <i>před</i> (перед), <i>za</i> (за), <i>nad</i> (над), <i>pod</i> (під), <i>mezi</i> (між).</p>
${tb(['Тип', 'Наз. в.', 'Ор. в.'], [['!ч.р. → -em', 'autobus', 'autobusem'], ['!с.р. → -em', 'metro', 'metrem'], ['!ж.р. -a → -ou', 'káva', 's kávou'], ['!ж.р. -e → -í', 'tramvaj', 'tramvají']])}
<div class="note"><b>Транспорт без прийменника</b> — як в українській «їду автобусом»: <i>Jedu autobusem, tramvají, metrem, vlakem, autem</i>. Але «на велосипеді» = <i>na kole</i>.</div>
<p>Закінчення схожі: <i>s mámou</i> = з мамою, <i>autobusem</i> = автобусом.</p>
<p>Займенники: <i>se mnou</i> (зі мною), <i>s tebou, s ním, s ní, s námi, s vámi, s nimi</i>.</p>
<p>Перед словами на с/з і сполученнями приголосних: <i>se</i>: <i>se sestrou, se mnou, se psem</i>.</p>`,
ex: [
  { q: 'Jedu do práce ___. (tramvaj)', a: 'tramvají', o: ['tramvaj', 'tramvaje', 'tramvajem'], ru: 'Я їду на роботу трамваєм.' },
  { q: 'Jezdím ___. (metro)', a: 'metrem', o: ['metro', 'metru', 'metra'], ru: 'Я їжджу метро.' },
  { q: 'Kávu s ___, prosím. (mléko)', a: 'mlékem', o: ['mléko', 'mléka', 'mlékou'], ru: 'Каву з молоком, будь ласка.' },
  { q: 'Bydlím s ___. (kamarádka)', a: 'kamarádkou', o: ['kamarádka', 'kamarádku', 'kamarádky'], ru: 'Я живу з подругою.' },
  { q: 'Mluvil jsem s ___. (šéf)', a: 'šéfem', o: ['šéf', 'šéfa', 'šéfovi'], ru: 'Я говорив з начальником.' },
  { q: 'Půjdeš se ___?', a: 'mnou', o: ['mě', 'mi', 'já'], ru: 'Підеш зі мною?' },
  { q: 'Auto je před ___. (dům)', a: 'domem', o: ['dům', 'domu', 'domě'], ru: 'Машина перед будинком.' },
  { t: 'w', q: 'Jedu ___. (autobus)', a: 'autobusem', ru: 'Я їду автобусом.' },
  { t: 'w', q: 'Jedeme ___. (vlak)', a: 'vlakem', ru: 'Ми їдемо потягом.' },
  { t: 'o', ru: 'Я йду з другом у кіно.', a: 'Jdu s kamarádem do kina.' },
]},

{ id: 'budouci', level: 'A2', title: 'Майбутній час', short: 'budu dělat / udělám / půjdu',
theory: `
<h3>1. Недоконаний вид: budu + інфінітив</h3>
${tb(['', 'бути (майб.)', 'Приклад'], [['já', 'budu', 'budu pracovat'], ['ty', 'budeš', 'budeš spát'], ['on', 'bude', 'bude pršet'], ['my', 'budeme', 'budeme čekat'], ['vy', 'budete', 'budete doma'], ['oni', 'budou', 'budou jíst']])}
<p>Як українське «буду працювати». (Форми на кшталт «працюватиму» в чеській немає.)</p>
<h3>2. Доконаний вид: форма теперішнього = майбутнє</h3>
<p><i>Zavolám ti</i> — я тобі подзвоню. <i>Napíšu</i> — напишу. <i>Koupím</i> — куплю. Точно як в українській!</p>
<div class="warn">Не можна змішувати: «budu zavolat» — помилка (українською теж не скажеш «буду подзвонити»).</div>
<h3>3. Дієслова руху: по-</h3>
<p><i>jít → půjdu</i> (піду), <i>jet → pojedu</i> (поїду), <i>letět → poletím</i> (полечу).</p>`,
ex: [
  { q: 'Zítra ___ pracovat.', a: 'budu', o: ['jsem', 'bych', 'budou'], ru: 'Завтра я буду працювати.' },
  { q: 'Co ___ dělat o víkendu?', a: 'budeš', o: ['bude', 'budu', 'jsi'], ru: 'Що ти будеш робити на вихідних?' },
  { q: 'Zítra ___ do Brna. (я поїду)', a: 'pojedu', o: ['budu jet', 'jedu', 'jel'], ru: 'Завтра я поїду в Брно.', e: 'Майбутнє від <b>jet</b> — <b>pojedu</b>.' },
  { q: 'Večer ti ___. (подзвоню)', a: 'zavolám', o: ['budu zavolat', 'zavolal', 'volám'], ru: 'Увечері я тобі подзвоню.', e: 'Доконаний вид + форма теперішнього = майбутнє.' },
  { q: 'Zítra ___ hezky.', a: 'bude', o: ['je', 'budu', 'byl'], ru: 'Завтра буде гарна погода.' },
  { q: 'Kdy ___? (ви прийдете)', a: 'přijdete', o: ['budete přijít', 'přišli', 'jdete'], ru: 'Коли ви прийдете?' },
  { q: 'Zítra ___ doma.', a: 'budeme', o: ['jsme', 'budete', 'budou'], ru: 'Завтра ми будемо вдома.' },
  { t: 'w', q: 'Zítra ___ do práce. (я піду)', a: 'půjdu', ru: 'Завтра я піду на роботу.' },
  { t: 'o', ru: 'Завтра буде дощ.', a: 'Zítra bude pršet.' },
]},

{ id: 'vid', level: 'A2', title: 'Вид дієслова', short: 'dělat / udělat — як в українській',
theory: `
<p>Головна радість для українців: вид працює <b>так само, як в українській</b>. Недоконаний — процес, повторення. Доконаний — результат, одна завершена дія.</p>
${tb(['Недок.', 'Док.', 'Переклад'], [['dělat', 'udělat', '!робити / зробити'], ['psát', 'napsat', '!писати / написати'], ['platit', 'zaplatit', '!платити / заплатити'], ['volat', 'zavolat', '!дзвонити / подзвонити'], ['kupovat', 'koupit', '!купувати / купити'], ['dávat', 'dát', '!давати / дати'], ['brát', 'vzít', '!брати / взяти'], ['říkat', 'říct', '!казати / сказати']])}
<p>Доконаний вид зазвичай утворюється <b>префіксом</b> (u-, na-, za-, při-, vy-, po-) або <b>зміною суфікса</b> (kupovat / koupit).</p>
<div class="note"><i>Každý den volám mámě</i> — Щодня дзвоню мамі (недок.).<br><i>Včera jsem zavolal mámě</i> — Учора я подзвонив мамі (док.).</div>`,
ex: [
  { q: 'Každý den ___ kávu.', a: 'piju', o: ['vypiju', 'vypil', 'napiju'], ru: 'Щодня я п’ю каву.', e: 'Повторювана дія → недоконаний вид.' },
  { q: 'Už jsem to ___. (зробив)', a: 'udělal', o: ['dělal', 'dělám', 'udělat'], ru: 'Я вже це зробив.' },
  { q: 'Celý den jsem ___ e-maily. (писав)', a: 'psal', o: ['napsal', 'napíšu', 'psát'], ru: 'Цілий день я писав листи.' },
  { q: 'Zítra ti to ___. (надішлю)', a: 'pošlu', o: ['posílám', 'poslal', 'posílat'], ru: 'Завтра я тобі це надішлю.' },
  { q: 'Často ___ mámě. (дзвоню)', a: 'volám', o: ['zavolám', 'zavolal', 'zavolat'], ru: 'Я часто дзвоню мамі.' },
  { q: 'Počkej, hned to ___. (куплю)', a: 'koupím', o: ['kupuju', 'kupoval', 'koupit'], ru: 'Зачекай, зараз куплю.' },
  { t: 'w', q: 'Доконаний вид від «platit»:', a: 'zaplatit' },
  { t: 'w', q: 'Доконаний вид від «psát»:', a: 'napsat' },
  { t: 'w', q: 'Недоконаний вид від «dát»:', a: 'dávat' },
]},

{ id: 'se_si', level: 'A2', title: 'Зворотні se і si', short: 'jmenuju se, dám si',
theory: `
<p>Українське <b>-ся</b> в чеській — окреме слово <i>se</i>. А ще є <i>si</i> = «собі».</p>
${tb(['З se', '', 'З si', ''], [['jmenovat se', '!називатися', 'dát si', '!взяти собі (їжу)'], ['učit se', '!вчитися', 'koupit si', '!купити собі'], ['bát se', '!боятися', 'myslet si', '!думати, вважати'], ['dívat se', '!дивитися', 'sednout si', '!сісти'], ['ptát se', '!питати', 'pamatovat si', '!пам’ятати'], ['líbit se', '!подобатися', 'odpočinout si', '!відпочити']])}
<div class="note"><i>se/si</i> стоять на <b>другому місці</b>: <i>Jak se jmenuješ?</i> <i>Zítra se uvidíme.</i> <i>Dám si pivo.</i></div>
<p>Неозначено-особове з <i>se</i>: <i>Tady se nekouří</i> — тут не курять. <i>Jak se to řekne česky?</i> — Як це сказати чеською?</p>
<p>У минулому часі <i>jsi + se = ses</i>: <i>Jak ses měl?</i> — Як ти провів час?</p>`,
ex: [
  { q: 'Jak ___ jmenuješ?', a: 'se', o: ['si', 'sebe', 'jsi'], ru: 'Як тебе звати?' },
  { q: 'Dám ___ pivo.', a: 'si', o: ['se', 'sebe', 'sobě'], ru: 'Я візьму пиво.' },
  { q: 'Učím ___ česky.', a: 'se', o: ['si', 'sebe', 'mě'], ru: 'Я вчу чеську.' },
  { q: 'Myslím ___, že máš pravdu.', a: 'si', o: ['se', 'že', 'mě'], ru: 'Я думаю, що ти маєш рацію.' },
  { q: 'Sedněte ___, prosím.', a: 'si', o: ['se', 'sebe', 'vás'], ru: 'Сідайте, будь ласка.' },
  { q: 'Bojím ___ psů.', a: 'se', o: ['si', 'sebe', 'mě'], ru: 'Я боюся собак.' },
  { q: 'Jak ___ to řekne česky?', a: 'se', o: ['si', 'jsi', 'je'], ru: 'Як це сказати чеською?' },
  { q: 'Koupím ___ nový telefon.', a: 'si', o: ['se', 'sebe', 'mi'], ru: 'Я куплю собі новий телефон.' },
  { t: 'o', ru: 'Я дивлюся телевізор.', a: 'Dívám se na televizi.' },
  { t: 'o', ru: 'Як тебе звати?', a: 'Jak se jmenuješ?' },
]},

{ id: 'imperativ', level: 'A2', title: 'Наказовий спосіб', short: 'Počkej! Mluvte pomalu!',
theory: `
<p>Утворюється від форми <b>«вони»</b> теперішнього часу, відкидаємо закінчення. Звучить дуже схоже на українську: <i>čekej / čekejte</i> = чекай / чекайте.</p>
${tb(['Вони', 'Ти!', 'Ви!'], [['dělají', 'dělej', 'dělejte'], ['čekají', 'čekej', 'čekejte'], ['mluví', 'mluv', 'mluvte'], ['pracujou', 'pracuj', 'pracujte'], ['píšou', 'piš', 'pište'], ['zavřou', 'zavři', 'zavřete']])}
<h3>Неправильні — дуже часті</h3>
${tb(['Інф.', 'Ти!', 'Ви!'], [['být', 'buď', 'buďte'], ['jít (іти сюди)', 'pojď', 'pojďte'], ['jít (іти геть)', 'jdi', 'jděte'], ['dát', 'dej', 'dejte'], ['jíst', 'jez', 'jezte'], ['vzít', 'vezmi', 'vezměte'], ['posadit se', 'posaď se', 'posaďte se']])}
<div class="note">Ви часто це чутимете: <i>Počkejte!</i> (Зачекайте!), <i>Pojďte dál!</i> (Проходьте!), <i>Podepište tady.</i> (Підпишіть тут.), <i>Ukažte mi to.</i> (Покажіть.)</div>`,
ex: [
  { q: '___ pomalu, prosím! (vy, mluvit)', a: 'Mluvte', o: ['Mluvíte', 'Mluv', 'Mluvit'], ru: 'Говоріть повільно, будь ласка!' },
  { q: '___ chvilku! (ty, počkat)', a: 'Počkej', o: ['Počkejte', 'Počkáš', 'Počkat'], ru: 'Зачекай хвилинку!' },
  { q: '___ sem! (ty, іди сюди)', a: 'Pojď', o: ['Pojďte', 'Jdeš', 'Jít'], ru: 'Іди сюди!' },
  { q: '___ to tady. (vy, podepsat)', a: 'Podepište', o: ['Podepíšete', 'Podepiš', 'Podepsat'], ru: 'Підпишіть тут.' },
  { q: '___ dveře, prosím. (vy, zavřít)', a: 'Zavřete', o: ['Zavřít', 'Zavřeš', 'Zavři'], ru: 'Зачиніть двері, будь ласка.' },
  { q: '___ klíče! (ty, не забудь)', a: 'Nezapomeň', o: ['Nezapomínáš', 'Nezapomenout', 'Nezapomněl'], ru: 'Не забудь ключі!' },
  { q: '___ klidný! (ty, бути)', a: 'Buď', o: ['Jsi', 'Být', 'Budeš'], ru: 'Будь спокійний!' },
  { t: 'w', q: '___ mi to, prosím. (vy, dát)', a: 'Dejte', ru: 'Дайте мені це, будь ласка.' },
  { t: 'w', q: '___ dál! (vy, проходьте)', a: 'Pojďte', ru: 'Проходьте!' },
]},

{ id: 'mnozne', level: 'A2', title: 'Множина', short: 'stoly, ženy, města, studenti',
theory: `
${tb(['Тип', 'Одн.', 'Мн.'], [['!ч.р. неістота → -y', 'rohlík', 'rohlíky'], ['!ч.р. м’який → -e', 'klíč', 'klíče'], ['!ч.р. істота → -i', 'student', 'studenti'], ['!ч.р. істота → -ové', 'syn', 'synové'], ['!ж.р. -a → -y', 'žena', 'ženy'], ['!ж.р. -e → -e', 'židle', 'židle'], ['!с.р. -o → -a', 'město', 'města'], ['!с.р. -í → -í', 'náměstí', 'náměstí']])}
<p>У ч.р. істот перед <b>-i</b> чергування: <i>kluk → kluci</i>, <i>Čech → Češi</i>, <i>bratr → bratři</i> (як укр. «друг → друзі»).</p>
<h3>Особливі</h3>
<p><i>dítě → děti</i>, <i>člověk → lidé</i> (розм. <i>lidi</i>), <i>oko → oči</i>, <i>ucho → uši</i>, <i>ruka → ruce</i> — як «очі, вуха».</p>
<h3>Прикметники в множині</h3>
<p>Ч.р. істоти: <b>-í</b> (<i>noví studenti</i>). С.р.: <b>-á</b> (<i>nová auta</i>). Решта: <b>-é</b> (<i>nové knihy, nové stoly</i>).</p>
<div class="note">У розмові майже завжди <b>-ý</b> для всього: <i>nový auta, nový lidi</i>. Це нормально, але на письмі — за правилами.</div>`,
ex: [
  { q: 'Dva ___, prosím. (rohlík)', a: 'rohlíky', o: ['rohlíků', 'rohlík', 'rohlíka'], ru: 'Два рогалики, будь ласка.' },
  { q: 'Ta ___ jsou drahá. (auto)', a: 'auta', o: ['auty', 'auto', 'aute'], ru: 'Ці машини дорогі.' },
  { q: 'Kde jsou ___? (klíč)', a: 'klíče', o: ['klíčy', 'klíčů', 'klíč'], ru: 'Де ключі?' },
  { q: 'Mám dvě ___. (dítě)', a: 'děti', o: ['dítě', 'dítěta', 'dětí'], ru: 'Я маю двох дітей.' },
  { q: 'To jsou moje ___. (kamarádka)', a: 'kamarádky', o: ['kamarádka', 'kamarádek', 'kamarádku'], ru: 'Це мої подруги.' },
  { q: 'Ve třídě jsou noví ___. (student)', a: 'studenti', o: ['studentů', 'student', 'studentem'], ru: 'У класі нові студенти.' },
  { q: 'Kluci jsou ___. (unavený, книжно)', a: 'unavení', o: ['unavené', 'unavená', 'unaveného'], ru: 'Хлопці втомилися.', e: 'Ч.р. істоти в мн. → <b>-í</b>. У розмові скажуть «unavený».' },
  { t: 'w', q: 'jedno město → dvě ___', a: 'města' },
  { t: 'w', q: 'jedna židle → dvě ___', a: 'židle' },
  { t: 'w', q: 'jeden člověk → dva ___', a: 'lidé|lidi' },
]},

{ id: 'slovosled', level: 'A2', title: 'Порядок слів: друге місце', short: 'Včera jsem si to koupil',
theory: `
<p>У чеській порядок слів вільний, <b>крім одного залізного правила</b>: короткі ненаголошені слова (клітики) стоять на <b>другому місці</b> в реченні. В українській такого правила немає — тут треба звикнути.</p>
<p>Клітики: <i>jsem, jsi, jsme, jste</i> (у мин. часі), <i>bych, bys, by</i>, <i>se, si</i>, <i>mi, ti, mu</i>, <i>mě, tě, ho</i>, <i>to</i>.</p>
<h3>Якщо їх кілька — суворий порядок:</h3>
${tb(['1', '2', '3', '4'], [['jsem / bych', 'se / si', 'mi / ti / mu', 'ho / to']])}
<p><i>Včera <b>jsem si to</b> koupil.</i> — Учора я це собі купив.<br><i>Dal <b>jsem mu ho</b>.</i> — Я дав його йому.<br><i>Líbí <b>se mi to</b>.</i> — Мені це подобається.</p>
<div class="warn">«Перше місце» — це перше <b>слово або словосполучення</b>: <i>Můj starší bratr <b>se</b> jmenuje Pavel.</i></div>`,
ex: [
  { t: 'o', ru: 'Учора я це собі купив.', a: 'Včera jsem si to koupil.' },
  { t: 'o', ru: 'Мені це подобається.', a: 'Líbí se mi to.' },
  { t: 'o', ru: 'Я тобі це дав.', a: 'Dal jsem ti to.' },
  { t: 'o', ru: 'Як його звати?', a: 'Jak se jmenuje?' },
  { q: 'Який порядок правильний?', a: 'Zítra se uvidíme.', o: ['Zítra uvidíme se.', 'Se zítra uvidíme.', 'Zítra uvidíme my se.'] },
  { q: 'Який порядок правильний?', a: 'Ráno jsem se učil.', o: ['Ráno se jsem učil.', 'Ráno učil jsem se.', 'Jsem se ráno učil.'] },
  { q: 'Який порядок правильний?', a: 'Dal bych si pivo.', o: ['Dal si bych pivo.', 'Bych si dal pivo.', 'Dal pivo si bych.'] },
  { t: 'o', ru: 'Я його не знаю.', a: 'Neznám ho.' },
]},

{ id: 'vokativ', level: 'A2', title: 'Кличний відмінок', short: 'pane Nováku, Petře, Jano',
theory: `
<p>Українцям пощастило: <b>кличний відмінок є і в українській</b>, і працює він так само! <i>pane Nováku</i> = пане Новаку, <i>Petře</i> = Петре, <i>Jano</i> = Яно. Без нього чеська звучить неприродно, особливо з <i>pane</i>.</p>
${tb(['Наз. в.', 'Звертання', 'Правило'], [['pan', 'pane', '!ч.р. → -e (пане)'], ['Petr', 'Petře', '!r → ř (Петре)'], ['Pavel', 'Pavle', '!випадне e (Павле)'], ['Novák', 'pane Nováku', '!після k, h, ch → -u (Новаку)'], ['doktor', 'pane doktore', '!→ -e (докторе)'], ['Tomáš', 'Tomáši', '!після м’яких → -i'], ['Jana', 'Jano', '!ж.р. -a → -o (Яно)'], ['paní Nováková', 'paní Nováková', '!-ová не змінюється']])}
<div class="note">Ввічливо до лікаря: <i>pane doktore / paní doktorko</i>. До незнайомого чоловіка: просто <i>pane</i> — «Promiňte, pane…».</div>
<p>Лагідно: <i>mami, tati, babi</i> (мамо, тату, бабусю).</p>`,
ex: [
  { q: 'Dobrý den, pane ___! (Novák)', a: 'Nováku', o: ['Novák', 'Nováka', 'Novákovi'] },
  { q: 'Ahoj, ___! (Jana)', a: 'Jano', o: ['Jana', 'Janu', 'Jany'] },
  { q: '___, pojď sem! (Petr)', a: 'Petře', o: ['Petr', 'Petra', 'Petru'] },
  { q: 'Děkuju, pane ___. (doktor)', a: 'doktore', o: ['doktor', 'doktora', 'doktoru'] },
  { q: 'Dobrý den, paní ___. (Svobodová)', a: 'Svobodová', o: ['Svobodovo', 'Svobodové', 'Svobodovou'], e: 'Прізвища на -ová у звертанні не змінюються.' },
  { q: 'Ahoj, ___! (Tomáš)', a: 'Tomáši', o: ['Tomáš', 'Tomáše', 'Tomášu'] },
  { q: 'Ahoj, ___! (Pavel)', a: 'Pavle', o: ['Pavel', 'Pavla', 'Pavele'] },
]},

{ id: 'obecna', level: 'A2', title: 'Розмовна чеська', short: 'Чому ви не розумієте чехів',
theory: `
<div class="note">На вулиці, на роботі й удома чехи (особливо в Празі та Чехії) говорять <b>obecná čeština</b> — «загальною чеською». Вона помітно відрізняється від підручника. Якщо розумієте ці 8 правил — розуміння мовлення різко зросте.</div>
${tb(['Правило', 'Підручник', 'Вулиця'], [['!1. ý → ej', 'dobrý, být, týden', 'dobrej, bejt, tejden'], ['!2. é → ý/í', 'dobré pivo, mléko, polévka', 'dobrý pivo, mlíko, polívka'], ['!3. o- → vo-', 'okno, on, oba', 'vokno, von, voba'], ['!4. jsem → sem', 'jsem, jsi, jsme, jste', 'sem, seš, sme, ste'], ['!5. -l випадає', 'řekl, mohl, přinesl', 'řek, moh, přines'], ['!6. ор. мн. -ma', 's kamarády, s lidmi', 's kamarádama, s lidma'], ['!7. прикм. мн. -ý', 'noví lidé, dobré knihy', 'nový lidi, dobrý knihy'], ['!8. -ají → -aj', 'dělají, umějí', 'dělaj, uměj']])}
<h3>Слова-паразити (їх багато!)</h3>
<p><i>no</i> — ну / так (часто означає «так»!), <i>jako</i> — типу, <i>prostě</i> — просто, <i>teda</i> — тобто / ну, <i>hele</i> — слухай, <i>víš</i> — знаєш, <i>fakt</i> — реально.</p>
<h3>Відповіді</h3>
<p><i>Jak se máš? — Dobrý.</i> (= нормально). <i>Jo, jasně.</i> (Так, звісно.) <i>V pohodě.</i> (Усе ок.) <i>Nevadí.</i> (Нічого страшного.)</p>
<div class="warn">Самі говоріть стандартною чеською — це завжди правильно й ввічливо. А розмовна потрібна, щоб <b>розуміти</b>.</div>
<p>У Моравії (Брно, Острава) говорять ближче до книжної, але є свої слова: у Брно трамвай = <i>šalina</i>.</p>`,
ex: [
  { q: 'Що означає «Sem doma»?', a: 'Я вдома', o: ['Тут удома', 'Іди додому', 'Сім будинків'] },
  { q: 'Стандартна форма слова «vokno»:', a: 'okno', o: ['voko', 'vokna', 'okénko'] },
  { q: '«Kde seš?» означає…', a: 'Де ти?', o: ['Де сісти?', 'Де сім?', 'Де сидиш?'] },
  { q: 'Як на вулиці скажуть «mléko»?', a: 'mlíko', o: ['mlejko', 'mlako', 'mlíčko'] },
  { q: '«Řek mi to» по-книжному:', a: 'Řekl mi to', o: ['Řekni mi to', 'Řeknu mi to', 'Řeka mi to'] },
  { q: '«To je dobrý pivo» по-книжному:', a: 'To je dobré pivo', o: ['To je dobrá pivo', 'To jsou dobrá piva', 'To je dobrej pivo'] },
  { q: 'Що зазвичай означає «No.» у відповідь?', a: 'Так', o: ['Ні', 'Не знаю', 'Ну то й що'] },
  { q: '«Nekecej!» означає…', a: 'Та ну! Не бреши!', o: ['Не кури!', 'Не кричи!', 'Не кашляй!'] },
  { q: '«Jak se máš? — Dobrý.» Відповідь означає…', a: 'Нормально', o: ['Добрий', 'Гарна людина', 'Ласкаво просимо'] },
  { q: '«Von je fakt dobrej» означає…', a: 'Він справді хороший', o: ['Он там гарний факт', 'Він робить добро', 'Це гарний факт'] },
]},

/* ============================ B1 ============================ */
{ id: 'kondicional', level: 'B1', title: 'Умовний спосіб', short: 'bych, bys, by…; kdyby, aby',
theory: `
<p>Аналог українського «б/би»: <b>-l форма + bych/bys/by…</b> Але «би» в чеській <b>змінюється за особами</b>:</p>
${tb(['', 'би', 'Приклад'], [['já', 'bych', 'dělal bych'], ['ty', 'bys', 'dělal bys'], ['on/ona', 'by', 'dělal by'], ['my', 'bychom', 'dělali bychom'], ['vy', 'byste', 'dělali byste'], ['oni', 'by', 'dělali by']])}
<p>У розмові замість <i>bychom</i> часто кажуть <i>bysme</i>.</p>
<h3>Ввічливість</h3>
<p><i>Chtěl bych…</i> (Я хотів би), <i>Mohl byste…?</i> (Чи не могли б ви…?), <i>Dal bych si…</i> (Я б узяв…).</p>
<h3>kdyby = якби</h3>
<p><i>kdyby</i> теж змінюється: <i>kdybych, kdybys, kdyby, kdybychom, kdybyste, kdyby</i>.<br><i>Kdybych měl čas, šel bych s tebou.</i> — Якби я мав час, я б пішов з тобою.</p>
<h3>aby = щоб</h3>
<p><i>abych, abys, aby, abychom, abyste, aby</i>: <i>Řekl mi, abych počkal.</i> — Він сказав мені, щоб я почекав.</p>`,
ex: [
  { q: 'Chtěl ___ kávu. (я)', a: 'bych', o: ['bys', 'by', 'bychom'], ru: 'Я хотів би каву.' },
  { q: 'Mohl ___ mi pomoct? (ти)', a: 'bys', o: ['bych', 'by', 'byste'], ru: 'Ти не міг би мені допомогти?' },
  { q: 'Mohli ___ zavřít okno? (ви)', a: 'byste', o: ['bychom', 'bys', 'by'], ru: 'Чи не могли б ви зачинити вікно?' },
  { q: '___ měl čas, šel bych s tebou.', a: 'Kdybych', o: ['Když', 'Kdyby', 'Jestli'], ru: 'Якби я мав час, я б пішов з тобою.' },
  { q: 'Rádi ___ jeli k moři. (ми)', a: 'bychom', o: ['byste', 'bych', 'by'], ru: 'Ми б із задоволенням поїхали на море.' },
  { q: 'Řekl mi, ___ počkal.', a: 'abych', o: ['že', 'bych', 'aby'], ru: 'Він сказав мені, щоб я почекав.' },
  { q: 'Co ___ mi doporučil? (ви, ввічливо)', a: 'byste', o: ['bys', 'by', 'bych'], ru: 'Що б ви мені порадили?' },
  { t: 'w', q: 'Chtěla ___ se objednat. (я)', a: 'bych', ru: 'Я хотіла б записатися.' },
  { t: 'o', ru: 'Я б узяв пиво.', a: 'Dal bych si pivo.' },
  { t: 'o', ru: 'Чи не могли б ви мені допомогти?', a: 'Mohl byste mi pomoct?' },
]},

{ id: 'ktery', level: 'B1', title: 'Складні речення', short: 'který, že, aby, jestli',
theory: `
<h3>který / která / které — котрий, який</h3>
<p>Узгоджується за родом із тим, до чого належить, а відмінок бере зі своєї частини: <i>To je muž, <b>který</b> tady bydlí.</i> <i>Kde je ta kniha, <b>kterou</b> jsem ti dal?</i> (книжку — знах. в.)</p>
${tb(['Відмінок', 'Ч.р.', 'Ж.р.', 'С.р.'], [['!Наз.', 'který', 'která', 'které'], ['!Род.', 'kterého', 'které', 'kterého'], ['!Дав.', 'kterému', 'které', 'kterému'], ['!Знах.', 'kterého / který', 'kterou', 'které'], ['!Місц.', 'o kterém', 'o které', 'o kterém'], ['!Ор.', 's kterým', 's kterou', 's kterým']])}
<h3>že — що (сполучник)</h3>
<p><i>Myslím, že máš pravdu.</i> <i>Vím, že je to těžké.</i> Перед сполучниками завжди <b>кома</b>.</p>
<h3>jestli — чи</h3>
<p><i>Nevím, jestli přijde.</i> — Не знаю, чи він прийде. <i>Zeptám se, jestli mají otevřeno.</i></p>
<h3>aby — щоб</h3>
<p><i>Učím se česky, abych rozuměl lidem.</i> — Вчу чеську, щоб розуміти людей.</p>`,
ex: [
  { q: 'To je muž, ___ tady bydlí.', a: 'který', o: ['která', 'které', 'že'], ru: 'Це чоловік, який тут живе.' },
  { q: 'Kde je ta kniha, ___ jsem ti dal?', a: 'kterou', o: ['která', 'který', 'kterého'], ru: 'Де книжка, яку я тобі дав?', e: 'Книжку (знах. в.) → <b>kterou</b>.' },
  { q: 'Myslím, ___ máš pravdu.', a: 'že', o: ['aby', 'jestli', 'který'], ru: 'Я думаю, що ти маєш рацію.' },
  { q: 'Nevím, ___ přijde.', a: 'jestli', o: ['že', 'aby', 'který'], ru: 'Не знаю, чи він прийде.' },
  { q: 'Učím se česky, ___ rozuměl lidem.', a: 'abych', o: ['že', 'protože', 'jestli'], ru: 'Я вчу чеську, щоб розуміти людей.' },
  { q: 'Auto, ___ stojí venku, je moje.', a: 'které', o: ['který', 'která', 'kterou'], ru: 'Машина, яка стоїть надворі, моя.' },
  { q: 'To je kamarádka, ___ jsem ti říkal.', a: 'o které', o: ['která', 'kterou', 'o který'], ru: 'Це подруга, про яку я тобі казав.' },
  { t: 'o', ru: 'Я знаю, що це складно.', a: 'Vím, že je to těžké.' },
  { t: 'o', ru: 'Спитай, чи в них відчинено.', a: 'Zeptej se, jestli mají otevřeno.' },
]},

{ id: 'stupnovani', level: 'B1', title: 'Ступені порівняння', short: 'větší, lepší, nejlepší',
theory: `
<h3>Вищий ступінь: -ejší / -ší</h3>
${tb(['Прикм.', 'Вищ.', 'Найвищ.'], [['rychlý', 'rychlejší', 'nejrychlejší'], ['levný', 'levnější', 'nejlevnější'], ['mladý', 'mladší', 'nejmladší'], ['starý', 'starší', 'nejstarší'], ['drahý', 'dražší', 'nejdražší']])}
<h3>Неправильні</h3>
${tb(['Прикм.', 'Вищ.', 'Найвищ.'], [['dobrý', 'lepší', 'nejlepší'], ['špatný', 'horší', 'nejhorší'], ['velký', 'větší', 'největší'], ['malý', 'menší', 'nejmenší'], ['dlouhý', 'delší', 'nejdelší']])}
<p>Найвищий ступінь = <b>nej-</b> + вищий — точно як українське <b>най-</b>: <i>nejlepší</i> = найкращий. «Ніж» = <i>než</i>: <i>Praha je větší než Brno.</i></p>
<h3>Прислівники</h3>
<p><i>rychle → rychleji</i>, <i>pomalu → pomaleji</i>, <i>dobře → lépe / líp</i>, <i>špatně → hůř</i>, <i>hodně → víc</i>, <i>málo → míň / méně</i>.</p>`,
ex: [
  { q: 'Praha je ___ než Brno.', a: 'větší', o: ['velkější', 'vícší', 'velký'], ru: 'Прага більша, ніж Брно.' },
  { q: 'Tohle pivo je ___. (краще)', a: 'lepší', o: ['dobřejší', 'dobrější', 'nejlepší'], ru: 'Це пиво краще.' },
  { q: 'Můj bratr je ___ než já.', a: 'mladší', o: ['mladější', 'mladý', 'nejmladší'], ru: 'Мій брат молодший за мене.' },
  { q: 'To je ___ restaurace ve městě.', a: 'nejlepší', o: ['lepší', 'nejdobrší', 'nejdobrá'], ru: 'Це найкращий ресторан у місті.' },
  { q: 'Tramvaj je ___ než autobus.', a: 'rychlejší', o: ['rychlší', 'rychlý', 'nejrychlý'], ru: 'Трамвай швидший за автобус.' },
  { q: 'Mluvte ___, prosím. (повільніше)', a: 'pomaleji', o: ['pomalejší', 'pomalý', 'pomalu'], ru: 'Говоріть повільніше, будь ласка.' },
  { q: 'Je to ___ než minule. (дорожче)', a: 'dražší', o: ['drahější', 'drahší', 'dražejší'], ru: 'Це дорожче, ніж минулого разу.' },
  { t: 'w', q: 'Вищий ступінь від «levný»:', a: 'levnější' },
  { t: 'w', q: 'Dnes se mám ___ než včera. (краще)', a: 'lépe|líp', ru: 'Сьогодні мені краще, ніж учора.' },
]},

{ id: 'pady', level: 'B1', title: 'Усі 7 відмінків: шпаргалка', short: 'Зведена таблиця',
theory: `
<p>У чеській 7 відмінків — <b>стільки ж, скільки в українській</b>, включно з кличним. Але порядок інший: чехи їх нумерують («1. pád», «4. pád»), і місцевий з орудним стоять після кличного.</p>
${tb(['№', 'Питання', 'Прийменники'], [['!1. nominativ', '!хто? що?', '!—'], ['!2. genitiv', '!кого? чого?', '!do, z, od, u, bez, vedle'], ['!3. dativ', '!кому? чому?', '!k, díky, kvůli, proti'], ['!4. akuzativ', '!кого? що?', '!na (куди), pro, za, přes'], ['!5. vokativ', '!звертання', '!—'], ['!6. lokál', '!на кому? де?', '!v, na (де), o, po, při'], ['!7. instrumentál', '!ким? чим?', '!s, před, za, nad, pod, mezi']])}
<h3>Зразки в однині</h3>
${tb(['', 'pán', 'hrad', 'žena', 'město'], [['!1', 'pán', 'hrad', 'žena', 'město'], ['!2', 'pána', 'hradu', 'ženy', 'města'], ['!3', 'pánovi', 'hradu', 'ženě', 'městu'], ['!4', 'pána', 'hrad', 'ženu', 'město'], ['!5', 'pane', 'hrade', 'ženo', 'město'], ['!6', 'pánovi', 'hradě', 'ženě', 'městě'], ['!7', 'pánem', 'hradem', 'ženou', 'městem']])}
<div class="note">Порада: не зубріть таблиці. Вчіть <b>готові фрази</b> — <i>do práce, v práci, z práce, s kamarádem</i> — і відмінки «стануть на місце» самі.</div>`,
ex: [
  { q: 'Який відмінок у «s kamarádem»?', a: '7 — орудний', o: ['2 — родовий', '4 — знахідний', '6 — місцевий'] },
  { q: 'Який відмінок у «do práce»?', a: '2 — родовий', o: ['3 — давальний', '4 — знахідний', '6 — місцевий'] },
  { q: 'Який відмінок у «v Praze»?', a: '6 — місцевий', o: ['2 — родовий', '3 — давальний', '7 — орудний'] },
  { q: 'Який відмінок у «Chci kávu»?', a: '4 — знахідний', o: ['1 — називний', '2 — родовий', '7 — орудний'] },
  { q: 'Який відмінок у «k lékaři»?', a: '3 — давальний', o: ['2 — родовий', '6 — місцевий', '4 — знахідний'] },
  { q: 'Який відмінок у «Pane Nováku!»?', a: '5 — кличний', o: ['1 — називний', '3 — давальний', '7 — орудний'] },
]},
);
})();
