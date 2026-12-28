/* ============================================================
   Édito B2 (4e édition): unit titles, tenses, conjugation.
   Load after edito.js. The B2 pages reuse the EDITO_* arrays
   declared there, but never load the B1 content files.
============================================================ */
Object.assign(EDITO_UNITS, {
  1:"Se mettre au vert", 2:"Être ou avoir ?", 3:"Chercher sa voie",
  4:"Être connecté ou ne pas être", 5:"Histoire au passé et au présent",
  6:"Lever l'ancre", 7:"Le sens de l'actu", 8:"Prenez soin de vous !",
  9:"La richesse en partage", 10:"Parlez-vous français ?",
  11:"Jusqu'où irons-nous ?", 12:"La force des arts",
});

/* the nine B1 tenses plus the four introduced at B2 */
EDITO_TENSES.push("passé simple", "futur antérieur", "conditionnel passé", "subjonctif passé");

/* Irregular bases. A verb uses the longest base it ends with, so "convaincre" follows "vaincre".
   p: présent (6), pp: participle, f: futur stem, ps: passé simple "stem|class",
   s: subjonctif (6), i: impératif (3), im: imparfait stem, il: impersonal */
const B2_IRR = {
  "être":{p:"suis es est sommes êtes sont",pp:"été",f:"ser",ps:"f|u",s:"sois sois soit soyons soyez soient",i:"sois soyons soyez",im:"ét"},
  "avoir":{p:"ai as a avons avez ont",pp:"eu",f:"aur",ps:"e|u",s:"aie aies ait ayons ayez aient",i:"aie ayons ayez"},
  "aller":{p:"vais vas va allons allez vont",pp:"allé",f:"ir",ps:"all|a",s:"aille ailles aille allions alliez aillent",i:"va allons allez"},
  "faire":{p:"fais fais fait faisons faites font",pp:"fait",f:"fer",ps:"f|i",s:"fasse fasses fasse fassions fassiez fassent"},
  "savoir":{p:"sais sais sait savons savez savent",pp:"su",f:"saur",ps:"s|u",s:"sache saches sache sachions sachiez sachent",i:"sache sachons sachez"},
  "pouvoir":{p:"peux peux peut pouvons pouvez peuvent",pp:"pu",f:"pourr",ps:"p|u",s:"puisse puisses puisse puissions puissiez puissent",i:""},
  "vouloir":{p:"veux veux veut voulons voulez veulent",pp:"voulu",f:"voudr",ps:"voul|u",s:"veuille veuilles veuille voulions vouliez veuillent",i:"veuille voulons veuillez"},
  "devoir":{p:"dois dois doit devons devez doivent",pp:"dû",f:"devr",ps:"d|u",i:""},
  "valoir":{p:"vaux vaux vaut valons valez valent",pp:"valu",f:"vaudr",ps:"val|u",s:"vaille vailles vaille valions valiez vaillent"},
  "prévaloir":{p:"prévaux prévaux prévaut prévalons prévalez prévalent",pp:"prévalu",f:"prévaudr",ps:"préval|u"},
  "falloir":{il:1,p:"- - faut - - -",pp:"fallu",f:"faudr",ps:"fall|u",s:"- - faille - - -",im:"fall"},
  "pleuvoir":{il:1,p:"- - pleut - - -",pp:"plu",f:"pleuvr",ps:"pl|u",s:"- - pleuve - - -",im:"pleuv"},
  "mouvoir":{p:"meus meus meut mouvons mouvez meuvent",pp:"mu",f:"mouvr",ps:"m|u"},
  "cevoir":{p:"çois çois çoit cevons cevez çoivent",pp:"çu",f:"cevr",ps:"ç|u"},
  "voir":{p:"vois vois voit voyons voyez voient",pp:"vu",f:"verr",ps:"v|i"},
  "prévoir":{p:"prévois prévois prévoit prévoyons prévoyez prévoient",pp:"prévu",f:"prévoir",ps:"prév|i"},
  "pourvoir":{p:"pourvois pourvois pourvoit pourvoyons pourvoyez pourvoient",pp:"pourvu",f:"pourvoir",ps:"pourv|u"},
  "asseoir":{p:"assieds assieds assied asseyons asseyez asseyent",pp:"assis",f:"assiér",ps:"ass|i"},
  "venir":{p:"viens viens vient venons venez viennent",pp:"venu",f:"viendr",ps:"v|in"},
  "tenir":{p:"tiens tiens tient tenons tenez tiennent",pp:"tenu",f:"tiendr",ps:"t|in"},
  "quérir":{p:"quiers quiers quiert quérons quérez quièrent",pp:"quis",f:"querr",ps:"qu|i"},
  "courir":{p:"cours cours court courons courez courent",pp:"couru",f:"courr",ps:"cour|u"},
  "mourir":{p:"meurs meurs meurt mourons mourez meurent",pp:"mort",f:"mourr",ps:"mour|u"},
  "cueillir":{p:"cueille cueilles cueille cueillons cueillez cueillent",pp:"cueilli",f:"cueiller",ps:"cueill|i"},
  "saillir":{p:"saille sailles saille saillons saillez saillent",pp:"sailli",f:"saillir",ps:"saill|i"},
  "bouillir":{p:"bous bous bout bouillons bouillez bouillent",pp:"bouilli",f:"bouillir",ps:"bouill|i"},
  "vrir":{p:"vre vres vre vrons vrez vrent",pp:"vert",f:"vrir",ps:"vr|i"},
  "ffrir":{p:"ffre ffres ffre ffrons ffrez ffrent",pp:"ffert",f:"ffrir",ps:"ffr|i"},
  "dormir":{p:"dors dors dort dormons dormez dorment",pp:"dormi",f:"dormir",ps:"dorm|i"},
  "servir":{p:"sers sers sert servons servez servent",pp:"servi",f:"servir",ps:"serv|i"},
  "sentir":{p:"sens sens sent sentons sentez sentent",pp:"senti",f:"sentir",ps:"sent|i"},
  "mentir":{p:"mens mens ment mentons mentez mentent",pp:"menti",f:"mentir",ps:"ment|i"},
  "partir":{p:"pars pars part partons partez partent",pp:"parti",f:"partir",ps:"part|i"},
  "sortir":{p:"sors sors sort sortons sortez sortent",pp:"sorti",f:"sortir",ps:"sort|i"},
  "repentir":{p:"repens repens repent repentons repentez repentent",pp:"repenti",f:"repentir",ps:"repent|i"},
  "vêtir":{p:"vêts vêts vêt vêtons vêtez vêtent",pp:"vêtu",f:"vêtir",ps:"vêt|i"},
  "fuir":{p:"fuis fuis fuit fuyons fuyez fuient",pp:"fui",f:"fuir",ps:"fu|i"},
  "haïr":{p:"hais hais hait haïssons haïssez haïssent",pp:"haï",f:"haïr",ps:"ha|ï"},
  "prendre":{p:"prends prends prend prenons prenez prennent",pp:"pris",f:"prendr",ps:"pr|i"},
  "mettre":{p:"mets mets met mettons mettez mettent",pp:"mis",f:"mettr",ps:"m|i"},
  "battre":{p:"bats bats bat battons battez battent",pp:"battu",f:"battr",ps:"batt|i"},
  "rompre":{p:"romps romps rompt rompons rompez rompent",pp:"rompu",f:"rompr",ps:"romp|i"},
  "vaincre":{p:"vaincs vaincs vainc vainquons vainquez vainquent",pp:"vaincu",f:"vaincr",ps:"vainqu|i"},
  "suivre":{p:"suis suis suit suivons suivez suivent",pp:"suivi",f:"suivr",ps:"suiv|i"},
  "vivre":{p:"vis vis vit vivons vivez vivent",pp:"vécu",f:"vivr",ps:"véc|u"},
  "crire":{p:"cris cris crit crivons crivez crivent",pp:"crit",f:"crir",ps:"criv|i"},
  "lire":{p:"lis lis lit lisons lisez lisent",pp:"lu",f:"lir",ps:"l|u"},
  "rire":{p:"ris ris rit rions riez rient",pp:"ri",f:"rir",ps:"r|i"},
  "dire":{p:"dis dis dit disons dites disent",pp:"dit",f:"dir",ps:"d|i"},
  "maudire":{p:"maudis maudis maudit maudissons maudissez maudissent",pp:"maudit",f:"maudir",ps:"maud|i"},
  "suffire":{p:"suffis suffis suffit suffisons suffisez suffisent",pp:"suffi",f:"suffir",ps:"suff|i"},
  "nuire":{p:"nuis nuis nuit nuisons nuisez nuisent",pp:"nui",f:"nuir",ps:"nuis|i"},
  "uire":{p:"uis uis uit uisons uisez uisent",pp:"uit",f:"uir",ps:"uis|i"},
  "plaire":{p:"plais plais plaît plaisons plaisez plaisent",pp:"plu",f:"plair",ps:"pl|u"},
  "taire":{p:"tais tais tait taisons taisez taisent",pp:"tu",f:"tair",ps:"t|u"},
  "traire":{p:"trais trais trait trayons trayez traient",pp:"trait",f:"trair",ps:""},
  "croire":{p:"crois crois croit croyons croyez croient",pp:"cru",f:"croir",ps:"cr|u"},
  "boire":{p:"bois bois boit buvons buvez boivent",pp:"bu",f:"boir",ps:"b|u"},
  "naître":{p:"nais nais naît naissons naissez naissent",pp:"né",f:"naîtr",ps:"naqu|i"},
  "aître":{p:"ais ais aît aissons aissez aissent",pp:"u",f:"aîtr",ps:"|u"},
  "connaître":{p:"connais connais connaît connaissons connaissez connaissent",pp:"connu",f:"connaîtr",ps:"conn|u"},
  "croître":{p:"crois crois croît croissons croissez croissent",pp:"cru",f:"croîtr",ps:"cr|u"},
  "clure":{p:"clus clus clut cluons cluez cluent",pp:"clu",f:"clur",ps:"cl|u"},
  "inclure":{p:"inclus inclus inclut incluons incluez incluent",pp:"inclus",f:"inclur",ps:"incl|u"},
  "soudre":{p:"sous sous sout solvons solvez solvent",pp:"solu",f:"soudr",ps:"sol|u"},
  "coudre":{p:"couds couds coud cousons cousez cousent",pp:"cousu",f:"coudr",ps:"cous|i"},
  "aindre":{p:"ains ains aint aignons aignez aignent",pp:"aint",f:"aindr",ps:"aign|i"},
  "eindre":{p:"eins eins eint eignons eignez eignent",pp:"eint",f:"eindr",ps:"eign|i"},
  "oindre":{p:"oins oins oint oignons oignez oignent",pp:"oint",f:"oindr",ps:"oign|i"},
};
/* look like an irregular base but follow finir */
const B2_ISS = ["répartir","impartir","assortir","asservir","investir","travestir"];
/* e + consonant verbs that double it (appelle) instead of taking è (achète) */
const B2_DOUBLE = /(appeler|jeter|épeler|feuilleter|étinceler|ficeler|chanceler|renouveler)$/;
const B2_ETRE = ["aller","venir","devenir","redevenir","revenir","parvenir","intervenir","survenir","provenir",
  "partir","repartir","sortir","arriver","rester","tomber","retomber","naître","renaître","mourir","décéder",
  "entrer","rentrer","retourner","monter","descendre"];
