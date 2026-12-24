'use strict';

// Fixed item IDs keep saved answers stable when display order changes.
const forms={classic:[], hybrid:[]}, titles={classic:'125-question mock',hybrid:'2027 mixed mock'};
const items={};
function mc(id,row,topic){
 const [question,correct,a,b,c,reason]=row;
 items[id]={question,options:[correct,a,b,c],reason,topic};
 return id;
}
drills.forEach((pool,i)=>{
 const key='m'+(i+1);
 titles[key]=units[i].name;
 forms[key]=pool.map(([correct,question,why],j)=>{
  const other=[1,2,3].map(k=>pool[(j+k)%5][0]);
  return mc(key+'q'+j,[question,correct,...other,why],i);
 });
});
paper.forEach((group,i)=>group.forEach((row,j)=>{
 forms.classic.push(mc('p'+(100*(i+1)+j+1),row,i));
}));
const domain={};
common.forEach((ids,d)=>ids.forEach(n=>{const id='p'+n;forms.hybrid.push(id);domain[id]=d;}));
added.forEach(([d,...row],i)=>{
 const id=mc('s'+i,row,d==='13'?20:21);forms.hybrid.push(id);domain[id]=Number(d)-1;
});
cases.forEach(([d,title,question,...rubric],i)=>{
 const id='c'+i;
 items[id]={title,question,rubric,topic:[0,21,1,4,5,11,10,13,17,18,19,8,20,21][d-1]};
 domain[id]=+d-1;
 forms.hybrid.push(id);
});
const isMock=k=>k==='classic'||k==='hybrid';
const maxPoints=k=>k==='hybrid'?170:forms[k].length;
const groupName=(k,id)=>k==='hybrid'?domainNames[domain[id]]:units[items[id].topic].name;
const sessionKey=k=>'ceh-open-v1-'+k;
const running={};
function validResponse(id,value){
 return items[id]?.rubric?typeof value==='string'&&value.length<=1600:Number.isInteger(value)&&value>=0&&value<4;
}
function isResult(v,k){
 if(!v||!forms[k]||!v.answers||!v.checks||!Array.isArray(v.flags)||!Number.isFinite(v.seconds))return false;
 return Object.entries(v.answers).every(([id,a])=>forms[k].includes(id)&&validResponse(id,a))&&
 (!v.order||(Array.isArray(v.order)&&v.order.length===forms[k].length&&new Set(v.order).size===v.order.length&&v.order.every(id=>forms[k].includes(id))))&&
 v.flags.every(id=>forms[k].includes(id))&&Object.entries(v.checks).every(([id,x])=>forms[k].includes(id)&&items[id].rubric&&Number.isInteger(x)&&x>=0&&x<32);
}
function shuffle(arr){
 const out=arr.slice();
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
function saveAttempt(k){
 try{localStorage.setItem(sessionKey(k),JSON.stringify(running[k]));}
 catch{toast('Browser storage is unavailable. Keep this page open.');}
}
function current(k){
 if(running[k])return running[k];
 try {
  const v=JSON.parse(localStorage.getItem(sessionKey(k)));
  if(v&&isResult(v,k)&&Array.isArray(v.ids)&&v.ids.length&&v.ids.every(id=>forms[k].includes(id)&&Array.isArray(v.choices?.[id])&&v.choices[id].length===4&&v.choices[id].every(x=>Number.isInteger(x)&&x>=0&&x<4))&&Number.isInteger(v.pos)&&v.ids[v.pos]&&Number.isFinite(v.start))return running[k]=v;
 }catch{}
 return null;
}
function points(v,id){
 if(!items[id].rubric)return +(v.answers[id]===0);
 return (v.checks[id]||0).toString(2).split('1').length-1;
}
function score(k,v=get('scores',k)){
 if(!v)return null;
 const n=forms[k].reduce((s,id)=>s+points(v,id),0),total=maxPoints(k);
 const pending=forms[k].filter(id=>items[id].rubric&&v.answers[id]?.trim()&&v.checks[id]===undefined).length;
 return {n,total,pending,pct:Math.round(100*n/total)};
}
function missed(k,v){
 return forms[k].filter(id=>points(v,id)<(items[id].rubric?5:1));
}
function launch(k,retry=false){
 if(!forms[k])return;
 if(!current(k)){
  const ids=retry?missed(k,get('scores',k)):forms[k];
  if(!ids.length)return;
  const order=[...shuffle(ids.filter(id=>!items[id].rubric)),...shuffle(ids.filter(id=>items[id].rubric))];
  running[k]={ids:order,start:Date.now(),pos:0,answers:{},flags:[],checks:{},seconds:0,retry,
   choices:Object.fromEntries(ids.map(id=>[id,shuffle([0,1,2,3])]))};
  saveAttempt(k);
 }
 visit('take-'+k);
}
function startButton(k,label){
 const v=current(k);
 return `<button data-start="${k}" class="action">${v?'Resume':(label||'Start quiz')} ${icon('arrow')}</button>`;
}
function resultLink(k){
 const s=score(k);
 return s?`<a href="#result-${k}" class="textBtn">Review ${s.n}/${s.total}${s.pending?'*':''} ${icon('right')}</a>`:'';
}
const clock=sec=>[Math.floor(sec/3600),Math.floor(sec/60)%60,sec%60].map(pad).join(':');
const remaining=v=>Math.max(0,14400-Math.floor((Date.now()-v.start)/1000));
const answered=(v,id)=>items[id].rubric?Boolean(v.answers[id]?.trim()):v.answers[id]!==undefined;
function timeCheck(){
 const k=location.hash.slice(6);
 if(!location.hash.startsWith('#take-')||!isMock(k))return;
 const v=current(k);if(!v||v.retry)return;
 const left=remaining(v);
 if(!left){if($('modal').open)closeDialog();submitPaper(k,true);return;}
 if($('clock'))$('clock').textContent=clock(left);
}
setInterval(timeCheck,1000);
function questionMap(k,v){
 return `<div class="jumpGrid">${v.ids.map((id,i)=>`<button data-pos="${i}" aria-label="Question ${i+1}${answered(v,id)?', answered':''}${v.flags.includes(id)?', flagged':''}" class="${answered(v,id)?'hasAnswer':''} ${i===v.pos?'here':''} ${v.flags.includes(id)?'marked':''}">${i+1}</button>`).join('')}</div>`;
}
function jumpDialog(k,v,confirming){
 const missing=v.ids.filter(id=>!answered(v,id)).length;
 showDialog(confirming?'Submit for review?':'Question navigator',`<p>${missing} unanswered · ${v.flags.length} flagged · ${v.ids.length} total</p><p>Blue means answered. A gold dot marks a flag. Select a number to review it.</p>${questionMap(k,v)}${confirming?`<p>Skipped questions receive zero. ${v.retry?'The retry updates the questions in your latest result.':'This becomes your latest result for this test.'}</p><div class="actions flex"><button class="borderBtn" id="backTest">Go back</button><button id="submitTest" class="action">Submit now</button></div>`:''}`);
 $('formArea').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  closeDialog();
  if(b.dataset.pos!==undefined){v.pos=+b.dataset.pos;saveAttempt(k);render();window.scrollTo(0,0);}
  if(b.id==='submitTest')submitPaper(k);
 };
}
function take(k){
 const v=current(k);
 if(!v)return `<section class="panel pad"><h2>${titles[k]}</h2><p class="cardText">No unfinished attempt on this device.</p><div class="flex next">${resultLink(k)}${startButton(k,isMock(k)?'Start 4-hour mock':'Start quiz')}</div></section>`;
 const id=v.ids[v.pos],q=items[id],timed=isMock(k)&&!v.retry;
 const n=v.ids.filter(x=>answered(v,x)).length;
 const choices=q.rubric?`<p class="caseName">${esc(q.title)} · 5 points</p><label>Write your analysis and proposed actions<textarea rows="7" id="response" maxlength="1600" placeholder="Use five concise points. Compare them with the rubric after submission.">${esc(v.answers[id])}</textarea></label>`:
 `<fieldset class="options"><legend class="sr">Choose the best answer</legend>${v.choices[id].map((idx,i)=>`<label class="choice"><input name="choice" type="radio" value="${idx}" ${v.answers[id]===idx?'checked':''}><b>${'ABCD'[i]}</b><span>${esc(q.options[idx])}</span></label>`).join('')}</fieldset>`;
 return `<article class="panel pad testPaper" data-test="${k}">
 <div class="split"><div class="caps">${v.retry?'Retry · ':''}${titles[k]}</div>${timed?`<div class="timer flex">${icon('clock')}<span id="clock">${clock(remaining(v))}</span></div>`:'<span class="badge">Untimed</span>'}</div>
 <div class="split qInfo"><b>Question ${v.pos+1} of ${v.ids.length}</b><button id="jump" class="textBtn">${icon('map')}<span id="answered">${n}</span> answered</button></div>
 <progress id="answeredBar" value="${n}" max="${v.ids.length}" aria-label="Answered"></progress>
 <h2>${esc(q.question)}</h2>${choices}
 <div class="split"><button class="textBtn" aria-pressed="${v.flags.includes(id)}" id="flag">${icon('flag')} ${v.flags.includes(id)?'Flagged':'Flag for review'}</button><button id="clearOne" class="textBtn">Clear answer</button></div>
 <div class="split testActions"><button class="borderBtn" data-move="-1" ${v.pos===0?'disabled':''}>${icon('left')} Previous</button>
 ${v.pos<v.ids.length-1?`<button class="action" data-move="1">Next ${icon('right')}</button>`:'<button data-finish class="action">Review &amp; submit</button>'}</div>
 <div class="split"><span class="thin">Saves on this device${timed?' · Timer continues when closed':''}</span>${v.pos<v.ids.length-1?'<button class="textBtn" data-finish>Finish early</button>':''}</div></article>`;
}
function submitPaper(k,expired=false){
 const v=running[k];if(!v)return;
 const old=get('scores',k),answers=v.retry&&old?{...old.answers}:{},checks=v.retry&&old?{...old.checks}:{};
 for(const id of v.ids){
  delete checks[id];delete answers[id];
  if(answered(v,id))answers[id]=v.answers[id];
  else if(items[id].rubric)checks[id]=0;
 }
 set('scores',k,{answers,order:v.retry?(old?.order||forms[k]):v.ids,flags:v.flags,seconds:expired?14400:Math.max(0,Math.round((Date.now()-v.start)/1000)),checks,retry:v.retry,expired});
 delete running[k];try{localStorage.removeItem(sessionKey(k));}catch{}
 visit('result-'+k);
 if(expired)toast('Time is up. Saved answers have been submitted.');
}
function bindExamPaper(k){
 const v=current(k);if(!v)return;
 const id=v.ids[v.pos];
 if(isMock(k)&&!v.retry&&!remaining(v)){submitPaper(k,true);return;}
 $('content').querySelector('.testPaper').oninput=e=>{
  if(isMock(k)&&!v.retry&&!remaining(v)){submitPaper(k,true);return;}
  if(e.target.name==='choice')v.answers[id]=+e.target.value;
  else if(e.target.id==='response')v.answers[id]=e.target.value;else return;
  saveAttempt(k);const n=v.ids.filter(x=>answered(v,x)).length;
  $('answered').textContent=n;$('answeredBar').value=n;
 };
 $('content').querySelector('.testPaper').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='jump'||b.hasAttribute('data-finish'))return jumpDialog(k,v,b.id!=='jump');
  if(b.id==='flag')v.flags=v.flags.includes(id)?v.flags.filter(x=>x!==id):[...v.flags,id];
  if(b.id==='clearOne')delete v.answers[id];
  if(b.dataset.move){v.pos=Math.max(0,Math.min(v.pos+Number(b.dataset.move),v.ids.length-1));window.scrollTo(0,0);}
  saveAttempt(k);render();
 };
}

