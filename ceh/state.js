'use strict';
const $ = id => document.getElementById(id);
const iconPaths = {
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
 flag:'M5 22V4q4-3 8-1t7 0v11q-3 2-7 0t-8 1',
 case:'M5 6h14q2 0 2 2v11q0 2-2 2H5q-2 0-2-2V8q0-2 2-2ZM8 6V4q0-2 2-2h4q2 0 2 2v2M3 11q9 5 18 0M12 12v3',
 send:'M21 3 3 10l8 3 3 8zM11 13 21 3',
 cloud:'M7 18H6a5 5 0 0 1-1-9.9 7.1 7.1 0 0 1 13.5 1A4.5 4.5 0 0 1 18 18h-1M12 21V11m-4 4 4-4 4 4',
 moon:'M21 14A9.2 9.2 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
 calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18',
 checklist:'M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 2h6v5H9zM8 14l3 3 5-6',
 down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',left:'M15 6l-6 6 6 6',arrow:'M4 12h16m-6-6 6 6-6 6',
 plus:'M5 12h14M12 5v14',check:'M4 12l5 5L20 6',close:'M6 6l12 12M6 18 18 6',
 link:'M6 18 18 6M7 6h11v11',copy:'M9 9h12v12H9ZM5 15H3V3h12v2',
 backup:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v6l3 1',
 pencil:'M4 16 16 4q2-2 4 0t0 4L8 20l-5 1zM14 6l4 4',
 note:'M4 3h16v13l-5 5H4zM15 21v-5h5M8 8h8M8 12h5'
};
const icon = id => '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+iconPaths[id]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const esc = s => String(s ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const pad = i => String(i).padStart(2,'0');
const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(10)),b=>b.toString(16).padStart(2,'0')).join('');
const link = (url,title) => '<a class="external" target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(title)+icon('link')+'</a>';
const ref = id => link(sources[id][1],sources[id][0]);
const storageKey = 'ceh-path-v1';
const fields = ['done','notes','scores'];
const fresh = () => ({version:'ceh-1',done:{},notes:{},scores:{}});
const originalTasks=()=>Array.from({length:90},(_,i)=>({id:'d'+(i+1)}));
const done=t=>Boolean(get('done',t.id));
let remotePending=false;
let db = fresh(), broken = false, localFailed = false, toastTimeout;
let auth = '', busy = false, syncFailed = false, syncTimer, dirty = false, connecting = false;
function valid(data) {
 if(data?.version !== 'ceh-1') throw Error('Unknown backup version.');
 const clean = fresh();
 for(const key of fields) {
  const group=data[key];
  if(!group || typeof group!=='object' || Array.isArray(group)) throw Error('Invalid progress file.');
  for(const [id,record] of Object.entries(group)) {
   if(!/^[a-z0-9-]{1,80}$/.test(id) || Object.hasOwn(Object.prototype,id) || !Number.isSafeInteger(record?.t) || record.t < 1) throw Error('Invalid progress record.');
   const v = record.v;
   if(key==='done' && typeof v!=='boolean' ||
     key==='notes' && (typeof v!=='string'||v.length>5000) ||
     key==='scores' && (!/^(m([1-9]|1[0-9]|2[0-2])|classic|hybrid)$/.test(id)||!isResult(v,id))) throw Error('Invalid progress entry.');
   clean[key][id]={t:record.t,v};
  }
 }
 return clean;
}
function get(field,id) { return db[field][id]?.v; }
function merge(other) {
 let changed = false;
 for(const key of fields) for(const [id,r] of Object.entries(other[key])) {
  const old = db[key][id];
  if(!old || r.t > old.t || (r.t===old.t && JSON.stringify(r.v)>JSON.stringify(old.v))) {
   db[key][id] = r;
   changed = true;
  }
 }
 return changed;
}
function persist() {
 if(broken) return;
 try { localStorage.setItem(storageKey,JSON.stringify(db)); localFailed=false; }
 catch { localFailed=true; }
}
function set(field,id,v) {
 db[field][id]={v,t:Math.max(Date.now(),(db[field][id]?.t||0)+1)};
 persist();
 if(auth || connecting) {dirty=true; schedule();}
 statusText();
}
function toast(message) {
 clearTimeout(toastTimeout);
 $('toast').textContent=message;
 $('toast').hidden=false;
 toastTimeout=setTimeout(()=>$('toast').hidden=true,3200);
}
function statusText() {
 const alert = broken ? 'Cannot read local progress. Export any new changes before leaving.' :
 localFailed ? 'Could not save in this browser. Export a backup before leaving.' :
 syncFailed ? 'Sync paused. Your local changes are still here. Open Sync devices to reconnect.' : '';
 $('warn').hidden=!alert;
 $('warn').textContent=alert;
 $('sync').classList.toggle('err',syncFailed);
 $('sync').querySelector('span').textContent=connecting?'Connecting…':syncFailed?'Retry sync':!auth?'Sync devices':dirty?'Saving…':'Connected';
 $('saving').textContent=broken||localFailed?'Local save unavailable':!auth?'Saved on this device':dirty?'Saving to GitHub…':'Synced with GitHub';
}
function showDialog(title,html) {
 $('modalTitle').textContent=title;
 $('formArea').innerHTML=html;
 $('modal').showModal();
}
function closeDialog() { $('modal').close(); }
$('close').onclick=closeDialog;
$('modal').onclose=()=>{
 $('formArea').replaceChildren();
 if(remotePending) {remotePending=false;render();}
};
function theme(dark) {
 document.documentElement.classList.toggle('dark',dark);
 $('mode').innerHTML=icon(dark?'sun':'moon');
 $('mode').title=dark?'Light mode':'Dark mode';
 $('mode').setAttribute('aria-label',$('mode').title);
}
$('mode').onclick=()=>{
 const dark=!document.documentElement.classList.contains('dark');
 theme(dark);
 try {localStorage.setItem('ceh-theme',dark?'dark':'light');}catch{}
};

