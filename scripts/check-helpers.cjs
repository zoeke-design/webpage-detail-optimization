const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=require('node:path').resolve(__dirname,'..');
const code=fs.readFileSync(root+'/scripts/compare-components.js','utf8');
function element(changes={}){const style={visibility:'visible',opacity:'1',fontFamily:'system-ui',fontSize:'16px',fontWeight:'500',lineHeight:'24px',letterSpacing:'0px',paddingTop:'8px',paddingRight:'16px',paddingBottom:'8px',paddingLeft:'16px',columnGap:'8px',rowGap:'8px',...changes.style};return {style,getClientRects:()=>[{}],getBoundingClientRect:()=>({width:changes.width??120,height:changes.height??40}),querySelector:()=>changes.noIcon?null:{getBoundingClientRect:()=>({width:18,height:18})}};}
const a=element(),b=element({width:220});let fixtures={'#a':[a],'#b':[b]};
const compare=vm.runInNewContext(code,{document:{querySelectorAll:s=>fixtures[s]||[]},getComputedStyle:e=>e.style});
assert.equal(compare(['#a','#b']).complete,true);assert.equal(compare(['#a','#b']).differences.length,0);
fixtures['#b']=[element({height:48,style:{fontSize:'18px'}})];assert.deepEqual(Array.from(compare(['#a','#b']).differences,x=>x.property),['height','fontSize']);
fixtures['#b']=[element({height:40.5})];assert.equal(compare(['#a','#b']).differences.length,0);
assert.equal(compare(['#a','#b'],0).differences.length,1);
fixtures['#b']=[element({noIcon:true})];assert.equal(compare(['#a','#b']).differences.length,2);
fixtures['#b']=[a,b];assert.equal(compare(['#a','#b']).complete,false);assert.equal(compare(['#a','#missing']).complete,false);
fixtures['#b']=[element({style:{visibility:'hidden'}})];assert.equal(compare(['#a','#b']).items[1].status,'not-visible');
assert.throws(()=>compare(['#a']),/2–20/);assert.throws(()=>compare(['#a','#b'],-1),/Invalid/);
for(const file of ['layout-cases.html','interaction-cases.html','page-checks.html']){const html=fs.readFileSync(root+'/examples/'+file,'utf8');for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);}
console.log('Component helper: 10 behavioral checks passed; three example scripts parsed.');
