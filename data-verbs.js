/* ============================================================
   Базові дієслова A1–B2: 171 дієслово в 10 часах і способах.
   Рядок: інфінітив | переклад | рівень | приклад | переклад | приклад | переклад
   Форми будує baseConjugate(); звіряє їх tests/verbs.test.js
============================================================ */
/* [présent (6 форм), participe passé, основа futur, subjonctif: основа je / основа nous або 6 форм, impératif] */
const VERB_MODELS = {
  être: {p: 'suis es est sommes êtes sont', pp: 'été', f: 'ser', s: 'sois sois soit soyons soyez soient', imp: 'sois soyons soyez', i: 'ét'},
  avoir: {p: 'ai as a avons avez ont', pp: 'eu', f: 'aur', s: 'aie aies ait ayons ayez aient', imp: 'aie ayons ayez'},
  aller: {p: 'vais vas va allons allez vont', pp: 'allé', f: 'ir', s: 'aille ailles aille allions alliez aillent', imp: 'va allons allez'},
  faire: {p: 'fais fais fait faisons faites font', pp: 'fait', f: 'fer', s: 'fasse fasses fasse fassions fassiez fassent'},
  dire: {p: 'dis dis dit disons dites disent', pp: 'dit'},
  interdire: {p: 'interdis interdis interdit interdisons interdisez interdisent', pp: 'interdit'},
  pouvoir: {p: 'peux peux peut pouvons pouvez peuvent', pp: 'pu', f: 'pourr', s: 'puisse puisses puisse puissions puissiez puissent', imp: ''},
  vouloir: {p: 'veux veux veut voulons voulez veulent', pp: 'voulu', f: 'voudr', s: 'veuille veuilles veuille voulions vouliez veuillent', imp: 'veuille voulons veuillez'},
  devoir: {p: 'dois dois doit devons devez doivent', pp: 'dû', f: 'devr', imp: ''},
  savoir: {p: 'sais sais sait savons savez savent', pp: 'su', f: 'saur', s: 'sache saches sache sachions sachiez sachent', imp: 'sache sachons sachez'},
  voir: {p: 'vois vois voit voyons voyez voient', pp: 'vu', f: 'verr'},
  prévoir: {p: 'prévois prévois prévoit prévoyons prévoyez prévoient', pp: 'prévu'},
  venir: {p: 'viens viens vient venons venez viennent', pp: 'venu', f: 'viendr'},
  tenir: {p: 'tiens tiens tient tenons tenez tiennent', pp: 'tenu', f: 'tiendr'},
  prendre: {p: 'prends prends prend prenons prenez prennent', pp: 'pris'},
  mettre: {p: 'mets mets met mettons mettez mettent', pp: 'mis'},
  écrire: {p: 'écris écris écrit écrivons écrivez écrivent', pp: 'écrit'},
  crire: {p: 'cris cris crit crivons crivez crivent', pp: 'crit'},
  partir: {p: 'pars pars part partons partez partent', pp: 'parti'},
  sortir: {p: 'sors sors sort sortons sortez sortent', pp: 'sorti'},
  servir: {p: 'sers sers sert servons servez servent', pp: 'servi'},
  sentir: {p: 'sens sens sent sentons sentez sentent', pp: 'senti'},
  dormir: {p: 'dors dors dort dormons dormez dorment', pp: 'dormi'},
  courir: {p: 'cours cours court courons courez courent', pp: 'couru', f: 'courr'},
  mourir: {p: 'meurs meurs meurt mourons mourez meurent', pp: 'mort', f: 'mourr'},
  naître: {p: 'nais nais naît naissons naissez naissent', pp: 'né'},
  connaître: {p: 'connais connais connaît connaissons connaissez connaissent', pp: 'connu'},
  paraître: {p: 'parais parais paraît paraissons paraissez paraissent', pp: 'paru'},
  croire: {p: 'crois crois croit croyons croyez croient', pp: 'cru'},
  boire: {p: 'bois bois boit buvons buvez boivent', pp: 'bu'},
  vivre: {p: 'vis vis vit vivons vivez vivent', pp: 'vécu'},
  suivre: {p: 'suis suis suit suivons suivez suivent', pp: 'suivi'},
  recevoir: {p: 'reçois reçois reçoit recevons recevez reçoivent', pp: 'reçu', f: 'recevr'},
  lire: {p: 'lis lis lit lisons lisez lisent', pp: 'lu'},
  duire: {p: 'duis duis duit duisons duisez duisent', pp: 'duit'},
  construire: {p: 'construis construis construit construisons construisez construisent', pp: 'construit'},
  offrir: {p: 'offre offres offre offrons offrez offrent', pp: 'offert'},
  ouvrir: {p: 'ouvre ouvres ouvre ouvrons ouvrez ouvrent', pp: 'ouvert'},
  souffrir: {p: 'souffre souffres souffre souffrons souffrez souffrent', pp: 'souffert'},
  atteindre: {p: 'atteins atteins atteint atteignons atteignez atteignent', pp: 'atteint'},
  convaincre: {p: 'convaincs convaincs convainc convainquons convainquez convainquent', pp: 'convaincu'},
  inclure: {p: 'inclus inclus inclut incluons incluez incluent', pp: 'inclus'},
};
/* дієслова, що змінюються за зразком: зразок + префікс */
const VERB_LIKE = {
  devenir: 'venir', revenir: 'venir', parvenir: 'venir', intervenir: 'venir', maintenir: 'tenir', soutenir: 'tenir', appartenir: 'tenir',
  comprendre: 'prendre', apprendre: 'prendre', permettre: 'mettre', promettre: 'mettre', admettre: 'mettre', redire: 'dire',
  décrire: 'crire', inscrire: 'crire', conduire: 'duire', produire: 'duire', réduire: 'duire', couvrir: 'ouvrir', reconnaître: 'connaître', apparaître: 'paraître',
};
const VERB_FAMILIES = {
  venir: {verbs: ['venir', 'devenir', 'revenir', 'parvenir', 'intervenir'], note: 'viens · vient · viennent; майбутній: viendr-'},
  tenir: {verbs: ['tenir', 'maintenir', 'soutenir', 'appartenir'], note: 'як venir: tiens · tient · tiennent; майбутній: tiendr-'},
  prendre: {verbs: ['prendre', 'comprendre', 'apprendre'], note: 'prends · prend · prennent (подвоєна n лише в ils)'},
  mettre: {verbs: ['mettre', 'permettre', 'promettre', 'admettre'], note: 'mets · met · mettent; дієприкметник: mis'},
  dire: {verbs: ['dire', 'redire', 'interdire'], note: 'vous dites, vous redites, але vous interdisez'},
  écrire: {verbs: ['écrire', 'décrire', 'inscrire'], note: 'écris · écrit · écrivent; дієприкметник: écrit'},
  '-uire': {verbs: ['conduire', 'construire', 'produire', 'réduire'], note: 'conduis · conduit · conduisent; дієприкметник: conduit'},
  '-vrir / -frir': {verbs: ['ouvrir', 'couvrir', 'offrir', 'souffrir'], note: 'у présent як -er: j\'ouvre; дієприкметник на -ert: ouvert'},
  'partir / sortir': {verbs: ['partir', 'sortir', 'sentir', 'servir', 'dormir'], note: 'в однині зникає остання приголосна основи: je pars, je dors'},
  connaître: {verbs: ['connaître', 'reconnaître', 'apparaître', 'naître'], note: 'î лише перед t: il connaît'},
};
/* passé composé з être */
const WITH_ETRE = new Set('aller venir devenir revenir parvenir intervenir arriver partir rester entrer rentrer sortir monter descendre retourner tomber naître mourir apparaître'.split(' '));
const VERB_TENSES = ['présent', 'passé composé', 'imparfait', 'futur proche', 'futur simple', 'conditionnel présent', 'subjonctif présent', 'impératif', 'plus-que-parfait', 'conditionnel passé'];