/* reflexive verbs whose pronoun is an indirect object: the participle does not agree */
const B2_NOAGR = ["succéder","nuire","plaire","parler","imaginer","permettre","ressembler","demander","dire","rire","fouler","fracturer"];
const B2_HASP = /^(ha[iï]|hauss|harc|heurt|hurl|hach|handicap|hant|hiss|hât|huer|hiérarch|hasard|hérisser)/;

const B2_PS = {
  a:["ai","as","a","âmes","âtes","èrent"], i:["is","is","it","îmes","îtes","irent"],
  "ï":["ïs","ïs","ït","ïmes","ïtes","ïrent"], u:["us","us","ut","ûmes","ûtes","urent"],
  "in":["ins","ins","int","înmes","întes","inrent"],
};

/* principal parts of a bare infinitive */
function b2Parts(inf){
  let base = "";
  if(!B2_ISS.includes(inf) && (!inf.endsWith("er") || inf === "aller"))
    for(const k in B2_IRR) if(inf.endsWith(k) && k.length > base.length) base = k;
  if(base){
    const r = B2_IRR[base], pre = inf.slice(0, -base.length);
    const list = s => s ? s.split(" ").map(x => x === "-" ? "" : pre+x) : [];
    const [st, cl] = r.ps.split("|");
    const o = {p:list(r.p), pp:pre+r.pp, f:pre+r.f, s:r.s && list(r.s), i:r.i !== undefined ? list(r.i) : null,
      im:r.im && pre+r.im, il:!!r.il, ps:r.ps ? B2_PS[cl].map(e => pre+st+e) : null};
    if(base === "dire" && pre && pre !== "re") o.p[4] = pre+"disez";
    if(base === "mouvoir" && pre) o.pp = pre+"mu";
    if(inf === "dissoudre") o.pp = "dissous";
    if(base === "cevoir") o.im = pre+"cev";
    return o;
  }
  const st = inf.slice(0,-2);
  if(inf.endsWith("er")){
    let m = st, f = inf;                                    // m: stem before a mute e
    if(/envoyer$/.test(inf)){ m = st.slice(0,-1)+"i"; f = inf.replace(/envoyer$/,"enverr"); }
    else if(/[aou]yer$/.test(inf)){ m = st.slice(0,-1)+"i"; f = m+"er"; }
    else if(B2_DOUBLE.test(inf)){ m = st+st.slice(-1); f = m+"er"; }
    else if(/e([^aeiouyéèêâîôûrl]|[rlv]r?)er$/.test(inf)){ m = st.replace(/e([^e]+)$/,"è$1"); f = m+"er"; }
    else if(/é([^aeiouyéèêâîôû]+|[gq]u)er$/.test(inf)) m = st.replace(/é([^é]+)$/,"è$1");
    const a = inf.endsWith("ger") ? st+"e" : inf.endsWith("cer") ? st.slice(0,-1)+"ç" : st;  // before a/o
    return {p:[m+"e",m+"es",m+"e",a+"ons",st+"ez",m+"ent"], pp:st+"é", f, im:null, a,
      ps:B2_PS.a.map((e,i) => (i === 5 ? st : a)+e)};
  }
  if(inf.endsWith("ir"))
    return {p:["is","is","it","issons","issez","issent"].map(e => st+e), pp:st+"i", f:inf, ps:B2_PS.i.map(e => st+e)};
  return {p:["s","s","","ons","ez","ent"].map(e => st+e), pp:st+"u", f:inf.slice(0,-1), ps:B2_PS.i.map(e => st+e)};
}

