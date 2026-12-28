'use strict';

const intro=(tag,title,body)=>`<section class="pageIntro"><span class="caps">${tag}</span><h1>${title}</h1><p>${body}</p></section>`;
const unitLabel=i=>i<20?'Module '+pad(i+1):i<22?'2027 unit '+(i-19):'Final review';
const daysComplete=i=>Array.from({length:i===22?2:4},(_,j)=>get('done','d'+(4*i+j+1))).filter(Boolean).length;
const nextOpen=()=>originalTasks().findIndex(t=>!done(t))+1||90;
const dayURL=d=>'#day-'+d;
let day=1;
function visit(hash){
 if(location.hash==='#'+hash){render();window.scrollTo(0,0);}
 else location.hash=hash;
}
function dayEntries(i){
 if(i===22)return [
  ['Sit a full mock','Set aside four uninterrupted hours. Check your booking and choose the matching paper. The timer runs even when you switch tabs. An expired attempt submits when it is next opened.','Select Mock exams, put away your notes and complete the paper. Flag uncertainty and revisit it before submitting. Budget a final review period.','For the 125-question paper, 100 seconds per question leaves just over 31 minutes. For the mixed paper, 80 minutes for MCQs and 8 minutes per case leave 16 minutes. Adjust to your own pace.'],
  ['Build your revision plan','Treat wrong answers as evidence about the topic and your reasoning. A correct guess still needs follow-up. Written responses should earn points only for ideas explicitly present.','Finish scoring any written cases. Open the score breakdown and select three weak areas. For each, write the correct rule, one misconception, an example and a date for an unseen practice exercise.','Review mistakes after one day, then again after three and seven days. Explain each answer aloud from memory. A repeated score on familiar items does not establish exam readiness.']
 ];
 const u=units[i];
 return [...u.days,['Module quiz & recall','Close your notes. Explain each syllabus topic in one sentence before you answer the five questions.','Take the quiz below. For each missed or guessed answer, record the clue that should have guided your decision and the difference between your choice and the correct one.','Aim for four of five as a personal checkpoint. If you miss more than one, review the lesson and repeat the concepts tomorrow. This is a revision target, independent of official cut scores.']];
}
function syllabusBox(i){
 const u=units[i], list=u?u.outline:['Select the correct exam format','Complete a timed paper','Grade written responses','Review your weakest topics','Plan your next revision'];
 return `<aside class="panel topicBox"><div class="split"><span class="caps">${unitLabel(i)}</span><span class="badge">${daysComplete(i)}/${u?4:2} days</span></div>
 <h2>${u?esc(u.name):'Mock & revision'}</h2>
 <details class="topicList" ${i===22||day%4===1||innerWidth>680?"open":""}><summary>Syllabus outline</summary><ol>${list.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details>
 <details class="supplement"><summary>Optional references</summary><div class="resourceLinks">${(u?u.refs:['v5','v6']).map(ref).join('')}</div></details>
 <p class="thin">${u?'2027 topics · '+u.domains.map(d=>domainNames[d-1]).join(' &amp; '):'Check the outline that matches your booking.'}</p></aside>`;
}
function daily(){
 const i=Math.floor((day-1)/4),j=(day-1)%4,entries=dayEntries(i),[title,concept,action,answer]=entries[j];
 const id='d'+day,finished=get('done',id),k='m'+(i+1),next=nextOpen();
 const options=[...units.map((u,n)=>unitLabel(n)+' · '+u.name),'Final review · Mock & revision'];
 const jump=`<div class="split moduleBar" id="moduleBar"><select id="moduleSelect" aria-label="Study module">${options.map((name,n)=>`<option value="${n}" ${i===n?'selected':''}>${esc(name)}</option>`).join('')}</select>
 <a href="#syllabus" class="textBtn">${icon('map')} Full syllabus</a>
 ${day!==next&&originalTasks().some(t=>!done(t))?`<a href="${dayURL(next)}" class="textBtn">Resume day ${next} ${icon('arrow')}</a>`:''}</div>`;
 const tabs=entries.map(([name],n)=>{
  const d=i*4+n+1;
  return `<a class="dayStep ${n===j?'selected':''}" href="${dayURL(d)}" aria-label="Day ${d} · ${esc(book.heading(d))}" ${n===j?'aria-current="step"':''}>${get('done','d'+d)?icon('check'):''}Day ${d}</a>`;
 }).join('');
 const time=book.time(day,entries[j]);
 const quizAction=i<22&&j===3?`<div class="flex links">${startButton(k)}${resultLink(k)}</div>`:i===22?`<a class="action launch" href="${day===89?'#mocks':'#results'}">${day===89?'Choose mock exam':'Open results'} ${icon('arrow')}</a>`:'';
 return jump+book.toolsBar(i)+`<div class="studyGrid">${syllabusBox(i)}<div><article class="panel lesson studyCard"><div class="daySteps">${tabs}</div><div class="pad">
 <div class="split"><div class="caps">Day ${pad(day)} / 90 · ${j===3?'Quiz':day>88?'Revision':'Lesson'}</div><span class="flex thin">${icon('clock')}${time}</span></div>
 <h2 id="lessonHeading">${esc(book.heading(day))}</h2>
 ${j===3?'':'<p>'+esc(concept)+'</p>'}
 ${book.quickLinks(day)}${book.renderBody(day)}
 <div class="exercise" id="work"><h3>${day>88?'Your task':j===3?'Knowledge check':'Practice exercise'}</h3><p>${j===3?esc(concept)+' ':''}${esc(action)}</p>${quizAction}</div>
 <details id="model"><summary>${day>88||j===3?'Study tip':'Show worked answer'}</summary><p>${esc(answer)}</p></details>
 ${i<22?`<details class="tip"><summary>Exam distinction · ${esc(distinctions[i][0])}</summary><p>${esc(distinctions[i][1])}</p></details>`:''}
 <label id="myNotes">My notes<textarea rows="3" id="note" maxlength="3500" placeholder="Write your answer or save a revision point…">${esc(get('notes',id))}</textarea></label>
 <div class="flex dayActions">${day>1?`<a class="textBtn previous" href="${dayURL(day-1)}">${icon('left')}Previous</a>`:''}
 <button class="${finished?'borderBtn':'action'}" id="complete">${icon(finished?'backup':'check')}${finished?'Reopen day':'Mark complete'}</button>
 <a class="${finished?'action':'borderBtn'}" href="${day===90?'#results':dayURL(day+1)}">${day===90?'Results':j===3?'Next module':'Next day'}${icon('arrow')}</a></div></div></article>
 <div class="split links extraLinks">${i<22?`<button class="textBtn" data-start="${k}">${icon('checklist')}${current(k)?'Resume':'Try'} this quiz</button>${resultLink(k)}`:''}<a class="textBtn" href="#mocks">Exam formats ${icon('right')}</a></div></div></div>`;
}
function syllabus(){
 const list=units.map((u,i)=>`<details class="outlineRow"><summary><span class="number ${daysComplete(i)===4?'full':''}">${pad(i+1)}</span><span>${esc(u.name)}<small>Days ${i*4+1}–${i*4+4} · ${daysComplete(i)}/4 completed</small></span>${icon('down')}</summary>
 <div class="outlineContent"><b>Syllabus outline</b><ul>${u.outline.map(a=>`<li>${esc(a)}</li>`).join('')}</ul>
 <b>Daily lessons</b>${dayEntries(i).map(([title],j)=>`<a href="${dayURL(4*i+j+1)}">Day ${4*i+j+1} · ${esc(book.heading(4*i+j+1))}</a>`).join('')}
 <div class="links flex">${u.refs.map(ref).join('')}</div></div></details>`);
 return intro('Course overview','Syllabus & study plan','Each unit has three lessons and a case with a quiz. Reading estimates use 160 words per minute, rounded up. Practice time is a suggested budget for the exercises and self-checks. Save all lessons for an offline HTML copy without personal data.')+
 `${book.map()}<div class="panel pad section"><h2>20 core modules</h2><p class="cardText">Follow the links below to study each day. The examples use fictional data, local demonstrations and simulations. External references are optional.</p>
 <div class="links flex">${ref('guide')}${ref('v5')}${ref('v6')}</div>${list.slice(0,20).join('')}
 <h2 class="gapTop">2027 study units</h2><p class="cardText">These two additional units supplement the core course. The newer exam divides knowledge into 14 domains. Study both units if your exam uses that outline.</p>${list.slice(20).join('')}
 <h2 class="gapTop">Final review</h2><div class="flex links"><a href="#day-89">Day 89 · Sit a mock</a><a href="#day-90">Day 90 · Review your results</a></div></div>`;
}
function quizzes(){
 return intro('110 original questions','Module quizzes','Five untimed questions per unit. Choose one answer, flag anything uncertain and submit to see explanations. These questions are separate from the mock bank.')+
 `<div class="cards">${units.map((u,i)=>{
  const k='m'+(i+1);
  return `<section class="panel pad"><div class="split"><span class="caps">${unitLabel(i)}</span><span class="thin">5 questions</span></div><h3>${esc(u.name)}</h3><div class="split links">${startButton(k)}${resultLink(k)||`<a href="${dayURL(4*i+1)}">Study first</a>`}</div></section>`;
 }).join('')}</div>`;
}
function mocks(){
 return intro('Four hours per paper','Full-length mock exams','Choose the outline that matches your exam booking. The published change takes effect on 1 February 2027. Confirm with your provider if your booking is near the transition.')+
 `<div class="cards papers">
 <article class="panel pad"><span class="caps">Blueprint v5 · Knowledge</span><h2>125 multiple choice</h2>
 <p>125 points · 9 domains</p><p>All 20 modules in the published question distribution. Each correct response earns one point. Review the explanations after submitting.</p>
 <div>${ref('v5')}</div><div class="split links">${startButton('classic','Start 4-hour mock') }${resultLink('classic')}</div></article>
 <article class="panel pad"><span class="caps">From 1 February 2027 · Mixed</span><h2>80 MCQs + 18 cases</h2>
 <p>170 points · 14 domains</p><p>One point per MCQ and five per written scenario. Grade each response against five criteria after submission. Written cases approximate the practical weighting without simulating a live lab.</p>
 <div>${ref('v6')}</div><div class="split links">${startButton('hybrid','Start 4-hour mock')}${resultLink('hybrid')}</div></article></div>
 <article class="panel pad section"><h3>Before you start</h3>
 <ul class="steps"><li>Start when you have four uninterrupted hours. You can resume in this browser. The timer continues if you leave, and an expired paper is submitted on return.</li>
 <li>Use the answered count to jump between questions. A blank answer gets zero. New submissions replace the last result for that test.</li>
 <li>These are original practice items. The two formats share 60 MCQs. Repeated scores may reflect familiarity. The official practical environment and pass criteria can differ.</li></ul>
 <details class="breakdown"><summary>2027 practice distribution by domain</summary>${domainNames.map((d,i)=>`<div class="split"><span>${i+1}. ${esc(d)}</span><b>${hybridCounts[i]} MCQs · ${caseCounts[i]} case${caseCounts[i]>1?'s':''}</b></div>`).join('')}</details></article>`;
}