const verbElide = s => /^[aeiouyhâàéèêëîïôœ]/i.test(s);
function verbStems(v){
  const like = VERB_LIKE[v], model = VERB_MODELS[like || v];
  if(model){
    const pre = like ? v.slice(0, v.length - like.length) : '', add = s => s && s.split(' ').map(x => pre + x).join(' ');
    return Object.fromEntries(Object.entries(model).map(([k, s]) => [k, add(s)]));
  }
  const st = v.slice(0, -2);
  if(v.endsWith('er')){
    let strong = st, soft = st, f = v;                       // strong: перед німою e; soft: перед a, o
    if(/c$/.test(st)) soft = st.slice(0, -1) + 'ç';
    if(/g$/.test(st)) soft = st + 'e';
    if(/^(appel|rappel|jet|rejet)$/.test(st)){ strong = st + st.slice(-1); f = strong + 'er'; }
    else if(/e[lmnprstv]$/.test(st)){ strong = st.replace(/e(.)$/, 'è$1'); f = strong + 'er'; }
    else if(/é[a-zç]{1,2}$/.test(st) && !/é[cgdt]?[aeiou]$/.test(st)) strong = st.replace(/é([a-zç]{1,2})$/, 'è$1');
    else if(/[uo]y$/.test(st)){ strong = st.slice(0, -1) + 'i'; f = strong + 'er'; }
    else if(/ay$/.test(st)){ strong = st.slice(0, -1) + 'i'; f = strong + 'er'; }
    if(v === 'envoyer') f = 'enverr';
    return {p: `${strong}e ${strong}es ${strong}e ${soft}ons ${st}ez ${strong}ent`, pp: st + 'é', f, s: `${strong}e ${strong}es ${strong}e ${st}ions ${st}iez ${strong}ent`, i: soft};
  }
  if(v.endsWith('ir')) return {p: `${st}is ${st}is ${st}it ${st}issons ${st}issez ${st}issent`, pp: st + 'i'};
  if(v.endsWith('re')) return {p: `${st}s ${st}s ${st}${st.endsWith('d') ? '' : 't'} ${st}ons ${st}ez ${st}ent`, pp: st + 'u'};
  throw new Error('no model: ' + v);
}
function baseConjugate(v){
  const m = verbStems(v), p = m.p.split(' '), nous = p[3].replace(/ons$/, ''), ils = p[5].replace(/ent$/, '');
  const PR = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  const say = (list, que) => list.map((f, i) => { const who = i === 0 && verbElide(f) ? "j'" + f : PR[i] + ' ' + f; return !que ? who : (/^i/.test(who) ? "qu'" : 'que ') + who; });
  const fut = m.f || v.replace(/e$/, ''), I = m.i || nous, soft = /[çe]$/.test(I) && v.endsWith('er') && I !== v.slice(0, -2) ? v.slice(0, -2) : I;
  const imparf = [I + 'ais', I + 'ais', I + 'ait', soft + 'ions', soft + 'iez', I + 'aient'], ends = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
  const subj = m.s ? m.s.split(' ') : [ils + 'e', ils + 'es', ils + 'e', nous + 'ions', nous + 'iez', ils + 'ent'];
  const etre = WITH_ETRE.has(v), done = etre ? [0, 1, 2].map(() => m.pp + '(e)').concat([0, 1, 2].map(() => m.pp + '(e)s')) : Array(6).fill(m.pp);
  if(etre){ done[2] = m.pp; done[4] = m.pp + '(e)(s)'; done[5] = m.pp + 's'; }
  const aux = list => say(list.map((a, i) => a + ' ' + done[i]));
  const A = etre ? ['suis es est sommes êtes sont', 'étais étais était étions étiez étaient', 'serais serais serait serions seriez seraient']
                 : ['ai as a avons avez ont', 'avais avais avait avions aviez avaient', 'aurais aurais aurait aurions auriez auraient'];
  const tu = /(er|vrir|frir)$/.test(v) ? p[1].replace(/s$/, '') : p[1];
  return {
    présent: say(p),
    'passé composé': aux(A[0].split(' ')),
    imparfait: say(imparf),
    'futur proche': say('vais vas va allons allez vont'.split(' ').map(x => x + ' ' + v)),
    'futur simple': say(['ai', 'as', 'a', 'ons', 'ez', 'ont'].map(e => fut + e)),
    'conditionnel présent': say(ends.map(e => fut + e)),
    'subjonctif présent': say(subj, true),
    impératif: m.imp === '' ? ['—', '—', '—'] : (m.imp ? m.imp.split(' ') : [tu, p[3], p[4]]),
    'plus-que-parfait': aux(A[1].split(' ')),
    'conditionnel passé': aux(A[2].split(' ')),
  };
}
/* чотири форми, з яких виводяться всі інші */
function keyForms(v){ const c = v.conj; return [v.fr, c.présent[3], c['passé composé'][0], c['futur simple'][0]]; }
/* сім найуживаніших неправильних дієслів */
const KEY_VERBS = ['être', 'avoir', 'faire', 'aller', 'dire', 'pouvoir', 'vouloir'];