/* full 13-tense table for an infinitive; accepts "se plaindre" / "s'emporter" */
function conjB2(infinitive){
  const refl = /^(se |s')/.test(infinitive), inf = infinitive.replace(/^(se |s')/,"");
  const agirImp = infinitive === "s'agir";
  const r = b2Parts(inf), imp3 = r.il || agirImp;
  const el = w => /^[aeiouyéèêâîôûh]/.test(w) && !B2_HASP.test(w);
  const SUB = ["je","tu","il","nous","vous","ils"], REF = ["me","te","se","nous","vous","se"];
  const join = (p, w) => el(w) && /^(je|me|te|se)$/.test(p) ? p[0]+"'"+w : p+" "+w;
  const line = (i, w) => {
    if(!w) return "";
    return refl ? SUB[i]+" "+join(REF[i], w) : join(SUB[i], w);
  };
  const all = (forms, que) => {
    const out = forms.map((w,i) => { const l = line(i, w); return !l ? "" : que ? (i === 2 || i === 5 ? "qu'"+l : "que "+l) : l; });
    return imp3 ? [out[2]] : out;
  };
  const ends = (stem, es) => es.map(e => stem+e);
  const IMPF = ["ais","ais","ait","ions","iez","aient"];

  const nous = r.p[3].replace(/ons$/,"");
  const soft = r.im || (r.a ? inf.slice(0,-2) : nous);      // before -ions / -iez
  const hard = r.im || nous;
  const impf = IMPF.map((e,i) => (i === 3 || i === 4 ? soft : hard)+e);
  const ils = r.p[5].replace(/ent$/,"");
  const subj = r.s || ["e","es","e","ions","iez","ent"].map((e,i) => (i === 3 || i === 4 ? soft : ils)+e);

  const etre = refl || B2_ETRE.includes(inf);
  const pp = r.pp, s = pp.endsWith("s");
  const agree = etre && !(refl && B2_NOAGR.includes(inf));
  const part = !agree ? Array(6).fill(pp)
    : [pp+"(e)", pp+"(e)", pp, pp+(s ? "(es)" : "(e)s"), pp+(s ? "(e)(s)" : "(e)(s)"), pp+(s ? "" : "s")];
  const AUX = etre
    ? {p:"suis es est sommes êtes sont", i:"étais étais était étions étiez étaient", f:"serai seras sera serons serez seront",
       c:"serais serais serait serions seriez seraient", s:"sois sois soit soyons soyez soient"}
    : {p:"ai as a avons avez ont", i:"avais avais avait avions aviez avaient", f:"aurai auras aura aurons aurez auront",
       c:"aurais aurais aurait aurions auriez auraient", s:"aie aies ait ayons ayez aient"};
  const comp = (k, que) => all(AUX[k].split(" ").map((a,i) => a+" "+part[i]), que);

  let imp = r.i;
  if(!imp){
    imp = [r.p[1], r.p[3], r.p[4]];
    if(/es$/.test(imp[0])) imp[0] = imp[0].slice(0,-1);     // parle, ouvre, cueille
  }
  if(refl) imp = imp.map((w,i) => w+["-toi","-nous","-vous"][i]);
  if(imp3) imp = [];

  return {
    "présent": all(r.p),
    "passé composé": comp("p"),
    "imparfait": all(impf),
    "plus-que-parfait": comp("i"),
    "futur simple": all(ends(r.f, ["ai","as","a","ons","ez","ont"])),
    "futur proche": (f => imp3 ? [f[2]] : f)(["vais","vas","va","allons","allez","vont"].map((a,i) =>
      SUB[i]+" "+a+" "+(refl ? join(REF[i], inf) : inf))),
    "conditionnel présent": all(ends(r.f, IMPF)),
    "subjonctif présent": all(subj, true),
    "impératif": imp,
    "passé simple": r.ps ? all(r.ps) : [],
    "futur antérieur": comp("f"),
    "conditionnel passé": comp("c"),
    "subjonctif passé": comp("s", true),
  };
}
