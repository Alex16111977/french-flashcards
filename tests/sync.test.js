/* node tests/sync.test.js: progress of two devices becomes one */
const fs=require('fs'), path=require('path'), assert=require('assert'), R=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const S=new Function(R('sync.js')+'return {joinProgress,countProgress,packProgress,unpackProgress,syncKey}')();
const J=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='string'?v:JSON.stringify(v)])), P=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>{ try{ return [k,JSON.parse(v)]; }catch(e){ return [k,v]; } }));
const phone=J({'edito.srs.edito-words':{a:{box:2,reps:2,due:90,last:50},b:{box:1,reps:1,due:20,last:10},only:{box:1,reps:1,due:5,last:5},back:{box:0,reps:0,due:0,at:80}},
  'fr.progress.edito-words':{known:['a','old','only'],unknown:['b','clash']}, 'fr.mistakes':{m1:{n:2,ok:0,last:10},m2:{n:1,ok:0,last:10},seed:{n:1,ok:0,last:0}}, 'fr.mistakes.gone':{m3:40},
  'edito.streak':{last:'2026-12-31',streak:1,today:5,totalReviews:9}, 'fr.read':['B1-1'], 'fr.exercises':{level:'A2',best:{x:50,y:90}}, 'fr.skip':{day:'2026-12-31','edito-words':['s1']}, 'fr.today':{day:'2026-12-31',ids:['cards','train'],done:['cards']}, 'fr.level':'A2', secret:'no'});
const mac=J({'edito.srs.edito-words':{a:{box:0,reps:3,due:70,last:60},b:{box:0,reps:0,due:0,at:30,out:1},back:{box:0,reps:0,due:0,at:70,out:1}},
  'fr.progress.edito-words':{known:['b','clash','back'],unknown:['a']}, 'fr.mistakes':{m1:{n:5,ok:1,last:30},m3:{n:1,ok:0,last:20}}, 'fr.mistakes.gone':{m2:20},
  'edito.streak':{last:'2026-12-30',streak:6,today:2,totalReviews:40}, 'fr.read':['A1-1'], 'fr.exercises':{best:{x:80}}, 'fr.skip':{day:'2026-12-31','edito-words':['s2']}, 'fr.today':{day:'2026-12-30',done:['mistakes']}, 'fr.level':'B1', 'fr.cards.dir':'ua'});
const x=P(S.joinProgress(phone,mac)), y=P(S.joinProgress(mac,phone)), srs=x['edito.srs.edito-words'];
assert.deepEqual([srs.a.box,srs.b.out,srs.only.box,srs.back.out],[0,1,1,undefined]);           // the later answer; «Уже знаю» and its return
assert.deepEqual(x['fr.progress.edito-words'],{known:['b','old','only'],unknown:['a','clash']});
assert.deepEqual([Object.keys(x['fr.mistakes']).sort(),x['fr.mistakes'].m1.n],[['m1','seed'],5]);  // solved mistakes stay away
assert.deepEqual(x['edito.streak'],{last:'2026-12-31',streak:7,today:5,totalReviews:40});
assert.deepEqual(x['fr.exercises'],{level:'A2',best:{x:80,y:90}}); assert.deepEqual(x['fr.skip']['edito-words'].sort(),['s1','s2']); assert.deepEqual(x['fr.today'].done,['cards']);
assert.deepEqual([x['fr.level'],y['fr.level'],x['fr.cards.dir'],x.secret],['A2','B1','ua',undefined]);
/* both ways gives the same progress, and a second time changes nothing */
const same=o=>{ const {'fr.level':a,'fr.cards.dir':b,'fr.skip':c,...r}=o; return r; };
assert.deepEqual(same(x),same(y)); assert.deepEqual(P(S.joinProgress(J(x),mac)),x); assert.deepEqual(same(P(S.joinProgress(mac,J(x)))),same(x));
assert.deepEqual(S.countProgress(J(x)),{cards:2,out:1,hard:2,mistakes:2});
/* broken data does no harm */
assert.deepEqual(P(S.joinProgress(J({'edito.srs.edito-words':{a:{box:2,reps:1,due:1,last:1}}}),{'edito.srs.edito-words':'[1','fr.mistakes':'null','fr.read':'{}'}))['edito.srs.edito-words'],{a:{box:2,reps:1,due:1,last:1}});
(async()=>{
  const big=J({'edito.srs.edito-b2-words':Object.fromEntries(Array.from({length:3000},(_,k)=>['l’été '+k,{box:k%6,reps:k%9,due:1798718719214+k*7919,last:1798718719214-k*6007}])), secret:'x'}), code=await S.packProgress(big);
  assert(/^FR1\.[\w-]+$/.test(code)); const back=await S.unpackProgress('\n '+code.replace(/.{70}/g,'$&\n')); assert.equal(back.data['edito.srs.edito-b2-words'],big['edito.srs.edito-b2-words']); assert(!('secret' in back.data));
  for(const bad of ['','hello','FR1.abc',code.slice(0,-40),code.slice(0,500)]) assert.equal(await S.unpackProgress(bad),null);
  console.log('ok: progress of two devices, code for 3000 cards:',Math.round(code.length/1024),'KB');
})();
