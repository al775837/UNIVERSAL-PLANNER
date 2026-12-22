const assert=require('assert'),vm=require('vm'),fs=require('fs'),crypto=require('crypto').webcrypto;
const scope='https://example.test/planner/', handlers={},stores=new Map(), hits=[];
let online=true, claimed=false, activated=false, serverHTML=fs.readFileSync(__dirname+'/index.html','utf8');
const reqKey=x=>typeof x==='string'?x:x.url;
const cacheMock={async open(n){if(!stores.has(n))stores.set(n,new Map());let map=stores.get(n);return {async addAll(reqs){for(let r of reqs){let url=reqKey(r);let v=await fetchMock(r);if(!v.ok)throw Error('bad response');map.set(url,v.clone())}},async match(r){return map.get(reqKey(r))?.clone()},async put(r,v){map.set(reqKey(r),v.clone())}}},async keys(){return [...stores.keys()]},async delete(n){return stores.delete(n)}};
async function fetchMock(r){if(!online)throw Error('offline');let url=reqKey(r);hits.push(url);return new Response(url.endsWith('index.html')?serverHTML:url.endsWith('manifest.webmanifest')?fs.readFileSync(__dirname+'/manifest.webmanifest','utf8'):'asset',{status:200})}
const self={registration:{scope},location:{origin:'https://example.test'},clients:{async claim(){claimed=true}},async skipWaiting(){activated=true},addEventListener(n,fn){handlers[n]=fn}};
const ctx=vm.createContext({self,caches:cacheMock,crypto,TextEncoder,Uint8Array,Request,Response,URL,fetch:fetchMock,console});
vm.runInContext(fs.readFileSync(__dirname+'/sw.js','utf8'),ctx);
async function fire(n,extra={}){let p;handlers[n]({...extra,waitUntil(x){p=x},respondWith(x){p=x}});return await p}
async function pack(v,html){return {app:'universal-planner',protocol:1,version:v,html,sha256:Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(html))).toString('hex')}}
async function manual(p){let result;await fire('message',{data:{type:'MANUAL_UPDATE',package:p},ports:[{postMessage(x){result=x}}]});return result}
(async()=>{let checks=0;function ck(x){assert(x);checks++}
await fire('install');ck(stores.get('universal-planner-v1.0.14').size===5);await fire('activate');ck(claimed);
online=false;let r=await fire('fetch',{request:{method:'GET',url:scope+'index.html',mode:'navigate'}});ck((await r.text()).includes('content="1.0.14"'));
r=await fire('fetch',{request:{method:'GET',url:scope,mode:'navigate'}});ck((await r.text()).includes('content="1.0.14"'));
r=await fire('fetch',{request:{method:'GET',url:scope+'icon-192.png',mode:'same-origin'}});ck((await r.text())==='asset');
r=await fire('fetch',{request:{method:'GET',url:scope+'apple-touch-icon.png',mode:'same-origin'}});ck((await r.text())==='asset');
let p=await pack('1.0.15',serverHTML.replace('content="1.0.14"','content="1.0.15"'));ck((await manual(p)).ok);
r=await fire('fetch',{request:{method:'GET',url:scope,mode:'navigate'}});ck((await r.text()).includes('content="1.0.15"'));
ck(!(await manual(p)).ok);ck(!(await manual({...p,version:'1.0.16',sha256:'0'.repeat(64)})).ok);
r=await fire('fetch',{request:{method:'GET',url:scope,mode:'navigate'}});ck((await r.text()).includes('content="1.0.15"'));
await fire('message',{data:{type:'ACTIVATE_UPDATE'},ports:[]});ck(activated);
online=true;await fire('fetch',{request:{method:'GET',url:scope+'version.json?check=123',mode:'cors'}});ck(hits.at(-1).includes('version.json?check=123'));
console.log(checks+' service-worker simulated cache, offline navigation, manual update and integrity assertions passed.')
})().catch(e=>{console.error(e);process.exit(1)})
