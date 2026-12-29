/* node tests/edito-b2.test.js */
const fs=require('fs'), path=require('path'), assert=require('assert');
const root=path.join(__dirname,'..');
const load=(files,ret)=>new Function(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n')+';return '+ret)();
const {conjB2,T}=load(['edito.js','edito-b2.js'],'{conjB2,T:EDITO_TENSES}');
const eq=(v,t,want)=>assert.deepStrictEqual(conjB2(v)[t],want.split(', '),v+' / '+t);

assert.strictEqual(T.length,13);
eq('être','passé simple',"je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent");
eq('venir','passé simple',"je vins, tu vins, il vint, nous vînmes, vous vîntes, ils vinrent");
eq('manger','passé simple',"je mangeai, tu mangeas, il mangea, nous mangeâmes, vous mangeâtes, ils mangèrent");
eq('convaincre','passé simple',"je convainquis, tu convainquis, il convainquit, nous convainquîmes, vous convainquîtes, ils convainquirent");
eq('recevoir','présent',"je reçois, tu reçois, il reçoit, nous recevons, vous recevez, ils reçoivent");
eq('agir','subjonctif passé',"que j'aie agi, que tu aies agi, qu'il ait agi, que nous ayons agi, que vous ayez agi, qu'ils aient agi");
eq("s'engager",'conditionnel passé',"je me serais engagé(e), tu te serais engagé(e), il se serait engagé, nous nous serions engagé(e)s, vous vous seriez engagé(e)(s), ils se seraient engagés");
eq("s'engager",'futur proche',"je vais m'engager, tu vas t'engager, il va s'engager, nous allons nous engager, vous allez vous engager, ils vont s'engager");
eq("s'engager",'impératif',"engage-toi, engageons-nous, engagez-vous");
eq('se plaindre','imparfait',"je me plaignais, tu te plaignais, il se plaignait, nous nous plaignions, vous vous plaigniez, ils se plaignaient");
eq('harceler','présent',"je harcèle, tu harcèles, il harcèle, nous harcelons, vous harcelez, ils harcèlent");
eq('rejeter','présent',"je rejette, tu rejettes, il rejette, nous rejetons, vous rejetez, ils rejettent");
eq('interdire','présent',"j'interdis, tu interdis, il interdit, nous interdisons, vous interdisez, ils interdisent");
eq('répartir','présent',"je répartis, tu répartis, il répartit, nous répartissons, vous répartissez, ils répartissent");
eq('reconnaître','passé composé',"j'ai reconnu, tu as reconnu, il a reconnu, nous avons reconnu, vous avez reconnu, ils ont reconnu");
eq('haïr','présent',"je hais, tu hais, il hait, nous haïssons, vous haïssez, ils haïssent");
eq('prévaloir','subjonctif présent',"que je prévale, que tu prévales, qu'il prévale, que nous prévalions, que vous prévaliez, qu'ils prévalent");
eq('falloir','subjonctif présent',"qu'il faille");
eq("s'agir",'passé composé',"il s'est agi");
assert.deepStrictEqual(conjB2('falloir')['impératif'],[]);
assert.deepStrictEqual(conjB2('extraire')['passé simple'],[]);

if(fs.existsSync(path.join(root,'edito-b2-words.js'))){
  const B2=['edito.js','edito-b2.js','edito-b2-words.js','edito-b2-expr.js','edito-b2-grammar.js','edito-b2-verbs.js'];
  const d=load(B2,'{w:EDITO_WORDS,x:EDITO_EXPR,g:EDITO_GRAMMAR,v:EDITO_VERBS}');
  const b1=load(['edito.js','edito-content.js','edito-data-4-12.js','edito-data-7-9.js','edito-data-10-12.js','edito-verbs-4-12.js'],'EDITO_WORDS');
  const norm=s=>s.toLowerCase().replace(/’/g,"'").trim();
  for(const [k,fields] of [['w','fr ipa ua en de theme'],['x','fr ua en de cat'],['v','fr ua en de example']]){
    const seen=new Set();
    d[k].forEach(c=>{ fields.split(' ').forEach(f=>assert(c[f]&&String(c[f]).trim(),k+' empty '+f+': '+c.fr));
      assert(!seen.has(norm(c.fr)),'duplicate '+k+': '+c.fr); seen.add(norm(c.fr)); });
  }
  const known=new Set(b1.map(w=>norm(w.fr)));
  d.w.forEach(w=>assert(!known.has(norm(w.fr)),'already in B1: '+w.fr));
  for(let u=1;u<=12;u++){ assert(d.w.some(w=>w.unit===u),'no words U'+u); assert(d.g.filter(g=>g.unit===u).length>=2,'grammar U'+u); }
  d.g.forEach(g=>(g.tables||[]).forEach(t=>t.rows.forEach(r=>assert.strictEqual(r.length,t.head.length,'table '+g.fr))));
  d.v.forEach(v=>T.forEach(t=>v.conj[t].forEach(f=>assert(f&&!/undefined|\s{2}/.test(f),v.fr+' '+t))));
  console.log('data ok:',d.w.length,'words,',d.x.length,'expressions,',d.g.length,'grammar,',d.v.length,'verbs');
}
/* every reflexive B1 card must carry its pronoun */
const v1=load(['edito.js','edito-content.js','edito-verbs-4-12.js','edito-verbs-extra.js'].flatMap(f=>f==='edito-verbs-4-12.js'?['edito-data-4-12.js','edito-data-7-9.js','edito-data-10-12.js',f]:[f]),'EDITO_VERBS');
v1.filter(v=>/^(se |s')/.test(v.fr)).forEach(v=>assert(/^je (me |m')/.test(v.conj['présent'][0]),'B1 reflexive: '+v.fr));
for(const v of ["s'expatrier","se déconnecter","s'entraîner","s'exprimer"]){
  const c=v1.find(x=>x.fr===v).conj, want=conjB2(v);
  Object.keys(c).forEach(t=>assert.deepStrictEqual(c[t],want[t],'B1 '+v+' / '+t));
}
/* no card twice in a B1 deck: progress is stored by its French text */
const B1=['edito.js','edito-content.js','edito-data-4-12.js','edito-data-7-9.js','edito-data-10-12.js','edito-verbs-4-12.js','edito-cahier-expr.js','edito-verbs-extra.js','edito-expr-extra.js','edito-words-extra.js'];
const all=load(B1,'{w:EDITO_WORDS,x:EDITO_EXPR,v:EDITO_VERBS}');
for(const k in all){ const seen=new Set(); all[k].forEach(c=>{ const f=c.fr.toLowerCase(); assert(!seen.has(f),'B1 duplicate '+k+': '+c.fr); seen.add(f); }); }

/* typed quiz answers */
const accepts=load(['edito-srs.js'],'(fr,a)=>answerVariants(fr).includes(normAnswer(a))');
for(const [fr,...ok] of [["l'enfance (f.)","l'enfance","L\u2019enfance"],["attachant(e)","attachant","attachante","attachant(e)"],
  ["le neveu, la nièce","le neveu","la nièce","le neveu, la nièce"],["le/la pote","le pote","la pote"],
  ["le grand-père = le papi","le papi","le grand-père"],["la pièce (de monnaie)","la pièce","la pièce de monnaie"],["(se) trahir","trahir","se trahir"],
  ["les algues (f. pl.)","les algues"]])
  ok.forEach(a=>assert(accepts(fr,a),fr+' <- '+a));
assert(!accepts("le neveu, la nièce","neveu") && !accepts("l'enfance (f.)","l'enfant"));
console.log('B1 decks:',all.w.length,all.x.length,all.v.length);
console.log('ok');
