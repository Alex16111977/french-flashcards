/* node tests/pages.test.js: every page loads files that exist, and no name is declared twice */
const fs=require('fs'), path=require('path'), assert=require('assert'), ROOT=path.join(__dirname,'..');
const R=f=>fs.readFileSync(path.join(ROOT,f),'utf8'), pages=fs.readdirSync(ROOT).filter(f=>/\.html$/.test(f)&&f!=='index.old.html');
for(const p of pages){
  const parts=[...R(p).matchAll(/<script(?: src="([^"]+)")?>([^]*?)<\/script>/g)].map(m=>m[1]?(assert(fs.existsSync(path.join(ROOT,m[1])),p+': '+m[1]),[m[1],R(m[1])]):[p,m[2]]);
  try{ new Function('return (async()=>{'+parts.map(x=>x[1]).join('\n;')+'\n})'); }catch(e){ assert.fail(p+': '+e.message); }
  const seen=new Map(); for(const [f,src] of parts) for(const m of src.matchAll(/^function (\w+)/gm)){ assert(!seen.has(m[1])||seen.get(m[1])===f,`${p}: ${m[1]} in ${seen.get(m[1])} and ${f}`); seen.set(m[1],f); }
}
const links=[...R('shared.js').matchAll(/href:'([^']+)'/g)].map(m=>m[1].split('?')[0]); links.forEach(l=>assert(pages.includes(l),l)); /* old addresses only lead to the new pages */
pages.filter(p=>!/http-equiv="refresh"/.test(R(p))).forEach(p=>assert(links.includes(p),'not in the menu: '+p));
for(const p of pages){ const m=R(p).match(/content="0;url=([^"]+)"/); if(m) assert(links.includes(m[1]),p); }
/* «Продовжити»: every page with cards or a quiz keeps the place and reads it back */
const cards=pages.filter(p=>/id="okBtn"|id="modes"/.test(R(p))&&/^edito/.test(p)); assert.equal(cards.length,16);
cards.forEach(p=>assert(/Place\.resume\(/.test(R(p))&&/Place\.detail=/.test(R(p))||/startQuiz\(\)/.test(R(p)),p+': no place'));
console.log('ok:',pages.length,'pages');
