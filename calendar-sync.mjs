// TEST: not yet connected to the approved calendar UI.
// Caller must enforce verified account selection and clear active UI on sign-out.
const TYPES = ["event","item","template","preferences"];
const clone = x => structuredClone(x);
const canonical = x => x === null || typeof x !== "object" ? JSON.stringify(x) :
  Array.isArray(x) ? "["+x.map(canonical).join(",")+"]" :
  "{"+Object.keys(x).sort().map(k=>JSON.stringify(k)+":"+canonical(x[k])).join(",")+"}";
const equal = (a,b) => canonical(a) === canonical(b);
export function recordKey(kind,id) {
  if (!TYPES.includes(kind) || typeof id !== "string" || !id || id.length > 200) throw Error("Invalid record identity");
  return kind+":"+encodeURIComponent(id);
}
function userKey(uid) {
  if (typeof uid !== "string" || !uid || uid.includes("/") || uid === "." || uid === "..") throw Error("Invalid account");
  return "account:"+uid;
}
function request(req) { return new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);}); }
export async function openCalendarJournal() {
  const req=indexedDB.open("universal-calendar-sync-v1",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("profiles");
  const db=await request(req);
  // One atomic value per profile: base revisions, unsent edits, and local calendar data.
  function access(mode,key,fn) {
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("profiles",mode),store=tx.objectStore("profiles");
      let result;
      tx.oncomplete=()=>resolve(result);
      tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error("Storage transaction aborted"));
      const get=store.get(key);
      get.onsuccess=()=>{try{result=fn(get.result,store);}catch(e){reject(e);tx.abort();}};
    });
  }
  return {
    load(uid) { return access("readonly",userKey(uid),value=>value?clone(value):null); },
    update(uid,mutate) { const key=userKey(uid);return access("readwrite",key,(value,store)=>{
      const next=mutate(value?clone(value):null);
      if (!next || typeof next!=="object") throw Error("Invalid profile");
      store.put(clone(next),key);return clone(next);
    }); },
    forget(uid) { const key=userKey(uid);return access("readwrite",key,(_,store)=>{store.delete(key);return true;}); },
    close(){db.close();}
  };
}
// Construct a three-way record plan. A concurrent edit or deletion never silently wins.
export function reconcile(base,local,remote) {
  const keys=new Set([...Object.keys(base),...Object.keys(local),...Object.keys(remote)]);
  const pull=[],push=[],conflicts=[];
  for(const key of keys) {
    const b=Object.hasOwn(base,key)?base[key]:null;
    const l=Object.hasOwn(local,key)?local[key]:null;
    const r=Object.hasOwn(remote,key)?remote[key]:null;
    const payload=x=>x===null||x.deleted?null:{kind:x.kind,payload:x.payload};
    const lc=!equal(payload(l),payload(b)),rc=!equal(payload(r),payload(b));
    if (equal(payload(l),payload(r))) continue;
    if (!lc && rc) pull.push({key,record:clone(r)});
    else if (lc && !rc) push.push({key,record:clone(l),expectedRevision:r?.revision??0});
    else conflicts.push({key,base:clone(b),local:clone(l),remote:clone(r)});
  }
  return {pull,push,conflicts};
}
// Transactional compare-and-set: protects against a remote edit after reconciliation.
// The approved Firestore rules require a verified UID, increasing revision and server timestamp.
export function createCloudRecords({db,sdk,account}) {
  const assertAccount=uid=>{
    if(!account()||account().uid!==uid)throw Error("Account changed; synchronization canceled");
    userKey(uid);
  };
  return Object.freeze({
    async read(uid) {
      assertAccount(uid);
      const snap=await sdk.getDocsFromServer(sdk.collection(db,"users",uid,"records"));
      assertAccount(uid);
      return Object.fromEntries(snap.docs.map(d=>[d.id,d.data()]));
    },
    async write(uid,key,kind,payload,deleted,expectedRevision) {
      assertAccount(uid);
      if (!TYPES.includes(kind)||!key.startsWith(kind+":")||key.includes("/")||
          !Number.isSafeInteger(expectedRevision)||expectedRevision<0) throw Error("Invalid change");
      const ref=sdk.doc(db,"users",uid,"records",key);
      const revision=await sdk.runTransaction(db,async tx=>{
        assertAccount(uid);
        const old=await tx.get(ref);
        assertAccount(uid);
        const current=old.exists()?old.data().revision:0;
        if(current!==expectedRevision)throw Error("Concurrent change; review before retrying");
        if(old.exists()&&old.data().kind!==kind)throw Error("Record kind mismatch");
        tx.set(ref,{kind,payload:deleted?{}:clone(payload),deleted:Boolean(deleted),revision:current+1,updatedAt:sdk.serverTimestamp()});
        return current+1;
      });
      assertAccount(uid);return revision;
    }
  });
}
