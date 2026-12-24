'use strict';

let dayIndex=0;
const weekPhases=['Foundations & access control','Secure Spring development','Browser, identity & data','Advanced API design','Security engineering & review','Portfolio & interviews'];
function firstOpenDay(){
 const i=dailyDays.findIndex(t=>!done(t));
 return i<0?dailyDays.length-1:i;
}
function selectDayFromURL(){
 const requested=Number(location.hash.match(/^#day-([1-9][0-9]{0,2})$/)?.[1]);
 dayIndex=requested<=dailyDays.length?requested-1:firstOpenDay();
}
function focusDay(){
 const lesson=$('lessonTitle');
 if(!lesson)return;
 lesson.focus({preventScroll:true});
 if($('courseNav').getBoundingClientRect().top<0)$('courseNav').scrollIntoView();
}
function dayLink(i,html,cl='borderBtn'){
 return i>=0 && i<dailyDays.length?'<a href="#day-'+(i+1)+'" class="'+cl+'">'+html+'</a>':'';
}
function dayList(week,i){
 return '<aside class="panel syllabus"><div class="flex weekHeading"><strong>This week</strong><span class="thin">'+count(week.tasks)+' of 7 done</span></div><div class="dayButtons">'+
 week.tasks.map((t,j)=>{
  const n=i*7+j, here=n===dayIndex, finished=done(t);
  return '<a href="#day-'+(n+1)+'" class="week'+(here?' active':'')+'" '+(here?'aria-current="step"':'')+' aria-label="Day '+(n+1)+' · '+esc(t.title)+(finished?' · completed':'')+'"><span class="number '+(finished?'full':'')+'">'+(finished?icon('check'):pad(n+1))+'</span><span class="dayName">'+esc(t.title)+'</span></a>';
 }).join('')+'</div><div class="weekGoal"><strong>'+icon('flag')+' Week '+(i+1)+' goal</strong><p>'+esc(week.goal)+'</p></div></aside>';
}
function courseOutline(){
 const goals=dailyWeeks.map((w,i)=>{
  const current=Math.floor(dayIndex/7)===i;
  return (i%4===0?'<h3>'+weekPhases[i/4]+'</h3>':'')+
   '<a href="#day-'+(i*7+1)+'" data-jump="'+i+'" class="outlineItem '+(current?'active':'')+'"><span class="number '+(w.tasks.every(done)?'full':'')+'">'+pad(i+1)+'</span><span><b>'+esc(w.title)+'</b><small>'+esc(w.goal)+'</small></span><small>'+count(w.tasks)+'/7</small></a>';
 }).join('');
 showDialog('Course outline','<div class="outline"><p>24 weeks · 174 hours · self-paced</p><p>Each week has five lessons, one review and one career task. Build Team Notes from scratch with fictional data. Use the reading links for the topic at hand. Split long sessions as needed.</p><p>For the final assessment, defend a new design and show evidence for your decisions. Ask a peer to challenge your reasoning.</p>'+goals+'</div>');
 $('formArea').querySelectorAll('[data-jump]').forEach(a=>a.onclick=()=>{
  closeDialog();
  if(a.hash===location.hash)focusDay();
 });
}
function daily(){
 const i=Math.floor(dayIndex/7), week=dailyWeeks[i],t=dailyDays[dayIndex], n=dayIndex+1;
 const checked=done(t), next=firstOpenDay(), review=dayIndex%7===5, visibility=dayIndex%7===6;
 const select=dailyWeeks.map((w,j)=>'<option value="'+j+'" '+(i===j?'selected':'')+'>Week '+pad(j+1)+' · '+esc(w.title)+'</option>').join('');
 const weekBar='<div class="flex courseNav" id="courseNav"><select id="dailyWeek" aria-label="Choose a week">'+select+'</select>'+
 '<button class="textBtn" id="outline">'+icon('map')+'Course outline</button>'+
 (next!==dayIndex&&!dailyDays.every(done)?dayLink(next,'Resume <span>day '+(next+1)+'</span>'+icon('arrow'),'textBtn resume'):'')+'</div>';
 const info='<div class="flex lessonInfo"><span class="caps">Day '+pad(n)+' / 168</span><span class="badge t'+t.kind.split(' ')[0]+'">'+esc(t.kind)+'</span><span class="thin flex">'+icon('clock')+duration(t.min)+'</span>'+
 (checked?'<span class="completed flex">'+icon('check')+'Done</span>':'')+'</div>';
 const title='<h2 id="lessonTitle" tabindex="-1">'+esc(t.title)+'</h2>';
 const materials='<div class="links flex">'+t.refs.map(ref).join('')+'</div>';
 const helpers=t.kind==='Career'?'<div class="links flex"><a class="external" href="#career">'+icon('case')+'Career templates</a><a class="external" href="#jobs">'+icon('send')+'Track jobs</a></div>':'';
 const body='<p class="concept">'+esc(t.concept)+'</p>'+materials+
 '<section class="exercise"><h3>'+(review?'Weekly challenge':visibility?'Career action':'Your exercise')+'</h3><p>'+esc(t.a)+'</p>'+(t.b?'<p>'+esc(t.b)+'</p>':'')+helpers+'</section>'+
 '<div class="goal flex">'+icon('flag')+'<div><strong>What to save</strong><p>'+esc(t.proof)+'</p></div></div>';
 const prompt='<section class="selfTest"><h3>'+(review?'Review your work':'Check your understanding')+'</h3><p>'+esc(t.q)+'</p><details id="answer"><summary>'+(review?'Show criteria':'Show answer')+'</summary><p>'+esc(t.answer)+'</p></details></section>';
 const notes='<label for="dailyNote">Notes &amp; evidence<textarea id="dailyNote" data-note="'+t.id+'" rows="3" maxlength="5000" placeholder="Write your answer, add a test name or paste a link to your own work…">'+esc(get('notes',t.id)||'')+'</textarea></label>';
 const actions='<div class="flex dayActions">'+dayLink(dayIndex-1,icon('left')+'Previous','textBtn previous')+'<button id="markDay" class="'+(checked?'borderBtn':'action')+'">'+icon(checked?'backup':'check')+(checked?'Undo completion':'Mark complete')+'</button>'+
 (n===dailyDays.length?'<a href="#jobs" class="borderBtn">Jobs '+icon('arrow')+'</a>':dayLink(dayIndex+1,'Next day '+icon('arrow'),checked?'action':'borderBtn'))+'</div>';
 return weekBar+'<div class="work dailyWork">'+dayList(week,i)+'<article class="panel pad lesson">'+info+title+body+extraPractice(t)+prompt+notes+actions+'</article></div>';
}
document.addEventListener('change',e=>{
 if(e.target.id==='dailyWeek')location.hash='day-'+(+e.target.value*7+1);
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');
 if(!btn)return;
 if(btn.id==='outline')courseOutline();
 if(btn.id!=='markDay')return;
 const t=dailyDays[dayIndex], state=!done(t),shown=$('answer').open;
 // Pin the lesson while marking it. A new visit to the daily plan resumes at the first gap.
 history.replaceState(null,'','#day-'+(dayIndex+1));
 set('done',t.id,state);
 render();
 $('answer').open=shown;
 $('markDay').focus({preventScroll:true});
 if(state)toast(dailyDays.every(done)?'Course complete. Review your feedback and next steps.':dailyWeeks[Math.floor(dayIndex/7)].tasks.every(done)?'Week complete. Your progress is saved.':'Day '+(dayIndex+1)+' complete');
 else toast('Day '+(dayIndex+1)+' reopened');
});

// Keep worksheet values in the same timestamped backup and sync model as personal drafts.
const ratingAreas=['Design','Access policy','Tests','Release judgment','Communication'];
function extraPractice(t){
 if(t.id==='w1t1'){
  const columns=['Job requirement','Evidence I have','What I’ll build'];
  const labels=['Application Security','Product Security','Java / IAM'];
  return '<section class="worksheet"><h3>Your skills table</h3>'+
   '<p>Use 15 minutes to find three roles, 20 to fill the table and 10 to choose your first gap.</p>'+
   '<p class="example"><strong>Example</strong> · API authorization → Spring Boot service experience → prove that a teammate’s denied edit leaves the owner’s note unchanged.</p>'+
   '<div class="sheetHead">'+columns.map(c=>'<strong>'+c+'</strong>').join('')+'</div>'+
   labels.map((label,i)=>'<fieldset><legend>'+label+'</legend><div class="sheetRow">'+columns.map((c,j)=>{
    const id='skills-'+i+'-'+j;
    return '<label><span>'+c+'</span><textarea rows="2" maxlength="500" data-draft="'+id+'" aria-label="'+label+' · '+c+'" placeholder="'+c+'">'+esc(get('drafts',id))+'</textarea></label>';
   }).join('')+'</div></fieldset>').join('')+'</section>';
 }
 if(!['r20','r24'].includes(t.id))return '';
 return '<section class="worksheet"><h3>Readiness scorecard</h3><p>Rate each area from your evidence. Aim for at least 8/10 with no zeros. Have a peer review the result.</p>'+
 ratingAreas.map((label,i)=>{
  const key=t.id+'-score-'+i;
  return '<label class="scoreRow">'+label+'<select data-rating="'+key+'">'+['Unrated','0 · Missing','1 · Guided','2 · Independent'].map((option,j)=>{
   const value=j===0?'':String(j-1);
   return '<option value="'+value+'" '+(value===get('drafts',key)?'selected':'')+'>'+option+'</option>';
  }).join('')+'</select></label>';
 }).join('')+'<strong id="ratingTotal" role="status">'+ratingTotal(t.id)+'</strong></section>';
}
function ratingTotal(id){
 const ratings=ratingAreas.map((_,i)=>get('drafts',id+'-score-'+i)).filter(v=>['0','1','2'].includes(v));
 if(ratings.length<5)return ratings.length+' of 5 rated';
 const total=ratings.reduce((n,x)=>n+Number(x),0);
 return total+' / 10 · '+(total>=8&&!ratings.includes('0')?'Practice target met. Record independent feedback.':'Revisit the lowest-rated area and repeat the review.');
}
document.addEventListener('change',e=>{
 if(e.target.dataset.rating){
  set('drafts',e.target.dataset.rating,e.target.value);
  $('ratingTotal').textContent=ratingTotal(dailyDays[dayIndex].id);
 }
});