function render(){
 const hash=location.hash.slice(1);
 const match=/^(take|result)-(m\d+|hybrid|classic)$/.exec(hash);
 const form=match&&forms[match[2]]?match[2]:null;
 const page=form?match[1]==='result'?'results':isMock(form)?'mocks':'quizzes':['quizzes','mocks','results','syllabus'].includes(hash)?hash:'daily';
 const d=Number(hash.match(/^day-(\d+)$/)?.[1]);
 day=d>=1&&d<=90?d:nextOpen();
 const n=originalTasks().filter(done).length;
 $('percent').textContent=Math.round(n*100/90)+'% complete';
 $('completed').textContent=n+' of 90 days';
 $('progress').value=n;
 $('hero').hidden=page!=='daily';
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
 const content=$('content');
 content.classList.toggle('single',page!=='daily');
 content.innerHTML=form?(match[1]==='take'?take(form):result(form)):({daily,syllabus,quizzes,results,mocks})[page]();
 if(form&&match[1]==='take')bindExamPaper(form);
 if(page==='daily')book.updateRates();
 statusText();
}
$('content').addEventListener('input',e=>{
 if(e.target.id==='note')set('notes','d'+day,e.target.value);
});
$('content').addEventListener('change',e=>{
 const el=e.target;
 if(el.id==='moduleSelect')visit('day-'+(+el.value*4+1));
 if(el.id==='reviewFilter')filterAnswers();
 if(el.dataset.case){
  const id=el.dataset.case,bits=get('scores','hybrid').checks[id]||0,mask=1<<Number(el.value);
  gradeCase(id,el.checked?bits|mask:bits&~mask);
 }
});
$('content').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.start)launch(b.dataset.start);
 if(b.dataset.retry)launch(b.dataset.retry,true);
 if(b.dataset.zero)gradeCase(b.dataset.zero,0);
 if(b.id==='complete'){
  const id='d'+day,tick=!get('done',id);
  const expanded=[...document.querySelectorAll('.studyCard details')].map(x=>x.open);
  const previousTop=$('complete').getBoundingClientRect().top;
  const counts=[...document.querySelectorAll('.counts input')].map(x=>x.value);
  history.replaceState(null,'',dayURL(day));
  set('done',id,tick);render();
  document.querySelectorAll('.studyCard details').forEach((x,i)=>x.open=expanded[i]);
  document.querySelectorAll('.counts input').forEach((x,i)=>x.value=counts[i]);
  book.updateRates();
  window.scrollBy(0,$('complete').getBoundingClientRect().top-previousTop);
  $('complete').focus({preventScroll:true});
  toast('Day '+day+(tick?' complete':' reopened'));
 }
});
window.addEventListener('hashchange',()=>{
 if($('modal').open)closeDialog();
 render();
 if(location.hash.startsWith('#day-')&&$('moduleBar')){
  const skipOutline=(day-1)%4!==0 && innerWidth<=680;
  (skipOutline?document.querySelector('.daySteps'):$('moduleBar')).scrollIntoView();
 }
 else window.scrollTo(0,0);
});
loadState();
render();
incoming();