// Store the tracker separately from the notes application. Keep credentials in memory only.
const repository = 'https://api.github.com/repos/BINEET0418/Create-my-notes-data';
const endpoint = repository+'/contents/ceh-progress-v1.json';
const encoder = new TextEncoder();
function pack(obj) {
 const bytes=encoder.encode(JSON.stringify(obj));
 if(bytes.length>950000)throw Error('Tracker exceeds the sync limit. Export a backup and shorten long notes.');
 let result='';
 for(let i=0;i<bytes.length;i+=8192)result+=String.fromCharCode(...bytes.subarray(i,i+8192));
 return btoa(result);
}
function unpack(content) {
 return valid(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(content),c=>c.charCodeAt(0)))));
}
async function request(path,token,body) {
 return fetch(path,{method:body?'PUT':'GET',cache:'no-store',redirect:'error',credentials:'omit',signal:AbortSignal.timeout(20000),
  headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json',...(body?{'Content-Type':'application/json'}:{})},
  body:body?JSON.stringify(body):undefined});
}
function schedule() {
 clearTimeout(syncTimer);
 if(auth)syncTimer=setTimeout(sync,1200);
}
function refreshRemoteChanges() {
 if($('modal').open||document.activeElement.matches('input,textarea,select'))remotePending=true;
 else {remotePending=false;render();}
}
document.addEventListener('focusout',()=>setTimeout(()=>{
 if(remotePending&&!$('modal').open&&!document.activeElement.matches('input,textarea,select')){remotePending=false;render();}
},100));
function showError(msg) {
 if($('syncError'))$('syncError').textContent=msg;
 else toast(msg);
}
function failure(error) {
 const code=Number(error.message);
 if([401,403,404].includes(code)) return 'Check that your token has Contents read and write access to the private data repository.';
 if(code===409||code===422) return 'The remote file changed during sync. Reconnect to merge the latest edits.';
 if(error.message==='private')return 'Sync requires the private data repository. No progress was sent.';
 return 'Sync could not finish. Check your connection, token and progress file. Export a backup before retrying.';
}
async function sync() {
 if(!auth||busy||broken)return;
 busy=true;
 const token=auth;
 let redraw=false;
 try {
  for(let attempt=0;attempt<3;attempt++) {
   const meta=await request(repository,token);
   if(!meta.ok)throw Error(meta.status);
   const info=await meta.json();
   if(info.private!==true || info.full_name.toLowerCase()!=='bineet0418/create-my-notes-data')throw Error('private');
   const result=await request(endpoint,token);
   if(!result.ok && result.status!==404)throw Error(result.status);
   const file=result.ok?await result.json():null;
   if(file && (!file.sha || !file.content || file.type!=='file'))throw Error('file');
   const remote=file?unpack(file.content):fresh();
   if(token!==auth) return;
   if(merge(remote)){persist();redraw=true;}
   const changed=fields.some(key=>Object.entries(db[key]).some(([id,r])=>{
    const other=remote[key][id];
    return !other || r.t!==other.t || JSON.stringify(r.v)!==JSON.stringify(other.v);
   }));
   dirty=false;
   if(changed) {
    const upload=await request(endpoint,token,{message:'Update learning progress',content:pack(db),...(file?{sha:file.sha}:{})});
    if(!upload.ok) {
     if([409,422].includes(upload.status)&&attempt<2)continue;
     throw Error(upload.status);
    }
   }
   break;
  }
  if(connecting) {
   if($('modal').open && $('syncError')) closeDialog();
   toast('Connected to private GitHub sync');
  } else if($('syncResult'))$('syncResult').textContent='Up to date';
  syncFailed=false;
 } catch(err) {
  auth='';
  dirty=false;
  syncFailed=true;
  showError(failure(err));
 } finally {
  busy=false;connecting=false;
  if(redraw)refreshRemoteChanges();
  if(dirty && auth)schedule();
  statusText();
  if($('connectBtn')){$('connectBtn').disabled=false;$('connectBtn').textContent='Connect & merge';}
  if($('syncNow')){$('syncNow').disabled=false;}
  if(!auth && $('disconnect')){openSync();showError('Sync paused. Reconnect to try again.');}
 }
}
function openSync() {
 let main=auth?
 '<p>Connected to the private repository for this page session. Changes sync after edits and when you return to this tab.</p><div class="flex"><button class="action" id="syncNow">Sync now</button><button class="borderBtn" id="disconnect">Disconnect</button></div><p id="syncResult" role="status"></p>':
 '<p>Progress saves in this browser. To sync the full tracker, connect on each device using the same private GitHub repository.</p><details><summary>How to set up GitHub sync</summary><ol><li>Open <a href="https://github.com/settings/personal-access-tokens/new" rel="noreferrer" target="_blank">GitHub token settings ↗</a> as the repository owner. Create a short-lived fine-grained token.</li><li>Choose <b>Only select repositories</b> and select <b>Create-my-notes-data</b> only. Set <b>Contents</b> to <b>Read and write</b>.</li><li>Paste it below on a trusted device. Reconnect after reloading or closing this page. Keep the token in your password manager.</li></ol></details><form id="connection"><label style="margin-top:14px">Fine-grained GitHub token<input type="password" required autocomplete="off" id="credential" placeholder="Paste token here"></label><button class="action" id="connectBtn" '+(connecting||broken?'disabled':'')+'>'+(connecting?'Connecting…':'Connect &amp; merge')+'</button></form>';
 showDialog('Sync & backup',main+'<p id="syncError" role="alert" class="error"></p><p>Sync merges completed days, notes and the latest submitted results into <b>ceh-progress-v1.json</b>. For the same entry, the latest device timestamp wins. Unfinished quizzes and exam answers stay in this browser. The token stays in memory. The repository history may retain earlier edits.</p><hr><h3>Transfer checkmarks</h3><p>Copy a snapshot to open on another device. Anyone with the link can see your completed days. It excludes notes and scores.</p><button class="borderBtn" id="share">'+icon('copy')+'Copy progress link</button><p id="copyStatus" role="status"></p><hr><h3>Full backup</h3><p>Export completed days, notes and submitted results to a private JSON file. Import merges the newest version of each entry.</p><div class="flex"><button class="borderBtn" id="exportData">Export file</button><button class="borderBtn" id="importData">Import file</button></div><input type="file" id="file" hidden accept=".json,application/json"><p id="fileStatus" role="status"></p>');
 if($('connection'))$('connection').onsubmit=async e=>{
  e.preventDefault();
  if(busy||broken)return;
  const token=$('credential').value.trim();
  $('credential').value='';
  if(!token)return;
  auth=token;connecting=true;syncFailed=false;statusText();
  $('connectBtn').disabled=true;$('connectBtn').textContent='Connecting…';$('syncError').textContent='';
  await sync();
 };
 if($('syncNow'))$('syncNow').onclick=()=>{
  if(busy)return;
  $('syncNow').disabled=true;$('syncResult').textContent='Syncing…';sync();
 };
 if($('disconnect'))$('disconnect').onclick=()=>{
  if(busy||dirty){$('syncResult').textContent='Wait for the current save to finish.';return;}
  auth='';clearTimeout(syncTimer);statusText();closeDialog();toast('Disconnected');
 };
 $('exportData').onclick=()=>{
  const a=document.createElement('a');
  a.download='ceh-path-'+new Date().toISOString().slice(0,10)+'.json';
  a.href=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 };
 $('importData').onclick=()=>$('file').click();
 $('file').onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try {
   if(file.size>10000000)throw Error('size');
   const other=valid(JSON.parse(await file.text()));
   if(!confirm('Merge this backup? Newer entries replace older versions.'))return;
   if(merge(other)){persist();if(auth){dirty=true;schedule();}render();}
   closeDialog();toast('Backup merged');
  }catch{if($('fileStatus'))$('fileStatus').textContent='Choose a valid AppSec Path JSON backup.';}
 };
 $('share').onclick=async()=>{
  const ids=originalTasks().filter(done).map(t=>t.id);
  if(!ids.length){$('copyStatus').textContent='Check at least one day first.';return;}
  const url=location.href.split('#')[0]+'#progress='+ids.join('.');
  try{await navigator.clipboard.writeText(url);$('copyStatus').textContent='Link copied. Open on your other device and select Add checkmarks.';}
  catch{if($('copyStatus')){$('copyStatus').innerHTML='<input readonly aria-label="Progress link" value="'+esc(url)+'">';$('copyStatus').firstChild.select();}}
 };
}
function incoming() {
 if(!location.hash.startsWith('#progress='))return;
 const ids=new Set(location.hash.slice(10).split('.'));
 const added=originalTasks().filter(t=>ids.has(t.id)&&!done(t));
 history.replaceState(null,'',location.pathname+location.search+'#daily');
 if(!added.length){toast('No new checkmarks to add');return;}
 showDialog('Import progress','<p>This snapshot adds '+added.length+' completed days to your tracker. Existing checkmarks will stay in place.</p><div class="actions flex"><button id="ignore" class="borderBtn">Cancel</button><button class="action" id="accept">Add checkmarks</button></div>');
 $('ignore').onclick=closeDialog;
 $('accept').onclick=()=>{added.forEach(t=>set('done',t.id,true));closeDialog();render();toast('Checkmarks added');};
}
window.addEventListener('hashchange',incoming);
$('sync').onclick=$('backup').onclick=openSync;
window.addEventListener('storage',e=>{
 if(e.key!==storageKey||!e.newValue||broken)return;
 try {if(merge(valid(JSON.parse(e.newValue)))){persist();refreshRemoteChanges();if(auth){dirty=true;schedule();}}}catch{}
});
window.addEventListener('focus',()=>{if(auth&&!busy)schedule();});
setInterval(()=>{if(auth&&!busy&&!document.hidden)sync();},60000);
window.addEventListener('beforeunload',e=>{
 if((auth&&(dirty||busy))||localFailed){e.preventDefault();e.returnValue=true;}
});
function loadState(){
try {
 const raw=localStorage.getItem(storageKey);
 if(raw!==null)db=valid(JSON.parse(raw));
 theme(localStorage.getItem('ceh-theme')==='dark');
}catch{broken=true;theme(false);}
}
