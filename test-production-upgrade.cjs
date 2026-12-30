const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('http'),fs=require('fs'),path=require('path');
let upgrade=false;
const base=process.env.BASELINE_DIR||path.join(__dirname,'upgrade-baseline');
const prefix='/UNIVERSAL-PLANNER/';
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png'};
const server=http.createServer((req,res)=>{const url=new URL(req.url,'http://localhost').pathname;if(!url.startsWith(prefix)){res.writeHead(404).end();return}const f=path.join(upgrade?__dirname:base,url.slice(prefix.length)||'index.html');if(!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404).end();return}res.writeHead(200,{'Content-Type':mime[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});res.end(fs.readFileSync(f))});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width:400,height:780}});
await ctx.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.abort());
const page=await ctx.newPage(),url='http://127.0.0.1:'+server.address().port+prefix+'index.html';const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.goto(url);await page.waitForFunction(()=>navigator.serviceWorker.controller);
assert.equal(await page.evaluate(()=>APP_VERSION),'1.0.14');
const original=await page.evaluate(()=>{data.events.push({id:'legacy-event',title:'Legacy event',date:'2026-12-29',start:540,duration:60,all:false,cat:defaultCategory(),repeat:'none',person:'',notes:'',reminder:0});data.templates.push({id:'legacy-template',title:'Legacy template',cat:defaultCategory(),duration:60});data.settings.calendarStyle='square';save();localStorage.setItem('uc-test-calendar-v1','test-sentinel');return JSON.stringify(data)});
upgrade=true;
await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update()});
for(let i=0;i<100;i++){const state=await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();if(r.waiting){r.waiting.postMessage({type:'ACTIVATE_UPDATE'});return 'activated'}return (await caches.keys()).includes('universal-planner-v1.1.4')&&!r.installing?'ready':'pending'});if(state!=='pending')break;await page.waitForTimeout(100)}
for(let i=0;i<100;i++){const done=await page.evaluate(async()=>{const keys=await caches.keys();return keys.includes('universal-planner-v1.1.4')&&!keys.includes('universal-planner-v1.0.14')});if(done)break;await page.waitForTimeout(100)}
await page.reload();assert.equal(await page.evaluate(()=>APP_VERSION),'1.1.4');assert.equal(await page.evaluate(()=>JSON.stringify(data)),original);assert.equal(await page.evaluate(()=>localStorage.getItem('uc-test-calendar-v1')),'test-sentinel');
assert.equal(await page.evaluate(async()=> (await (await fetch('./manifest.webmanifest')).json()).id),prefix);
await ctx.setOffline(true);await page.reload();assert.equal(await page.evaluate(()=>JSON.stringify(data)),original);
await page.evaluate(()=>{data.events.push({...data.events[0],id:'offline-new',title:'Offline edit'});save()});await page.reload();assert(await page.evaluate(()=>data.events.some(e=>e.id==='offline-new')));
assert.deepEqual(errors,[]);console.log('PASS: actual v1.0.14 to v1.1.4 service-worker upgrade; same storage, manifest and legacy content; test data untouched; offline restart and new event persisted.');
}finally{await browser?.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
