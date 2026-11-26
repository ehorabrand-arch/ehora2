const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.argv[2]);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
const only=process.argv[3];const N=22*30;
const ts=only?only.split(',').map(Number):[...Array(N).keys()].map(i=>i/30);
for(let i=0;i<ts.length;i++){await p.evaluate(t=>render(t),ts[i]);await p.screenshot({path:(only?'work/still_'+ts[i]:'work/f/'+String(i).padStart(4,'0'))+'.png'});}
await b.close()})();