const VERBS = `
être|бути|A1|Je suis étudiant à Lyon.|Я студент, навчаюся в Ліоні.|Nous étions fatigués hier.|Учора ми були втомлені.
avoir|мати|A1|J'ai deux sœurs.|У мене дві сестри.|Tu auras plus de temps demain.|Завтра в тебе буде більше часу.
aller|йти, їхати|A1|Je vais à Paris en train.|Я їду до Парижа потягом.|Ils sont allés au marché.|Вони пішли на ринок.
faire|робити|A1|Je fais du sport le matin.|Уранці я займаюся спортом.|Qu'est-ce que vous faites ce soir ?|Що ви робите сьогодні ввечері?
dire|казати|A1|Elle dit toujours la vérité.|Вона завжди каже правду.|Vous dites bonjour à tout le monde.|Ви з усіма вітаєтеся.
pouvoir|могти|A1|Est-ce que je peux entrer ?|Можна увійти?|Nous pourrons partir à midi.|Ми зможемо вирушити опівдні.
vouloir|хотіти|A1|Je voudrais un café, s'il vous plaît.|Я хотів би каву, будь ласка.|Ils veulent rester ici.|Вони хочуть залишитися тут.
devoir|мусити, бути винним|A1|Tu dois finir ce travail.|Ти мусиш закінчити цю роботу.|Combien je vous dois ?|Скільки я вам винен?
savoir|знати, уміти|A1|Je sais nager.|Я вмію плавати.|Savez-vous où est la gare ?|Ви знаєте, де вокзал?
connaître|знати, бути знайомим|A2|Je connais bien ce quartier.|Я добре знаю цей район.|Vous connaissez ma cousine ?|Ви знайомі з моєю двоюрідною сестрою?
voir|бачити|A1|Je vois la mer de ma fenêtre.|З вікна я бачу море.|Nous avons vu un bon film.|Ми подивилися гарний фільм.
venir|приходити, приїжджати|A1|Il vient de Kyiv.|Він із Києва.|Vous viendrez avec nous ?|Ви підете з нами?
prendre|брати|A1|Je prends le bus à huit heures.|Я сідаю в автобус о восьмій.|Elle a pris une salade.|Вона взяла салат.
mettre|класти, ставити, вдягати|A1|Il met son manteau.|Він одягає пальто.|J'ai mis la clé sur la table.|Я поклав ключ на стіл.
parler|говорити|A1|Je parle français et ukrainien.|Я розмовляю французькою й українською.|Nous parlions de toi.|Ми говорили про тебе.
aimer|любити|A1|J'aime le café sans sucre.|Я люблю каву без цукру.|Elle aimait beaucoup danser.|Вона дуже любила танцювати.
habiter|жити, мешкати|A1|J'habite à Lviv depuis dix ans.|Я живу у Львові вже десять років.|Où habitez-vous ?|Де ви живете?
travailler|працювати|A1|Je travaille le lundi.|Я працюю щопонеділка.|Il a travaillé tout l'été.|Він працював усе літо.
manger|їсти|A1|Nous mangeons ensemble le dimanche.|Щонеділі ми їмо разом.|Tu as déjà mangé ?|Ти вже поїв?
donner|давати|A1|Il donne du pain aux oiseaux.|Він дає хліб птахам.|Donnez-moi votre adresse.|Дайте мені вашу адресу.
trouver|знаходити; вважати|A1|Je ne trouve pas mes lunettes.|Не можу знайти свої окуляри.|Elle a trouvé un studio.|Вона знайшла квартиру-студію.
penser|думати|A1|Je pense à mes vacances.|Я думаю про відпустку.|Qu'est-ce que tu en penses ?|Що ти про це думаєш?
demander|просити, питати|A1|Il demande l'heure à un passant.|Він питає в перехожого, котра година.|J'ai demandé de l'aide.|Я попросив допомоги.
arriver|прибувати, приходити|A1|Le train arrive à midi.|Потяг прибуває опівдні.|Elles sont arrivées en avance.|Вони прийшли раніше.
chanter|співати|A1|Elle chante sous la douche.|Вона співає в душі.|Les enfants ont chanté une chanson.|Діти заспівали пісню.
regarder|дивитися|A1|Nous regardons un match.|Ми дивимося матч.|Regarde ce beau ciel !|Подивись на це гарне небо!
écouter|слухати|A1|J'écoute la radio en voiture.|У машині я слухаю радіо.|Écoutez bien la question.|Уважно слухайте запитання.
jouer|грати|A1|Il joue de la guitare.|Він грає на гітарі.|Nous jouions au foot ici.|Ми грали тут у футбол.
étudier|вивчати, навчатися|A1|Elle étudie le droit.|Вона вивчає право.|J'ai étudié toute la nuit.|Я вчився всю ніч.
fermer|зачиняти|A1|La banque ferme à cinq heures.|Банк зачиняється о п'ятій.|Tu as fermé la porte ?|Ти зачинив двері?
nager|плавати|A1|Nous nageons dans le lac.|Ми плаваємо в озері.|Il nageait très vite.|Він дуже швидко плавав.
visiter|відвідувати (місце)|A1|On visite le musée demain.|Завтра ми йдемо в музей.|J'ai visité trois villes.|Я побував у трьох містах.
danser|танцювати|A1|Ils dansent toute la soirée.|Вони танцюють увесь вечір.|Vous dansez avec moi ?|Потанцюєте зі мною?
apporter|приносити|A1|J'apporte le dessert.|Я принесу десерт.|Il m'a apporté un livre.|Він приніс мені книгу.
acheter|купувати|A1|J'achète du pain chaque matin.|Щоранку я купую хліб.|Elle a acheté une robe rouge.|Вона купила червону сукню.
adorer|обожнювати|A1|J'adore cette chanson !|Я обожнюю цю пісню!|Mon fils adore les trains.|Мій син обожнює потяги.
chercher|шукати|A1|Je cherche un appartement.|Я шукаю квартиру.|Qu'est-ce que vous cherchez ?|Що ви шукаєте?
détester|ненавидіти|A1|Il déteste le bruit.|Він ненавидить шум.|Je détestais les épinards.|Я терпіти не міг шпинат.
rêver|мріяти, бачити сни|A1|Elle rêve d'une maison à la mer.|Вона мріє про будинок біля моря.|J'ai rêvé de toi.|Ти мені наснився.
marcher|ходити; працювати (про прилад)|A1|Je marche une heure par jour.|Я ходжу пішки годину на день.|L'ascenseur ne marche plus.|Ліфт більше не працює.
garder|берегти, доглядати|A1|Elle garde deux enfants.|Вона доглядає двох дітей.|Gardez votre ticket.|Збережіть квиток.
cuisiner|готувати їжу|A1|Mon père cuisine très bien.|Мій тато дуже добре готує.|On a cuisiné ensemble.|Ми разом готували.
gagner|вигравати; заробляти|A1|Notre équipe gagne souvent.|Наша команда часто виграє.|Il gagne deux mille euros.|Він заробляє дві тисячі євро.
montrer|показувати|A1|Montre-moi tes photos !|Покажи мені свої фото!|Il nous a montré la ville.|Він показав нам місто.
raconter|розповідати|A1|Papi raconte des histoires.|Дідусь розповідає історії.|Raconte-moi ta journée.|Розкажи, як минув твій день.
répéter|повторювати|A1|Vous pouvez répéter, s'il vous plaît ?|Повторіть, будь ласка.|Je répète les mots nouveaux.|Я повторюю нові слова.
quitter|покидати|A1|Elle quitte la maison à sept heures.|Вона виходить з дому о сьомій.|Il a quitté son travail.|Він звільнився з роботи.
apprécier|цінувати, подобатися|A1|J'apprécie ton aide.|Я ціную твою допомогу.|Nous avons apprécié le repas.|Нам сподобалася їжа.
commander|замовляти|A1|Je commande une pizza.|Я замовляю піцу.|Vous avez déjà commandé ?|Ви вже замовили?
préparer|готувати|A1|Il prépare le dîner.|Він готує вечерю.|Nous préparons notre voyage.|Ми готуємося до подорожі.
porter|нести; носити (одяг)|A1|Elle porte un manteau vert.|На ній зелене пальто.|Je porte tes sacs.|Я понесу твої сумки.
préférer|надавати перевагу|A1|Je préfère le thé.|Я більше люблю чай.|Vous préférez la mer ou la montagne ?|Ви більше любите море чи гори?
boire|пити|A1|Nous buvons de l'eau.|Ми п'ємо воду.|Il a bu tout le jus.|Він випив увесь сік.
vendre|продавати|A1|Ils vendent leur voiture.|Вони продають машину.|Elle vend des fleurs.|Вона продає квіти.
rentrer|повертатися додому|A1|Je rentre à six heures.|Я повертаюся додому о шостій.|Elle est rentrée tard.|Вона повернулася пізно.
partir|їхати, вирушати|A2|Nous partons demain matin.|Ми вирушаємо завтра вранці.|Il est parti sans dire un mot.|Він пішов, не сказавши ні слова.
rester|залишатися|A2|Je reste à la maison ce soir.|Сьогодні ввечері я залишаюся вдома.|Elle est restée une semaine.|Вона пробула тиждень.
entrer|входити|A2|On entre par la grande porte.|Заходимо через головний вхід.|Il est entré sans frapper.|Він увійшов без стуку.
sortir|виходити|A2|Nous sortons souvent le samedi.|У суботу ми часто кудись ходимо.|Elle est sortie à midi.|Вона вийшла опівдні.
monter|підніматися|A2|Je monte au troisième étage.|Я піднімаюся на четвертий поверх.|Elle est montée dans sa chambre.|Вона піднялася до своєї кімнати.
descendre|спускатися, виходити (з транспорту)|A2|Vous descendez à la prochaine ?|Ви виходите на наступній?|Elle est descendue à la cave.|Вона спустилася в підвал.
retourner|повертатися (кудись)|A2|Je retourne à la bibliothèque.|Я знову йду до бібліотеки.|Il est retourné en Pologne.|Він повернувся до Польщі.
tomber|падати|A2|La neige tombe depuis ce matin.|Сніг падає з самого ранку.|Je suis tombé à vélo.|Я впав з велосипеда.
passer|проводити; проходити|A2|Je passe l'été chez ma tante.|Я проводжу літо в тітки.|Le temps passe vite.|Час швидко минає.
commencer|починати|A2|Nous commençons à neuf heures.|Ми починаємо о дев'ятій.|Le film a déjà commencé.|Фільм уже почався.
continuer|продовжувати|A2|Continuez tout droit.|Ідіть далі прямо.|Il continue ses études.|Він продовжує навчання.
finir|закінчувати|A2|Je finis le travail à cinq heures.|Я закінчую роботу о п'ятій.|Tu as fini ton livre ?|Ти дочитав книгу?
choisir|вибирати|A2|Nous choisissons un cadeau.|Ми вибираємо подарунок.|Elle a choisi la robe bleue.|Вона вибрала синю сукню.
attendre|чекати|A2|J'attends le bus.|Я чекаю на автобус.|Ils ont attendu une heure.|Вони чекали годину.
entendre|чути|A2|J'entends un drôle de bruit.|Я чую дивний звук.|Tu as entendu la nouvelle ?|Ти чув новину?
répondre|відповідати|A2|Il répond à tous ses mails.|Він відповідає на всі листи.|Vous n'avez pas répondu.|Ви не відповіли.
comprendre|розуміти|A2|Je ne comprends pas ce mot.|Я не розумію цього слова.|Ils ont tout compris.|Вони все зрозуміли.
apprendre|вчити, дізнаватися|A2|Nous apprenons le français.|Ми вчимо французьку.|J'ai appris la nouvelle hier.|Я дізнався новину вчора.
croire|вірити, вважати|A2|Je crois qu'il a raison.|Думаю, він має рацію.|Personne ne m'a cru.|Ніхто мені не повірив.
vivre|жити|A2|Elle vit seule.|Вона живе сама.|Nous avons vécu au Canada.|Ми жили в Канаді.
revenir|повертатися (сюди)|A2|Je reviens dans cinq minutes.|Я повернуся за п'ять хвилин.|Elle est revenue de vacances.|Вона повернулася з відпустки.
peser|важити; зважувати|A2|Ce sac pèse dix kilos.|Ця сумка важить десять кілограмів.|Pesez les légumes, s'il vous plaît.|Зважте овочі, будь ласка.
mesurer|мати зріст; вимірювати|A2|Il mesure un mètre quatre-vingts.|Його зріст метр вісімдесят.|J'ai mesuré la fenêtre.|Я виміряв вікно.
tousser|кашляти|A2|Le bébé tousse la nuit.|Дитина кашляє вночі.|J'ai toussé pendant une semaine.|Я кашляв цілий тиждень.
réparer|ремонтувати|A2|Il répare de vieux vélos.|Він ремонтує старі велосипеди.|Le plombier a réparé la fuite.|Сантехнік усунув протікання.
fonctionner|працювати (про прилад)|A2|Comment fonctionne cette machine ?|Як працює ця машина?|Le chauffage ne fonctionnait pas.|Опалення не працювало.
déménager|переїжджати|A2|Nous déménageons en juin.|Ми переїжджаємо в червні.|Ils ont déménagé trois fois.|Вони переїжджали тричі.
décorer|прикрашати|A2|Les enfants décorent le sapin.|Діти прикрашають ялинку.|Elle a décoré sa chambre.|Вона прикрасила свою кімнату.
communiquer|спілкуватися|A2|Nous communiquons par mail.|Ми спілкуємося електронною поштою.|Ils communiquaient avec les mains.|Вони спілкувалися жестами.
skier|кататися на лижах|A2|Je skie depuis l'enfance.|Я катаюся на лижах з дитинства.|Nous avons skié dans les Alpes.|Ми каталися на лижах в Альпах.
pique-niquer|влаштовувати пікнік|A2|On pique-nique au parc ?|Влаштуємо пікнік у парку?|Nous avons pique-niqué près du lac.|Ми влаштували пікнік біля озера.
livrer|доставляти|A2|Ils livrent aussi le dimanche.|Вони доставляють і в неділю.|Le colis est là, on l'a livré hier.|Посилка тут, її доставили вчора.
naître|народитися|A2|Un enfant naît chaque seconde.|Щосекунди народжується дитина.|Je suis né en mai.|Я народився у травні.
mourir|померти|A2|Les plantes meurent sans eau.|Без води рослини гинуть.|Son chien est mort l'hiver dernier.|Його собака помер минулої зими.
devenir|ставати|B1|Le ciel devient gris.|Небо стає сірим.|Elle est devenue médecin.|Вона стала лікаркою.
tenir|тримати|B1|Tiens-moi la porte !|Притримай мені двері!|Il tenait un parapluie.|Він тримав парасольку.
suivre|йти слідом, стежити|B1|Suivez-moi, s'il vous plaît.|Ідіть за мною, будь ласка.|Je suis un cours en ligne.|Я проходжу онлайн-курс.
permettre|дозволяти|B1|Ce billet permet d'entrer deux fois.|За цим квитком можна зайти двічі.|Mes parents ne l'ont pas permis.|Батьки цього не дозволили.
promettre|обіцяти|B1|Je te promets de venir.|Обіцяю, що прийду.|Il a promis un cadeau à sa fille.|Він пообіцяв доньці подарунок.
recevoir|отримувати, приймати|B1|Je reçois beaucoup de messages.|Я отримую багато повідомлень.|Nous avons reçu des amis.|У нас були в гостях друзі.
envoyer|надсилати|B1|J'envoie une carte à mamie.|Я надсилаю бабусі листівку.|Tu enverras le dossier demain.|Ти надішлеш документи завтра.
servir|подавати, служити|B1|On sert le dîner à huit heures.|Вечерю подають о восьмій.|À quoi sert cet outil ?|Для чого цей інструмент?
sentir|відчувати; пахнути|B1|Ça sent bon dans la cuisine !|На кухні гарно пахне!|J'ai senti le froid sur mes mains.|Я відчув холод на руках.
dormir|спати|B1|Le chat dort sur le canapé.|Кіт спить на дивані.|J'ai mal dormi.|Я погано спав.
courir|бігти, бігати|B1|Elle court dix kilomètres.|Вона пробігає десять кілометрів.|Nous avons couru vers le train.|Ми побігли до потяга.
lire|читати|B1|Je lis avant de dormir.|Я читаю перед сном.|Vous avez lu ce roman ?|Ви читали цей роман?
écrire|писати|B1|Ils écrivent un article.|Вони пишуть статтю.|Elle m'a écrit une longue lettre.|Вона написала мені довгого листа.
décrire|описувати|B1|Décrivez votre appartement.|Опишіть свою квартиру.|Le témoin a décrit la voiture.|Свідок описав машину.
inscrire|записувати (на курс)|B1|J'inscris mon fils au judo.|Я записую сина на дзюдо.|Elle a inscrit son nom sur la liste.|Вона вписала своє ім'я до списку.
conduire|керувати авто, везти|B1|Il conduit trop vite.|Він їздить надто швидко.|Ma mère nous a conduits à l'école.|Мама відвезла нас до школи.
construire|будувати|B1|Ils construisent un pont.|Вони будують міст.|On a construit cette église en 1900.|Цю церкву збудували 1900 року.
produire|виробляти|B1|Cette ferme produit du lait.|Ця ферма виробляє молоко.|L'usine produisait des chaussures.|Завод виробляв взуття.
offrir|дарувати, пропонувати|B1|J'offre des fleurs à ma mère.|Я дарую мамі квіти.|Il nous a offert un café.|Він пригостив нас кавою.
ouvrir|відчиняти, відкривати|B1|Le magasin ouvre à dix heures.|Магазин відчиняється о десятій.|Qui a ouvert la fenêtre ?|Хто відчинив вікно?
couvrir|накривати, покривати|B1|La neige couvre les toits.|Сніг укриває дахи.|Elle a couvert l'enfant.|Вона вкрила дитину.
souffrir|страждати|B1|Il souffre du dos.|У нього болить спина.|Les arbres ont souffert de la chaleur.|Дерева постраждали від спеки.
redire|повторити, сказати ще раз|B1|Je te redis merci !|Ще раз дякую тобі!|Il a redit la même chose.|Він знову сказав те саме.
interdire|забороняти|B1|Le règlement interdit les chiens.|Правила забороняють собак.|On a interdit les voitures ici.|Тут заборонили рух автомобілів.
parvenir|досягати, спромогтися|B1|Je ne parviens pas à dormir.|Мені не вдається заснути.|Elle est parvenue à ouvrir la boîte.|Їй вдалося відкрити коробку.
admettre|визнавати, допускати|B2|J'admets mon erreur.|Я визнаю свою помилку.|Il a enfin admis la vérité.|Він нарешті визнав правду.
améliorer|покращувати|B2|Je veux améliorer mon accent.|Я хочу покращити вимову.|Cette loi améliorera la situation.|Цей закон покращить ситуацію.
analyser|аналізувати|B2|Le laboratoire analyse l'eau.|Лабораторія аналізує воду.|Nous avons analysé les résultats.|Ми проаналізували результати.
apparaître|з'являтися|B2|Une étoile apparaît dans le ciel.|На небі з'являється зірка.|Un problème est apparu hier.|Учора виникла проблема.
appartenir|належати|B2|Cette maison appartient à mon oncle.|Цей будинок належить моєму дядькові.|Le tableau appartenait au roi.|Картина належала королю.
atteindre|досягати|B2|Nous atteignons le sommet.|Ми досягаємо вершини.|Il a atteint son but.|Він досяг своєї мети.
augmenter|збільшувати(ся)|B2|Les prix augmentent chaque année.|Ціни щороку зростають.|On a augmenté mon salaire.|Мені підвищили зарплату.
comparer|порівнювати|B2|Je compare les deux offres.|Я порівнюю дві пропозиції.|Elle comparait toujours les prix.|Вона завжди порівнювала ціни.
concerner|стосуватися|B2|Cette règle concerne tout le monde.|Це правило стосується всіх.|Le problème ne nous concernait pas.|Проблема нас не стосувалася.
considérer|вважати, розглядати|B2|Je le considère comme un ami.|Я вважаю його другом.|Nous avons considéré votre demande.|Ми розглянули ваш запит.
constituer|становити, складати|B2|Ces textes constituent un bon début.|Ці тексти — гарний початок.|Il a constitué une équipe solide.|Він зібрав сильну команду.
contribuer|сприяти, робити внесок|B2|Chacun contribue au projet.|Кожен робить внесок у проєкт.|Tu as contribué à ce succès.|Ти доклався до цього успіху.
convaincre|переконувати|B2|Vos arguments me convainquent.|Ваші аргументи мене переконують.|Il a convaincu ses parents.|Він переконав батьків.
décider|вирішувати|B2|C'est toi qui décides.|Вирішуєш ти.|Nous avons décidé de rester.|Ми вирішили залишитися.
définir|визначати|B2|Définissez ce mot.|Дайте визначення цього слова.|On a défini les règles du jeu.|Ми визначили правила гри.
démontrer|доводити|B2|Cette étude démontre le contraire.|Це дослідження доводить протилежне.|Il a démontré son talent.|Він довів свій талант.
développer|розвивати|B2|Elle développe son entreprise.|Вона розвиває свою компанію.|Ils ont développé une application.|Вони розробили застосунок.
distinguer|розрізняти|B2|Je distingue mal ces deux couleurs.|Я погано розрізняю ці два кольори.|On distinguait une île au loin.|Удалині виднівся острів.
établir|встановлювати, складати|B2|Nous établissons une liste.|Ми складаємо список.|La police a établi les faits.|Поліція встановила факти.
éviter|уникати|B2|J'évite les heures de pointe.|Я уникаю годин пік.|Tu as évité la question.|Ти ухилився від запитання.
expliquer|пояснювати|B2|Le prof explique la leçon.|Викладач пояснює урок.|Expliquez-moi votre idée.|Поясніть мені свою ідею.
exprimer|виражати, висловлювати|B2|Il exprime rarement ses émotions.|Він рідко виражає емоції.|Elle a exprimé son accord.|Вона висловила згоду.
former|навчати; утворювати|B2|Cette école forme des infirmiers.|Ця школа готує медбратів.|Formez un cercle !|Утворіть коло!
garantir|гарантувати|B2|Je vous garantis un bon prix.|Гарантую вам добру ціну.|La loi garantit ce droit.|Закон гарантує це право.
imaginer|уявляти|B2|Imaginez une ville sans voitures.|Уявіть місто без машин.|Je n'imaginais pas ça.|Я такого не уявляв.
inclure|включати|B2|Le prix inclut le petit déjeuner.|Ціна включає сніданок.|Nous avons inclus les taxes.|Ми врахували податки.
indiquer|вказувати|B2|Le panneau indique la sortie.|Знак показує, де вихід.|Il m'a indiqué le chemin.|Він показав мені дорогу.
influencer|впливати|B2|La météo influence notre humeur.|Погода впливає на наш настрій.|Ce livre a influencé ma vie.|Ця книга вплинула на моє життя.
interpréter|тлумачити; виконувати (роль)|B2|Elle interprète le rôle principal.|Вона виконує головну роль.|Il a mal interprété ma phrase.|Він неправильно витлумачив мою фразу.
intervenir|втручатися, виступати|B2|Le professeur intervient peu.|Викладач рідко втручається.|Les pompiers sont intervenus vite.|Пожежники швидко прибули на допомогу.
maintenir|підтримувати, зберігати|B2|Le sport maintient en forme.|Спорт допомагає тримати форму.|Il a maintenu sa décision.|Він не змінив свого рішення.
mentionner|згадувати|B2|L'article mentionne votre nom.|У статті згадується ваше ім'я.|Tu n'as pas mentionné le prix.|Ти не згадав про ціну.
observer|спостерігати|B2|Nous observons les oiseaux.|Ми спостерігаємо за птахами.|Il a observé un changement.|Він помітив зміну.
participer|брати участь|B2|Je participe à un concours.|Я беру участь у конкурсі.|Ils ont participé au débat.|Вони взяли участь у дебатах.
préciser|уточнювати|B2|Pouvez-vous préciser la date ?|Можете уточнити дату?|Elle a précisé sa pensée.|Вона уточнила свою думку.
prévoir|передбачати, планувати|B2|La météo prévoit de la pluie.|Прогноз обіцяє дощ.|Nous avions prévu un pique-nique.|Ми планували пікнік.
prouver|доводити|B2|Prouvez-le !|Доведіть це!|Les faits prouvent son innocence.|Факти доводять його невинуватість.
représenter|представляти, зображати|B2|Ce tableau représente un port.|На цій картині зображено порт.|Elle représentait son pays.|Вона представляла свою країну.
révéler|розкривати|B2|Le test révèle une erreur.|Тест виявляє помилку.|Il a révélé son secret.|Він розкрив свою таємницю.
soutenir|підтримувати|B2|Mes amis me soutiennent.|Друзі мене підтримують.|Nous avons soutenu ce projet.|Ми підтримали цей проєкт.
supposer|припускати|B2|Je suppose que tu es fatigué.|Припускаю, що ти втомлений.|On supposait une panne.|Припускали, що це поломка.
traiter|обробляти; розглядати|B2|Ce livre traite de l'amitié.|Ця книга про дружбу.|Ils ont traité ma demande.|Вони опрацювали мій запит.
utiliser|використовувати|B2|J'utilise un dictionnaire.|Я користуюся словником.|Tu as utilisé tout le papier.|Ти використав увесь папір.
vérifier|перевіряти|B2|Vérifiez l'adresse, s'il vous plaît.|Перевірте адресу, будь ласка.|Il a vérifié les chiffres.|Він перевірив цифри.
justifier|обґрунтовувати|B2|Justifiez votre réponse.|Обґрунтуйте відповідь.|Rien ne justifie ce retard.|Ніщо не виправдовує цього запізнення.
résumer|підсумовувати, стисло викладати|B2|Je résume le texte en trois phrases.|Я стисло викладаю текст трьома реченнями.|Elle a résumé la réunion.|Вона підсумувала нараду.
examiner|оглядати, вивчати|B2|Le médecin examine le patient.|Лікар оглядає пацієнта.|Nous avons examiné votre dossier.|Ми вивчили вашу справу.
appliquer|застосовувати, наносити|B2|Appliquez la crème le soir.|Наносьте крем увечері.|On applique la même règle à tous.|До всіх застосовують те саме правило.
adapter|адаптувати|B2|Il adapte un roman au cinéma.|Він екранізує роман.|Nous avons adapté le programme.|Ми адаптували програму.
négocier|вести переговори, торгуватися|B2|Ils négocient le prix.|Вони домовляються про ціну.|Elle a négocié son contrat.|Вона домовилася про умови договору.
publier|публікувати|B2|Le journal publie sa lettre.|Газета публікує його листа.|Il a publié deux romans.|Він видав два романи.
réduire|зменшувати|B2|Réduisez votre vitesse.|Зменште швидкість.|Nous avons réduit nos déchets.|Ми зменшили кількість сміття.
reconnaître|впізнавати, визнавати|B2|Je reconnais ta voix.|Я впізнаю твій голос.|Il a reconnu son erreur.|Він визнав свою помилку.
refuser|відмовляти(ся)|B2|Je refuse de répondre.|Я відмовляюся відповідати.|Elle a refusé l'invitation.|Вона відхилила запрошення.
accepter|приймати, погоджуватися|B2|J'accepte vos conditions.|Я приймаю ваші умови.|Il a accepté de nous aider.|Він погодився нам допомогти.
dépendre|залежати|B2|Ça dépend du temps.|Це залежить від погоди.|Tout dépendait de lui.|Усе залежало від нього.
organiser|організовувати|B2|Nous organisons une fête.|Ми організовуємо свято.|Elle a organisé le voyage.|Вона організувала подорож.
`.trim().split('\n').map(l => {
  const [fr, ua, level, e1, u1, e2, u2] = l.split('|');
  return {fr, ua, level, conj: baseConjugate(fr), example: e1, exampleUa: u1, examples: [[e1, u1], [e2, u2]],
    family: Object.keys(VERB_FAMILIES).find(f => VERB_FAMILIES[f].verbs.includes(fr)) || null};
});
