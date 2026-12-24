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
const ref = id => link(resources[id][1],resources[id][0]);
const phases = ['Foundations','Secure development','Career transition'];
const names = ['Your first API','Threat modeling','Authentication','Authorization','Input & output','Logs & triage','Security in CI','Feature review','Portfolio','Recruiter visibility','Job search','Next steps'];
const stages = ['Saved','Applied','Screening','Interview','Offer','Closed'];
const storageKey = 'appsec-path-v1';
const weekKey = 'appsec-week';
const fields = ['done','notes','extra','jobs','drafts'];
const fresh = () => ({version:1,done:{},notes:{},extra:{},jobs:{},drafts:{}});
let db = fresh(), broken = false, localFailed = false, toastTimeout;
let selected = 0, filter = 'all', expanded = '', jobFilter = '', page, remotePending = false;
let auth = '', busy = false, syncFailed = false, syncTimer, dirty = false, connecting = false;
function valid(data) {
 if(data?.version !== 1) throw Error('Unknown backup version.');
 const clean = fresh();
 for(const key of fields) {
  const group=data[key];
  if(!group || typeof group!=='object' || Array.isArray(group)) throw Error('Invalid progress file.');
  for(const [id,record] of Object.entries(group)) {
   if(!/^[a-z0-9-]{1,80}$/.test(id) || Object.hasOwn(Object.prototype,id) || !Number.isSafeInteger(record?.t) || record.t < 1) throw Error('Invalid progress record.');
   const v = record.v;
   if(key==='done' && typeof v!=='boolean' ||
     ['notes','drafts'].includes(key) && typeof v!=='string' ||
     key==='extra' && v!==null && (!v || !Number.isInteger(v.week) || !weeks[v.week] || typeof v.title!=='string' || typeof v.a!=='string' || !Number.isFinite(v.min)) ||
     key==='jobs' && v!==null && (!v || !stages.includes(v.stage) || !['company','role','url','next','memo'].every(f=>typeof v[f]==='string'))) throw Error('Invalid entry in progress file.');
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
function allTasks(i) {
 return weeks[i].tasks.concat(Object.entries(db.extra).filter(([,r])=>r.v?.week===i).map(([id,r])=>({...r.v,id,kind:'Custom',b:'',proof:'',refs:[]})));
}
const done = t => !!get('done',t.id);
const count = tasks => tasks.filter(done).length;
const course = () => weeks.flatMap((_,i)=>allTasks(i));
const currentTasks = () => page==='practice'?practice:allTasks(selected);
const duration = m => m<60 ? m+' min' : Math.floor(m/60)+' hr'+(m>=120?'s':'')+(m%60?' '+m%60+' min':'');
function progress() {
 const dailyView=page==='daily', unit=dailyView?' days':' tasks';
 const list=dailyView?dailyDays:course(), n=count(list);
 $('hero').querySelector('h1').textContent=dailyView?'Application Security':'Core assignments';
 const stats=$('hero').querySelectorAll('.stats span');
 stats[0].innerHTML=icon('calendar')+(dailyView?'24 weeks':'12 modules');
 stats[1].innerHTML=icon('clock')+(dailyView?'7h 15m / week':'6h / module');
 $('progress').max=list.length;
 $('progress').value=n;
 $('percent').textContent=Math.floor(100*n/list.length)+'% complete';
 $('completed').textContent=n+' of '+list.length+unit;
 $('size').innerHTML=icon('checklist')+list.length+unit;
}
function chooseWeek(i) {
 if(!weeks[i]) return;
 selected=i;expanded='';filter='all';
 try {localStorage.setItem(weekKey,i);}catch{}
 render();
 if($('content').getBoundingClientRect().top<0) $('content').scrollIntoView();
}
function sidebar() {
 let list='<aside class="panel left"><h2 class="flex">Core modules <span class="thin">'+weeks.filter((w,i)=>allTasks(i).every(done)).length+' / 12</span></h2>';
 let choices='<div class="weekSelect"><select aria-label="Choose module" id="weekMenu">';
 weeks.forEach((week,i)=>{
  const tasks=allTasks(i), n=count(tasks), full=n===tasks.length;
  if(i%4===0) list+='<div class="phase">'+pad(1+i/4)+' · '+phases[i/4]+'</div>';
  list+='<button data-week="'+i+'" class="week '+(i===selected?'active':'')+'" '+(i===selected?'aria-current="step"':'')+'><span class="number '+(full?'full':n?'partial':'')+'">'+(full?icon('check'):pad(i+1))+'</span>'+names[i]+'<small>'+n+'/'+tasks.length+'</small></button>';
  choices+='<option value="'+i+'" '+(i===selected?'selected':'')+'>Module '+pad(i+1)+' · '+names[i]+' ('+n+'/'+tasks.length+')</option>';
 });
 return list+'</aside>'+choices+'</select>'+icon('down')+'</div>';
}
function row(t) {
 const checked=done(t), open=expanded===t.id, note=get('notes',t.id)||'';
 let html='<article id="card-'+t.id+'" class="task '+(checked?'finished ':'')+(open?'expanded':'')+'"><div class="summary"><label class="box"><input aria-label="Complete '+esc(t.title)+'" type="checkbox" data-check="'+t.id+'" '+(checked?'checked':'')+'></label>';
 html+='<button class="open" aria-expanded="'+open+'" data-open="'+t.id+'"><span><span class="taskname">'+esc(t.title)+'</span><span class="meta flex"><span class="badge t'+t.kind.split(' ')[0]+'">'+esc(t.kind)+'</span><span>'+icon('clock')+duration(t.min)+'</span>'+(note?icon('note'):'')+'</span></span>'+icon('down')+'</button></div>';
 if(open) {
  html+='<div class="instruction"><p>'+esc(t.a)+'</p>'+(t.b?'<p>'+esc(t.b)+'</p>':'')+(t.proof?'<p><strong>Expected output</strong> · '+esc(t.proof)+'</p>':'');
  if(t.refs.length) html+='<div class="links flex">'+t.refs.map(ref).join('')+'</div>';
  html+='<label>Notes &amp; evidence<textarea data-note="'+t.id+'" rows="3" maxlength="5000" placeholder="Add a takeaway, test name or link to your work…">'+esc(note)+'</textarea></label>';
  html+='<div class="flex next">'+(t.kind==='Custom'?'<button data-edit="'+t.id+'" class="textBtn">'+icon('pencil')+'Edit task</button>':'<span class="thin">'+(checked?'Completed '+new Date(db.done[t.id].t).toLocaleDateString():'')+'</span>')+'<button class="'+(checked?'borderBtn':'action')+'" data-toggle="'+t.id+'">'+icon(checked?'backup':'check')+(checked?'Mark incomplete':'Mark complete')+'</button></div></div>';
 }
 return html+'</article>';
}
function checklist() {
 const tasks=currentTasks(),n=count(tasks),isPractice=page==='practice';
 const visible=tasks.filter(t=>filter==='all'||(filter==='done')===done(t));
 let html='<div class="taskbar"><div class="filters flex" aria-label="Task filters">'+[['all','All tasks'],['todo','To do'],['done','Done']].map(([id,text])=>'<button data-filter="'+id+'" aria-pressed="'+(filter===id)+'" class="'+(filter===id?'on':'')+'">'+text+'</button>').join('')+'</div>';
 html+=isPractice?'<span class="thin">'+n+' / '+tasks.length+' done</span>':'<button class="textBtn" id="newTask">'+icon('plus')+'Add task</button>';
 html+='</div><div class="tasks">'+(visible.length?visible.map(row).join(''):'<div class="empty"><h3>'+(filter==='done'?'No completed tasks yet':'Everything here is complete')+'</h3><button class="textBtn" data-filter="all">Show all tasks</button></div>')+'</div>';
 return html;
}
function roadmap() {
 const week=weeks[selected],tasks=currentTasks(),n=count(tasks);
 let html='<div class="work">'+sidebar()+'<section class="details panel pad"><div class="head"><div><div class="caps">Module '+pad(selected+1)+' of 12</div><h2>'+week.title+'</h2><p>'+week.desc+'</p></div>';
 html+='<div class="flex arrows"><button aria-label="Previous module" class="iconBtn" data-week="'+(selected-1)+'" '+(selected===0?'disabled':'')+'>'+icon('left')+'</button><button aria-label="Next module" class="iconBtn" data-week="'+(selected+1)+'" '+(selected===11?'disabled':'')+'>'+icon('right')+'</button></div></div>';
 html+=checklist()+'<div class="goal flex">'+icon('flag')+'<div><strong>Module goal</strong><p>'+esc(week.goal)+'</p></div></div><div class="next flex"><span class="thin">'+n+' of '+tasks.length+' done · '+duration(tasks.reduce((a,t)=>a+t.min,0))+' planned</span>';
 html+=selected<11?'<button class="action" data-week="'+(selected+1)+'">Next module '+icon('arrow')+'</button>':'<a class="action" href="#career">Career kit '+icon('arrow')+'</a>';
 return '<p class="coreInfo">The 60 core tasks share notes and checkmarks with weeks 1–8 and 21–24 of the <a href="#daily">daily plan</a>. Add personal tasks here. They count only in this view.</p>'+html+'</div></section></div>';
}
function intro(label,title,description) {
 return '<div class="pageIntro"><div class="caps">'+label+'</div><h1>'+title+'</h1><p>'+description+'</p></div>';
}
function training() {
 return intro('Optional practice','Do I need to do CTFs?','No. For a first AppSec role, start with the security decisions and tests in your own project. Capture the flag (CTF) puzzles can help you practice under time limits. Try one hour every other weekend if you enjoy them.')+
 '<div class="panel pad" style="margin-top:18px"><h2>Practice log</h2><p class="cardText">Use the provided training environments and follow their rules. These activities are tracked separately from the 24-week course.</p>'+checklist()+'</div><section class="panel pad" style="margin-top:18px"><h2>Learning resources</h2><div class="gridLinks">'+Object.keys(resources).map(ref).join('')+'</div></section>';
}

const templates = [
 ['LinkedIn headline','Use your official role and list only skills you can explain.',
 'Software Engineer | Java & Spring Boot | Application Security • API Authorization • Identity & Access Management'],
 ['About section','Personalize this with your contribution and completed qualification.',
 'I’m a backend software engineer working with Java, Spring Boot and REST APIs. My interest in application security grew out of building identity and access features. I’m especially interested in who can access a resource, how that decision is enforced and how teams verify it in tests.\n\nI’m looking for application security, product security or security-focused Java roles. My project and review notes are here: [link].'],
 ['Résumé · Experience','Use an example from your real work that you can discuss publicly. Remove any unverifiable claim.',
 'Implemented [specific access rule] for [type of Spring Boot API], ensuring [which roles or users were allowed]. Verified the behavior with [tests or review evidence].\n\nCollaborated with [team] to address [security requirement], changing [your contribution] and validating [observed result].'],
 ['Résumé · Personal project','Use this only after the demo works. Replace the brackets with your actual results.',
 'Built Team Notes, a personal Spring Boot API that enforces owner-only edits and time-limited read access. Verified [number] permission decisions with MockMvc and automated the suite in GitHub Actions. [Project link]'],
 ['LinkedIn project post','Tell one specific story. Add a screenshot or test link from your own demo.',
 'What should happen when two people on the same team try to read each other’s private notes?\n\nIn my Spring Boot demo, I made ownership an explicit rule. I documented who can read each note and added a test that checks [specific behavior]. The most useful lesson was [lesson].\n\nHere’s the decision and the test: [link].'],
 ['Recruiter message','Use the exact vacancy title and one relevant proof link.',
 'Hi [name], I’m a Java and Spring Boot software engineer interested in [role, job ID] at [company]. My work includes [relevant responsibility]. Here is a short example of [specific control and test]: [link]. Would the team consider an engineer moving from backend development into AppSec?'],
 ['Referral request','Choose someone familiar with the work. Make it easy for them to check fit.',
 'Hi [name], I’m interested in the [role] opening at [company]. The team’s focus on [requirement] matches my experience with [example]. Would you be comfortable reviewing my [project link] and considering a referral if it fits? Here is the vacancy: [URL].'],
 ['Internal opportunity','Ask for a narrow task you can own with approval.',
 'Hi [name], I’d like to build more application security experience alongside my backend work. Could I join the next approved API design review and take responsibility for a small authorization test or remediation task? I can document the decision and share the test results with the team.'],
 ['Interview introduction','Keep this under one minute. Be clear about your work and personal projects.',
 'I’m a software engineer focused on Java and Spring Boot. I’ve worked on [specific responsibility]. That led me to application security, where I enjoy turning a risk into a rule a developer can test. In my personal project I [specific decision], verified by [test]. I’m interested in this team because [one responsibility in the listing].'],
 ['CTF reflection','A useful write-up explains the defensive lesson. Follow disclosure rules and omit flags and restricted answers.',
 'In [training event] I worked on [topic]. My contribution was [specific work]. The underlying lesson was [principle]. In a Java service I would address it by [control], and verify it with [test]. [Permitted public link]']
];
function career() {
 return intro('Career kit','Show your security work','Keep your Software Engineer title. Pair each security claim with an example you can explain. These editable drafts save privately in your tracker. Copy and review them before sharing.')+
 '<div class="cards"><section class="panel pad"><h3>What to show first</h3><ol class="steps"><li>Put Java, Spring Boot and your target area in the headline. Keep your work history accurate.</li><li>Pin a public demo made from scratch with fictional data. Link to a permission matrix, a test and a two-minute walkthrough.</li><li>Feature your case study and project link near the top of your profile. Keep internal code, diagrams and customer information private.</li></ol></section>'+
 '<section class="panel pad"><h3>Choose a role by the work</h3><p class="cardText"><b>Application security</b> · Lead with a design review, risk decision and regression test.</p><p class="cardText"><b>Product security</b> · Show how you prioritized a risk and explained a fix to developers.</p><p class="cardText"><b>Java / IAM engineering</b> · Show how you implemented and verified identity and permission rules.</p></section>'+
 templates.map(([title,hint,base],i)=>'<section class="panel pad"><h3>'+title+'</h3><p class="cardText">'+hint+'</p><textarea aria-label="'+title+'" rows="'+(i===0?3:7)+'" maxlength="4000" style="margin-top:15px;font-size:14px" id="draft-'+i+'" data-draft="d'+i+'">'+esc(get('drafts','d'+i)??base)+'</textarea><div class="actions flex"><button class="borderBtn" data-copy="'+i+'">'+icon('copy')+'Copy text</button><button class="textBtn" data-reset="'+i+'">Restore template</button></div></section>').join('')+'</div>';
}
function jobs() {
 const list=Object.entries(db.jobs).filter(([,r])=>r.v).sort((a,b)=>b[1].t-a[1].t);
 const filtered=list.filter(([,r])=>!jobFilter||r.v.stage===jobFilter);
 let html=intro('Applications','Your job search','Keep the role, project match and follow-up in one place. Update the stage after each response. This tracker does not submit applications.');
 html+='<div class="taskbar"><select aria-label="Filter by stage" id="jobFilter"><option value="">All roles ('+list.length+')</option>'+stages.map(s=>'<option '+(s===jobFilter?'selected':'')+'>'+s+'</option>').join('')+'</select><button class="action" id="addJob">'+icon('plus')+'Add role</button></div><div id="jobRows">';
 for(const [id,{v}] of filtered) {
  html+='<div class="job panel"><div><h3>'+esc(v.role)+'</h3><p>'+esc(v.company)+'</p>'+(v.url.startsWith('https://')?link(v.url,'Job listing'):'')+'</div><span class="badge">'+v.stage+'</span><span class="thin">'+(v.next?'Follow up · '+esc(v.next):'')+'</span><button class="borderBtn" data-job="'+id+'">'+icon('pencil')+'Update</button>'+(v.memo?'<p class="cardText">'+esc(v.memo)+'</p>':'')+'</div>';
 }
 return html+(filtered.length?'':'<div class="panel empty"><h3>'+(list.length?'No roles at this stage':'Save your first role')+'</h3><p>'+(list.length?'Change the filter to see your other roles.':'Start with an Application Security Engineer or security-focused Java opening.')+'</p></div>')+'</div>';
}
function render() {
 page=location.hash.slice(1);
 if(!['roadmap','practice','career','jobs'].includes(page)){
  page='daily';
  selectDayFromURL();
 }
 document.querySelectorAll('nav a').forEach(a=>{
  if(a.hash==='#'+page) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
 });
 $('hero').hidden=page!=='roadmap'&&page!=='daily';
 $('content').innerHTML=({daily,roadmap,practice:training,career,jobs})[page]();
 progress();
 statusText();
}
function drawKeepingFocus(attr,id) {
 const old=document.querySelector('['+attr+'="'+id+'"]');
 const y=old?.getBoundingClientRect().top;
 render();
 const node=document.querySelector('['+attr+'="'+id+'"]');
 if(node) {
  node.focus({preventScroll:true});
  if(y!==undefined) window.scrollBy(0,node.getBoundingClientRect().top-y);
 }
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
function field(title,name,val='',type='text',required=false,limit=150) {
 const attr=' name="'+name+'" maxlength="'+limit+'" '+(required?'required':'');
 return '<label>'+title+(type==='area'?'<textarea rows="4"'+attr+'>'+esc(val)+'</textarea>':'<input type="'+type+'"'+attr+' value="'+esc(val)+'">')+'</label>';
}
function editForm(title,body,existing,onSave,onRemove) {
 showDialog(title,'<form id="record">'+body+'<div class="flex actions">'+(existing?'<button type="button" class="remove" id="remove">Delete</button>':'')+'<button class="borderBtn" type="button" id="cancel">Cancel</button><button class="action">Save</button></div></form>');
 $('cancel').onclick=closeDialog;
 $('record').onsubmit=e=>{
  e.preventDefault();
  const values=Object.fromEntries(new FormData(e.target));
  for(const k in values) values[k]=values[k].trim();
  for(const item of e.target.querySelectorAll('[required]')) if(!values[item.name]) { item.value='';item.reportValidity();return; }
  onSave(values);closeDialog();render();
 };
 if(existing) $('remove').onclick=()=>{
  if(!confirm('Delete this entry and its notes?'))return;
  onRemove();closeDialog();render();
 };
 $('record').elements[0].focus();
}
function editTask(id) {
 const v=get('extra',id)||{};
 editForm(id?'Edit task':'Add a task to module '+(selected+1),
  field('Task title','title',v.title,'text',true)+field('Instructions or goal','a',v.a,'area',false,2500)+
  '<label>Time in minutes<input type="number" name="min" min="1" max="1440" required value="'+(v.min||45)+'"></label>',id,
  x=>{set('extra',id||'x'+uid(),{week:selected,title:x.title,a:x.a,min:+x.min});filter='all';},
  ()=>{set('extra',id,null);set('notes',id,'');set('done',id,false);});
}
function editJob(id) {
 const v=get('jobs',id)||{};
 editForm(id?'Update role':'Add a role',field('Company','company',v.company,'text',true)+field('Role','role',v.role,'text',true)+
  '<label>Stage<select name="stage">'+stages.map(s=>'<option '+(s===v.stage?'selected':'')+'>'+s+'</option>').join('')+'</select></label>'+
  '<label>Job link (optional)<input type="url" name="url" pattern="https://.+" placeholder="https://" maxlength="1000" value="'+esc(v.url)+'"></label>'+
  field('Next follow-up (optional)','next',v.next,'date')+field('Match, submission date & next action','memo',v.memo,'area',false,2500),
  id,x=>{set('jobs',id||'j'+uid(),x);jobFilter='';},()=>set('jobs',id,null));
}
function toggle(id,source) {
 const completed=!get('done',id);
 set('done',id,completed);
 if(expanded===id)expanded='';
 drawKeepingFocus(source,id);
 if(completed && currentTasks().every(done))toast(page==='practice'?'Practice log complete!':course().every(done)?'Core tasks complete! Review your portfolio and next steps.':'Module complete! Your progress is saved.');
}
$('content').addEventListener('input',e=>{
 const el=e.target;
 if(el.dataset.note)set('notes',el.dataset.note,el.value);
 if(el.dataset.draft)set('drafts',el.dataset.draft,el.value);
});
$('content').addEventListener('change',e=>{
 const el=e.target;
 if(el.dataset.check)toggle(el.dataset.check,'data-check');
 if(el.id==='weekMenu')chooseWeek(+el.value);
 if(el.id==='jobFilter'){jobFilter=el.value;render();}
});
$('content').addEventListener('click',async e=>{
 const btn=e.target.closest('button');
 if(!btn) return;
 const d=btn.dataset;
 if(d.week!==undefined)chooseWeek(+d.week);
 else if(d.filter){filter=d.filter;expanded='';render();}
 else if(d.open){expanded=expanded===d.open?'':d.open;drawKeepingFocus('data-open',d.open);}
 else if(d.toggle)toggle(d.toggle,'data-check');
 else if(btn.id==='newTask'||d.edit)editTask(d.edit);
 else if(btn.id==='addJob'||d.job)editJob(d.job);
 else if(d.copy!==undefined) {
  const el=$('draft-'+d.copy);
  try{await navigator.clipboard.writeText(el.value);toast('Text copied');}catch{el.focus();el.select();toast('Select Copy to copy this text.');}
 } else if(d.reset!==undefined && confirm('Replace your draft with the original template?')){
  const value=templates[+d.reset][2];
  set('drafts','d'+d.reset,value);
  $('draft-'+d.reset).value=value;
 }
});
window.addEventListener('hashchange',()=>{
 expanded='';filter='all';render();
 if(page==='daily'&&location.hash.startsWith('#day-'))focusDay();
 else window.scrollTo(0,0);
});
function theme(dark) {
 document.documentElement.classList.toggle('dark',dark);
 $('mode').innerHTML=icon(dark?'sun':'moon');
 $('mode').title=dark?'Light mode':'Dark mode';
 $('mode').setAttribute('aria-label',$('mode').title);
}
$('mode').onclick=()=>{
 const dark=!document.documentElement.classList.contains('dark');
 theme(dark);
 try {localStorage.setItem('appsec-theme',dark?'dark':'light');}catch{}
};

// Store the tracker separately from the notes application. Keep credentials in memory only.
const repository = 'https://api.github.com/repos/BINEET0418/Create-my-notes-data';
const endpoint = repository+'/contents/appsec-progress-v1.json';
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
 showDialog('Sync & backup',main+'<p id="syncError" role="alert" class="error"></p><p>Sync merges tasks, notes, drafts and applications into <b>appsec-progress-v1.json</b>. For the same entry, the latest device timestamp wins. The token stays in memory. The repository history may retain earlier edits.</p><hr><h3>Transfer checkmarks</h3><p>Copy a snapshot to open on another device. Anyone with the link can see which built-in tasks and practice activities you checked. It excludes custom tasks, notes, drafts and jobs.</p><button class="borderBtn" id="share">'+icon('copy')+'Copy progress link</button><p id="copyStatus" role="status"></p><hr><h3>Full backup</h3><p>Export your tracker as a private JSON file. Import merges the newest version of each entry.</p><div class="flex"><button class="borderBtn" id="exportData">Export file</button><button class="borderBtn" id="importData">Import file</button></div><input type="file" id="file" hidden accept=".json,application/json"><p id="fileStatus" role="status"></p>');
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
  a.download='appsec-path-'+new Date().toISOString().slice(0,10)+'.json';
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
  if(!ids.length){$('copyStatus').textContent='Check at least one built-in task first.';return;}
  const url=location.href.split('#')[0]+'#progress='+ids.join('.');
  try{await navigator.clipboard.writeText(url);$('copyStatus').textContent='Link copied. Open on your other device and select Add checkmarks.';}
  catch{if($('copyStatus')){$('copyStatus').innerHTML='<input readonly aria-label="Progress link" value="'+esc(url)+'">';$('copyStatus').firstChild.select();}}
 };
}
const originalTasks=()=>[...dailyDays,...practice];
function incoming() {
 if(!location.hash.startsWith('#progress='))return;
 const ids=new Set(location.hash.slice(10).split('.'));
 const added=originalTasks().filter(t=>ids.has(t.id)&&!done(t));
 history.replaceState(null,'',location.pathname+location.search+'#daily');
 if(!added.length){toast('No new checkmarks to add');return;}
 showDialog('Import progress','<p>This snapshot adds '+added.length+' completed tasks to your tracker. Existing checkmarks will stay in place.</p><div class="actions flex"><button id="ignore" class="borderBtn">Cancel</button><button class="action" id="accept">Add checkmarks</button></div>');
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
try {
 const raw=localStorage.getItem(storageKey);
 if(raw!==null)db=valid(JSON.parse(raw));
 const last=localStorage.getItem(weekKey);
 selected=last!==null&&weeks[+last]?+last:Math.max(0,weeks.findIndex((_,i)=>!allTasks(i).every(done)));
 theme(localStorage.getItem('appsec-theme')==='dark');
}catch{broken=true;theme(false);}
render();
incoming();
