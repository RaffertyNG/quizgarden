const DB_NAME='QuizGardenDB', DB_VERSION=1;
const STORES=['quizzes','questions','attempts','bookmarks','settings'];
let db;
function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{const d=req.result;for(const s of STORES){if(!d.objectStoreNames.contains(s))d.createObjectStore(s,{keyPath:s==='settings'?'key':'id'});}};req.onsuccess=()=>{db=req.result;resolve(db)};req.onerror=()=>reject(req.error)})}
function txStore(name,mode='readonly'){return db.transaction(name,mode).objectStore(name)}
function getAll(name){return new Promise((res,rej)=>{const r=txStore(name).getAll();r.onsuccess=()=>res(r.result||[]);r.onerror=()=>rej(r.error)})}
function put(name,item){return new Promise((res,rej)=>{const r=txStore(name,'readwrite').put(item);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
function remove(name,id){return new Promise((res,rej)=>{const r=txStore(name,'readwrite').delete(id);r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
function clearStore(name){return new Promise((res,rej)=>{const r=txStore(name,'readwrite').clear();r.onsuccess=()=>res();r.onerror=()=>rej(r.error)})}
async function saveStatus(){const e=document.getElementById('saveStatus');if(e)e.textContent='All changes saved'}
async function loadAll(){const out={};for(const s of STORES)out[s]=await getAll(s);return out}
async function replaceAll(data){const t=db.transaction(STORES,'readwrite');for(const s of STORES){const st=t.objectStore(s);st.clear();for(const item of (data[s]||[]))st.put(item)}return new Promise((res,rej)=>{t.oncomplete=res;t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
async function mergeAll(data){const t=db.transaction(STORES,'readwrite');for(const s of STORES){const st=t.objectStore(s);for(const item of (data[s]||[]))st.put(item)}return new Promise((res,rej)=>{t.oncomplete=res;t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
