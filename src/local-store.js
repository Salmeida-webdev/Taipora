// Local browser storage. IndexedDB keeps a durable copy of the synchronous UI cache.
const prefix='taipora:';
let db=null;
function write(key,value){if(!db)return;try{const tx=db.transaction('state','readwrite');tx.objectStore('state').put(value,key)}catch{}}
export const storage={
 get(key,fallback){try{return JSON.parse(localStorage.getItem(prefix+key))??fallback}catch{return fallback}},
 set(key,value){try{localStorage.setItem(prefix+key,JSON.stringify(value))}catch{}write(key,value)}
};
export async function initializeStore(){
 if(!('indexedDB' in window))return;
 await new Promise(resolve=>{
  let done=false;
  const finish=()=>{if(!done){done=true;clearTimeout(timeout);resolve()}};
  const timeout=setTimeout(finish,1500);
  let request;try{request=indexedDB.open('taipora-local',1)}catch{finish();return}
  request.onupgradeneeded=()=>{if(!request.result.objectStoreNames.contains('state'))request.result.createObjectStore('state')};
  request.onerror=finish;request.onblocked=finish;
  request.onsuccess=()=>{
   if(done){request.result.close();return}
   db=request.result;db.onversionchange=()=>{db.close();db=null};
   try{
    let tx=db.transaction('state','readonly'),cursor=tx.objectStore('state').openCursor();
    cursor.onsuccess=()=>{let c=cursor.result;if(!c)return;try{if(localStorage.getItem(prefix+c.key)===null)localStorage.setItem(prefix+c.key,JSON.stringify(c.value))}catch{}c.continue()};
    tx.oncomplete=()=>{try{for(let i=0;i<localStorage.length;i++){let k=localStorage.key(i);if(k?.startsWith(prefix)){let v=JSON.parse(localStorage.getItem(k));write(k.slice(prefix.length),v)}}}catch{}finish()};
    tx.onerror=finish;tx.onabort=finish;
   }catch{finish()}
  };
 });
}

export async function clearLocalStore(){
 try{for(let i=localStorage.length-1;i>=0;i--){let k=localStorage.key(i);if(k?.startsWith(prefix))localStorage.removeItem(k)}}catch{}
 if(db)await new Promise(resolve=>{try{let tx=db.transaction('state','readwrite');tx.objectStore('state').clear();tx.oncomplete=tx.onerror=tx.onabort=()=>resolve()}catch{resolve()}});
}