function reviewItem(k,id,v,i){
 const q=items[id],a=v.answers[id],p=points(v,id),pending=q.rubric&&v.checks[id]===undefined;
 const weak=p<(q.rubric?5:1);
 const body=q.rubric?
 `<div class="myAnswer">${esc(a||'No response')}</div><p class="cardText">Give yourself one point for each idea clearly present in your response.</p>
 ${q.rubric.map((line,j)=>`<label class="criterion"><input type="checkbox" data-case="${id}" value="${j}" ${(v.checks[id]||0)&(1<<j)?'checked':''} ${a?'':'disabled'}><span>${esc(line)}</span></label>`).join('')}
 ${a?`<button class="textBtn" data-zero="${id}">Record zero</button>`:''}`:
 `<p class="cardText">Your response · ${a===undefined?'Unanswered':esc(q.options[a])}</p>
 <p class="rightAnswer">Answer · ${esc(q.options[0])}</p><p>${esc(q.reason)}</p>`;
 return `<details id="review-${id}" class="reviewItem" data-weak="${weak}" data-pending="${!!pending}" data-flagged="${v.flags.includes(id)}">
 <summary><span class="badge ${weak?'tReview':''}">${pending?'Score this':p+'/'+(q.rubric?5:1)}</span> ${v.flags.includes(id)?'⚑ ':''}Q${i+1} · ${esc(q.title||q.question)}</summary>
 ${q.rubric?`<p class="cardText">${esc(q.question)}</p>`:''}${body}
 <a class="textBtn" href="#day-${q.topic*4+1}">Review · ${esc(units[q.topic].name)} ${icon('right')}</a></details>`;
}
function result(k){
 const v=get('scores',k);if(!v)return results();
 const s=score(k,v),m=missed(k,v),topics={};
 for(const id of forms[k]){
  const name=groupName(k,id);const t=topics[name]??={n:0,total:0};
  t.n+=points(v,id);t.total+=items[id].rubric?5:1;
 }
 const rows=Object.entries(topics).sort((a,b)=>a[1].n/a[1].total-b[1].n/b[1].total);
 const pending=s.pending?`<p class="callout">Provisional score · ${s.pending} written responses still need your rating. Use the five checkboxes under each case, or choose Record zero.</p>`:'';
 const filters=[['all','All'],['weak','Missed'],['flagged','Flagged']];
 if(k==='hybrid')filters.push(['pending','Unscored']);
 const list=v.order||forms[k];
 return `<article class="panel pad review" data-result="${k}"><div class="split"><div class="caps">${v.retry?'Updated after retry':'Practice result'}</div><a href="#results">All results</a></div><h2>${esc(titles[k])}</h2>
 <div class="markLine"><strong>${s.n}/${s.total}</strong> ${s.pct}% · ${v.expired?'Time expired':clock(v.seconds)}${v.retry?' on retry':''}</div>
 ${pending}
 ${isMock(k)?`<details class="breakdown"><summary>Score by ${k==='hybrid'?'domain':'module'} · weakest first</summary>${rows.map(([name,t])=>`<div class="split"><span>${esc(name)}</span><b>${t.n}/${t.total}</b></div>`).join('')}</details>`:''}
 <div class="flex links">
 ${!isMock(k)?`<a href="#day-${Number(k.slice(1))*4}" class="borderBtn">Return to plan</a>`:''}
 ${!current(k)&&m.length&&!s.pending?`<button class="action" data-retry="${k}">Retry missed (${m.length})</button>`:''}
 ${startButton(k,isMock(k)?'Retake · 4 hours':'Retake quiz')}</div>
 <p class="thin">Latest score per test. Retrying replaces missed responses. Practice scores are for revision only.</p>
 <div class="split reviewHead"><h3>Answer review</h3><select aria-label="Filter answers" id="reviewFilter">${filters.map(([a,b])=>`<option value="${a}">${b}</option>`).join('')}</select></div>
 <p class="thin" id="none" hidden>No matching questions.</p>${list.map((id,i)=>reviewItem(k,id,v,i)).join('')}</article>`;
}
function filterAnswers(){
 const f=$('reviewFilter').value;
 let visible=0;
 document.querySelectorAll('.reviewItem').forEach(el=>{
  el.hidden=f!=='all'&&el.dataset[f]!=='true';if(!el.hidden)visible++;
 });
 $('none').hidden=visible>0;
}
function gradeCase(id,bits){
 const k='hybrid',v=get('scores',k);
 if(!v||!v.answers[id])return;
 const target=$('review-'+id),y=target.getBoundingClientRect().top,f=$('reviewFilter').value;
 const open=[...document.querySelectorAll('.reviewItem[open]')].map(el=>el.id);
 set('scores',k,{...v,checks:{...v.checks,[id]:bits}});
 render();
 $('reviewFilter').value=f;filterAnswers();
 for(const name of open)$(name).open=true;
 const updated=$('review-'+id);
 if(updated.hidden){updated.hidden=false;$('none').hidden=true;}
 window.scrollBy(0,updated.getBoundingClientRect().top-y);
}
function results(){
 const keys=Object.keys(forms).filter(k=>score(k)).sort((a,b)=>db.scores[b].t-db.scores[a].t);
 return intro('Personal record','Results & revision','Open a result for explanations and targeted practice. Each test keeps your latest submission. A star marks a score awaiting written review.')+
 (keys.length?`<div class="panel pad section">${keys.map(k=>{
 const s=score(k);
 return `<div class="scoreEntry"><div><h3>${esc(titles[k])}</h3><p class="thin">${new Date(db.scores[k].t).toLocaleDateString()} · ${s.pct}%${get('scores',k).retry?' · revised':''}</p></div>${resultLink(k)}</div>`;
 }).join('')}</div>`:`<div class="panel pad empty section"><h3>No submitted tests yet</h3><p>Start with five questions from the first module.</p>${startButton('m1')}</div>`);
}
