'use strict';

// Each chapter is plain text. Only the renderer creates markup, including for code snippets.
const book = (() => {
 const references = {
 "ports": [
  "Nmap · Port states",
  "https://nmap.org/book/man-port-scanning-basics.html"
 ],
 "python": [
  "Python · Local HTTP server",
  "https://docs.python.org/3/library/http.server.html"
 ],
 "tcp1": [
  "RFC 9293 · TCP",
  "https://www.rfc-editor.org/rfc/rfc9293.html"
 ],
 "tls1": [
  "RFC 8446 · TLS 1.3",
  "https://www.rfc-editor.org/rfc/rfc8446.html"
 ],
 "dnssec": [
  "DNSSEC",
  "https://www.cloudflare.com/dns/dnssec/how-dnssec-works/"
 ],
 "pq": [
  "NIST · Post-quantum standards",
  "https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/"
 ],
 "nist": [
  "NIST · Assessment planning",
  "https://csrc.nist.gov/pubs/sp/800/115/final"
 ],
 "asvs": [
  "OWASP · ASVS",
  "https://owasp.org/www-project-application-security-verification-standard/"
 ],
 "web10": [
  "OWASP · Web risks 2025",
  "https://owasp.org/Top10/2025/"
 ],
 "k8s": [
  "Kubernetes · Security checklist",
  "https://kubernetes.io/docs/concepts/security/security-checklist/"
 ],
 "hsts": [
  "MDN · HSTS",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security"
 ],
 "dnsq": [
  "RFC 9250 · DNS over QUIC",
  "https://www.rfc-editor.org/rfc/rfc9250.html"
 ],
 "wifi3": [
  "Apple · Wi-Fi security",
  "https://support.apple.com/guide/security/secure-access-to-wireless-networks-sec8a67fa93d/web"
 ],
 "custody": [
  "NIST · Forensic evidence",
  "https://csrc.nist.gov/pubs/sp/800/86/final"
 ],
 "kevc": [
  "CISA · KEV",
  "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"
 ],
 "jwt": [
  "RFC 8725 · JWT",
  "https://www.rfc-editor.org/rfc/rfc8725.html"
 ],
 "post": [
  "RFC 9110 · HTTP",
  "https://www.rfc-editor.org/rfc/rfc9110.html"
 ],
 "spr": [
  "Spring Security · Headers",
  "https://docs.spring.io/spring-security/reference/servlet/exploits/headers.html"
 ],
 "jpa": [
  "Spring Data · Query methods",
  "https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html"
 ],
 "cors": [
  "MDN · CORS",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS"
 ],
 "jdbc": [
  "Oracle · Prepared statements",
  "https://docs.oracle.com/javase/tutorial/jdbc/basics/prepared.html"
 ],
 "ssrf": [
  "OWASP · SSRF prevention",
  "https://cheatsheetseries.owasp.org/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html"
 ],
 "android": [
  "Android · Keystore",
  "https://developer.android.com/privacy-and-security/keystore"
 ],
 "ios": [
  "Apple · Keychain",
  "https://support.apple.com/guide/security/keychain-data-protection-secb0694df1a/web"
 ],
 "pwd": [
  "OWASP · Password storage",
  "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
 ],
 "totp": [
  "RFC 6238 · TOTP",
  "https://www.rfc-editor.org/rfc/rfc6238.html"
 ],
 "tool0": [
  "Wireshark · Display filters",
  "https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html"
 ],
 "tool1": [
  "Maven · Dependency tree",
  "https://maven.apache.org/plugins/maven-dependency-plugin/tree-mojo.html"
 ],
 "tool2": [
  "Python · SQLite",
  "https://docs.python.org/3/library/sqlite3.html"
 ],
 "tool3": [
  "Docker · Image metadata",
  "https://docs.docker.com/reference/cli/docker/image/inspect/"
 ],
 "tool4": [
  "Microsoft · WLAN",
  "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan"
 ],
 "tool5": [
  "Python · IP networks",
  "https://docs.python.org/3/library/ipaddress.html"
 ],
 "tool6": [
  "NetworkManager · nmcli",
  "https://www.networkmanager.dev/docs/api/latest/nmcli.html"
 ]
};
 Object.assign(sources,references);
 const extras=['nist','dnssec dnsq','ports python tcp1 tool5','','kevc tool1','pwd totp','','custody tls1 tool0','','','jwt','','post hsts spr','web10 asvs cors ssrf','jdbc jpa tool2','wifi3 tool4 tool6','android ios','','k8s ssdf tool3','pq tls1','','nist custody'];
 units.forEach((unit,i)=>{if(extras[i])unit.refs.push(...extras[i].split(' '));});
 const split=(s,c='|')=>[s.slice(0,s.indexOf(c)),s.slice(s.indexOf(c)+1)];
 const chapters=[null];
 const decks=Array.from({length:23},()=>[]);
 for(const text of readingParts.join('').trim().split(/\n(?=#\d+ )/)){
  const [head,...lines]=text.split('\n');
  const [,n,mins,title]=head.match(/^#(\d+) (\d+)\|(.+)$/);
  const unit=Math.floor((n-1)/4);
  const blocks=lines.map(line=>{
   const type=/^[+@%~>?=]/.test(line)?line[0]:'p';
   const body=type==='p'?line:line.slice(1);
   if(type==='~'){
    const [term,definition]=split(body);
    decks[unit].push({term,definition,n});
   }
   return {type,body};
  });
  chapters[+n]={title,mins:+mins,unit,blocks};
 }
 function heading(n){return chapters[n].title;}
 function time(n,entry){
  const c=chapters[n];
  const words=(entry.slice(1).join(' ')+' '+c.blocks.map(x=>x.body).join(' ')).trim().split(/\s+/).length;
  const read=Math.max(1,Math.ceil(words/160));
  return `~${read} min read · ${n===89?'4 hr mock':c.mins+' min practice'}`;
 }
 const tcp=`<figure class="tcpFig"><figcaption>TCP three-way handshake</figcaption>
 <svg viewBox="0 0 340 189" role="img" aria-label="Client sends SYN with sequence 100. Server sends SYN and ACK with sequence 500 and acknowledgement 101. Client acknowledges 501.">
 <path d="M36 33v142M304 33v142" stroke="currentColor" stroke-opacity=".42" stroke-dasharray="4 4"/>
 <g fill="currentColor" font-size="14" text-anchor="middle" font-weight="bold"><text x="36" y="21">Client</text><text x="304" y="21">Server</text></g>
 <g fill="var(--accent)" font-size="13" text-anchor="middle"><text x="170" y="53">SYN · seq 100</text><text x="170" y="146">ACK · seq 101 · ack 501</text></g>
 <text x="170" y="99" text-anchor="middle" font-size="13" fill="var(--violet)">SYN + ACK · seq 500 · ack 101</text>
 <path d="M36 63h264l-8-5m8 5-8 5M36 156h264l-8-5m8 5-8 5" fill="none" stroke="var(--accent)" stroke-width="2"/>
 <path d="M304 109H40l8-5m-8 5 8 5" fill="none" stroke="var(--violet)" stroke-width="2"/>
 <g font-size="11" fill="currentColor" text-anchor="middle"><text x="170" y="181">Both directions established</text></g></svg></figure>`;
 function widget(key,offline){
  if(key==='tcp')return tcp;
  if(key==='lab'){
   if(offline)return '<p>Local simulation outcomes for port 8765/tcp include open when the demo accepts a connection, closed after it stops and filtered when a policy prevents a decision.</p>';
   return `<section class="sandbox"><div class="split"><strong>TCP · 127.0.0.1</strong><small>Simulation only</small></div>
    <p>Choose a condition, predict the state and check your answer. This does not send traffic.</p>
    <div class="conditions">${['Listener running','Listener stopped','Policy drops traffic'].map((x,i)=>`<button data-condition="${i}" aria-pressed="${i===0}">${x}</button>`).join('')}</div>
    <pre>nmap -sT -n -p 8765 127.0.0.1</pre>
    <button class="action" id="observe">Check result ${icon('right')}</button><div id="observed" aria-live="polite"></div></section>`;
  }
  if(offline)return '';
  return `<section class="sandbox"><strong>Change the alert counts</strong>
    <p>Reduce missed cases to zero. Then increase false alerts. Watch which metric changes.</p>
    <div class="counts">${['True positives','False positives','False negatives','True negatives'].map((name,i)=>`<label>${name}<input type="number" min="0" max="1000000" value="${[18,6,2,74][i]}"></label>`).join('')}</div><output id="rates" aria-live="polite"></output></section>`;
 }
 function updateRates(){
  if(!$('rates'))return;
  const [a,b,c,d]=Array.from(document.querySelectorAll('.counts input'),e=>e.valueAsNumber);
  const rate=(x,y)=>y?(x/y*100).toFixed(1)+'%':'undefined';
  $('rates').textContent=[a,b,c,d].every(v=>Number.isInteger(v)&&v>=0&&v<=1000000)?
   `Precision ${rate(a,a+b)} · Recall ${rate(a,a+c)} · Accuracy ${rate(a+d,a+b+c+d)}`:'Use whole counts from 0 to 1,000,000.';
 }
 function renderBody(n,offline=false){
  let html='';
  const blocks=chapters[n].blocks;
  blocks.forEach(({type,body},i)=>{
   const id=`id="block${n}-${i}"`;
   const [first,second]=split(body);
   switch(type){
    case '+':html+=`<h3 ${id}>${esc(body)}</h3>`;break;
    case '~':
     if(blocks[i-1]?.type!=='~')html+='<dl>';
     html+=`<div ${id}><dt>${esc(first)}</dt><dd>${esc(second)}</dd></div>`;
     if(blocks[i+1]?.type!=='~')html+='</dl>';
     break;
    case '@':html+=`<ol class="route" ${id}>${body.split('|').map(x=>{
     const [label,detail]=split(x,'~');
     return `<li><b>${esc(label)}</b><span>${esc(detail)}</span></li>`;
    }).join('')}</ol>`;break;
    case '%':html+=`<figure class="example" ${id}><figcaption>${esc(first)}${offline?'':`<button data-copy title="Copy example">${icon('copy')}Copy</button>`}</figcaption><pre><code>${esc(second.replaceAll('\\n','\n'))}</code></pre></figure>`;break;
    case '>':html+=`<p class="worked" ${id}>${esc(body)}</p>`;break;
    case '?':html+=`<details class="checkpoint" ${id} ${offline?'open':''}><summary>${esc(first)}</summary><p>${esc(second)}</p></details>`;break;
    case '=':html+=widget(body,offline);break;
    default:html+=`<p ${id}>${esc(body)}</p>`;
   }
  });
  const guide=blocks.some(x=>x.type==='%'&&x.body.startsWith('Python 3 •'))?
   '<details class="runGuide"><summary>How to run the Python examples</summary><p>Use Python 3.10 or newer. Copy a Python example into a fresh plain-text file named study.py. Open a terminal in its folder. Run <code>py -3 study.py</code> on Windows or <code>python3 study.py</code> on Linux or macOS. Run each example separately. The explanation below each sample also gives the expected result for phone users.</p></details>':'';
  return `<section class="reading">${guide}${html}</section>`;
 }
 function quickLinks(n){
  const parts=chapters[n].blocks.map((b,i)=>b.type==='+'?`<button data-jump="block${n}-${i}">${esc(b.body)}</button>`:'').join('');
  return `<div class="lessonNav"><details><summary>In this lesson</summary><div>${parts}<button data-jump="work">Practice and notes</button></div></details>
    <button data-jump="myNotes">${icon('note')} My notes</button></div>`;
 }
 function toolsBar(i){
  return `<div class="bookTools"><button class="borderBtn" data-find>${icon('map')}Find a topic</button>
   ${i!==undefined?`<button class="borderBtn" data-deck="${i}">${icon('checklist')}${decks[i].length} review cards</button>`:''}
   <button data-save class="textBtn" title="Download all 90 days as one offline HTML file, without personal notes">${icon('backup')}Save all lessons</button></div>`;
 }
 function map(){
  const classic=['Fundamentals','Reconnaissance','System security','Network & perimeter','Web security','Wireless','Mobile, IoT & OT','Cloud','Cryptography'];
  const ranges=[[1,4],[5,16],[17,28],[29,48],[49,60],[61,64],[65,72],[73,76],[77,80]];
  const detail=(name,count,pairs)=>`<div class="mapRow"><span>${esc(name)}<small>${count}</small></span><div>${pairs.map(([s,e])=>`<a href="#day-${s}">Days ${s}–${e}</a>`).join('')}</div></div>`;
  return `${toolsBar()}<details class="examMap"><summary>Exam domains and study days</summary><p>Use this study map to find related lessons. The outlines set the exam distribution. The day groupings are our suggested route. Higher-risk topics focus on recognition, controls and safe analysis of supplied evidence.</p>
   <h3>Version 5 · 125 questions</h3>
   ${classic.map((label,i)=>{const [lo,hi]=ranges[i];return detail(label,paper.slice((lo-1)/4,hi/4).reduce((total,group)=>total+group.length,0)+' MCQs',[ranges[i]]);}).join('')}
   <h3>From 1 February 2027 · 170 marks</h3><p>The mixed mock uses written practice cases in place of a live practical environment.</p>
   ${domainNames.map((name,i)=>detail(name,hybridCounts[i]+' MCQs · '+caseCounts[i]+' practical · '+(hybridCounts[i]+5*caseCounts[i])+' marks',units.flatMap((u,j)=>u.domains.includes(i+1)?[[j*4+1,j*4+4]]:[]))).join('')}
   <div class="flex links">${ref('v5')}${ref('v6')}</div></details>`;
 }

 function jump(id){
  const elem=$(id);
  if(!elem)return;
  if(elem.tagName==='DETAILS')elem.open=true;
  elem.tabIndex=-1;
  elem.focus({preventScroll:true});
  elem.scrollIntoView({block:'start'});
  if(elem.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
   elem.animate([{backgroundColor:'var(--tint)'},{backgroundColor:'transparent'}],{duration:1250});
 }
 function findTopic(){
  showDialog('Find a topic',`<input id="topicQuery" type="search" placeholder="Search 90 days, e.g. Nmap, JWT, LDAP" aria-label="Search all lessons" autocomplete="off">
   <div class="suggest">${['Nmap','Spring','DNS','HSTS','RPO','PKI'].map(x=>`<button data-word="${x}">${x}</button>`).join('')}</div>
   <p id="matchCount" role="status"></p><div id="matches"></div>`);
  const input=$('topicQuery');
  const update=()=>{
   const q=input.value.trim().toLowerCase();
   const hits=chapters.slice(1).flatMap(({title,blocks,unit},index)=>{
    const n=index+1;
    const fullName=title+' '+(units[unit]?.name||'Final review');
    const j=blocks.findIndex(b=>b.type!=='='&&b.body.toLowerCase().includes(q));
    const named=fullName.toLowerCase().includes(q);
    if(!named&&j<0)return [];
    const s=(j>=0?blocks[j].body:fullName).replaceAll('|',' · ').replaceAll('~',' ').replaceAll('\\n',' ');
    const start=Math.max(0,s.toLowerCase().indexOf(q)-32);
    return [{n,title,idx:named?-1:j,preview:(start?'…':'')+s.slice(start,start+125)+(s.length>start+125?'…':''),named}];
   });
   if(q)hits.sort((a,b)=>Number(b.named)-Number(a.named));
   $('matchCount').textContent=hits.length?hits.length+' matching '+(hits.length===1?'day':'days'):'No matching lesson. Try a shorter phrase.';
   $('matches').innerHTML=hits.map(({n,title,idx,preview})=>`<button data-found="${n}" data-hit="${idx}"><b>Day ${n} · ${esc(title)}</b><span>${esc(preview)}</span></button>`).join('');
  };
  input.oninput=update;
  $('formArea').onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.word){input.value=b.dataset.word;update();input.focus();}
   if(b.dataset.found){
    const n=+b.dataset.found;
    const target=+b.dataset.hit===-1?'lessonHeading':'block'+n+'-'+b.dataset.hit;
    closeDialog();
    const scroll=()=>requestAnimationFrame(()=>jump(target));
    if(n===day&&$('lessonHeading'))scroll();
    else if(location.hash==='#day-'+n)scroll();
    else {window.addEventListener('hashchange',scroll,{once:true});visit('day-'+n);}
   }
  };
  update();input.focus();
 }
 function review(i){
  const deck=decks[i];
  let queue=shuffle(deck),index=0,missed=[],score=0;
  showDialog('Review cards','');
  function face(){
   const card=queue[index];
   if(!card){
    $('formArea').innerHTML=`<div class="caps">Round complete</div><h3>${score} of ${queue.length} correct</h3><p>These quick checks are for recall. Your saved quiz score stays unchanged.</p><div class="flex links">${missed.length?'<button class="action" id="missedCards">Retry missed</button>':''}<button class="borderBtn" id="freshDeck">All cards again</button></div>`;
    if(missed.length)$('missedCards').onclick=()=>reset(missed);
    $('freshDeck').onclick=()=>reset(deck);
    return;
   }
   const choices=shuffle([card,...shuffle(deck.filter(c=>c!==card)).slice(0,3)]);
   $('formArea').innerHTML=`<div class="caps">${index+1} / ${queue.length} · ${score} correct</div><p>Choose the term that fits the description.</p><div class="termPrompt">${esc(card.definition)}</div>
    <div id="termChoices">${choices.map((x,j)=>`<button class="borderBtn" data-pick="${j}">${esc(x.term)}</button>`).join('')}</div>
    <div id="why" aria-live="polite"></div>`;
   $('termChoices').onclick=e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    const chosen=choices[+b.dataset.pick];
    const ok=chosen===card;
    if(ok)score++;else missed.push(card);
    [...$('termChoices').children].forEach((o,j)=>{o.disabled=true;if(choices[j]===card)o.classList.add('keyTerm');});
    $('why').innerHTML=`<p><b>${ok?'Correct':'Answer · '+esc(card.term)}</b> · Day ${card.n}</p>${ok?'':`<p><b>${esc(chosen.term)}</b> · ${esc(chosen.definition)}</p>`}<button class="action" id="nextCard">${index+1===queue.length?'See score':'Next card'} ${icon('arrow')}</button>`;
    $('nextCard').onclick=()=>{index++;face();};
    $('nextCard').focus();
   };
   $('termChoices').firstChild.focus({preventScroll:true});
   $('modal').scrollTop=0;
  }
  function reset(cards){queue=shuffle(cards);index=score=0;missed=[];face();}
  face();
 }
 // Generate from course constants only. Never include the current DOM, personal notes or progress.
 function offlineBook(){
  const chaptersHTML=chapters.slice(1).map(({title,unit},j)=>{
   const n=j+1;
   const [,lead,task,answer]=dayEntries(unit)[j%4];
   const sourceLinks=(units[unit]?.refs||['v5','v6']).map(k=>ref(k)).join(' ');
   return `<article id="day-${n}"><a href="#top">Contents ↑</a><h2>Day ${n} · ${esc(title)}</h2>${j%4===3?'':`<p>${esc(lead)}</p>`}${renderBody(n,true)}
    <h3>Practice</h3><p>${esc(task)}</p><p>${esc(answer)}</p>
    ${units[unit]?`<p><b>${esc(distinctions[unit][0])}</b> · ${esc(distinctions[unit][1])}</p>`:''}
    <p>Optional references</p><div class="refs">${sourceLinks}</div></article>`;
  }).join('');
  const page=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>CEH Prep · 90 days of notes</title>
   <style>:root{--accent:#2749af;--violet:#623ba4}body{margin:auto;padding:1rem;max-width:47rem;color:#1d314b;font:17px/1.6 system-ui}h1,h2,h3{line-height:1.22}h3{margin-top:1.7em}article{border-top:1px solid #dee4f0;margin-top:3em;padding-top:2em;overflow-wrap:anywhere}a{color:var(--accent)}.refs a{display:block}dt,summary,figcaption{font-weight:bold}dt{margin-top:1em}dd{margin:0}ol.route,figure,details,.worked{background:#f3f6fc;border-radius:.6em;padding:1em;margin:1em 0}ol.route{padding-left:2em}.route span{display:block}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:.86em}summary{cursor:pointer}.i{display:none}.tcpFig svg{max-width:30rem;display:block;margin:auto}@media print{article{break-before:page}figure,dl>div,details{break-inside:avoid}h3{break-after:avoid}}</style>
   <body><h1 id="top">CEH Prep · Course notes</h1>
   <p>90 days of lessons, examples and worked answers. Use your browser’s Find command to search. Quizzes, interactive exercises, progress and personal notes remain in the <a href="https://bineet0418.github.io/Create-my-notes/ceh/">online portal</a>. Independent study material, unaffiliated with EC-Council.</p><ol>${chapters.slice(1).map(({title},i)=>`<li><a href="#day-${i+1}">${esc(title)}</a></li>`).join('')}</ol>${chaptersHTML}</body></html>`;
  const url=URL.createObjectURL(new Blob([page],{type:'text/html;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download='CEH-90-day-notes.html';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  toast('Saving 90 lessons for offline reading. Personal notes are excluded.');
 }
 $('modal').addEventListener('close',()=>{$('formArea').onclick=null;});
 $('content').addEventListener('input',e=>{if(e.target.closest('.counts'))updateRates();});
 $('content').addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  const data=b.dataset;
  if(data.jump)jump(data.jump);
  if('find' in data)findTopic();
  if('save' in data)offlineBook();
  if('deck' in data)review(+data.deck);
  if('copy' in data){
   const code=b.closest('figure').querySelector('code');
   try {await navigator.clipboard.writeText(code.textContent);toast('Example copied');}
   catch {const r=document.createRange();r.selectNodeContents(code);const s=getSelection();s.removeAllRanges();s.addRange(r);toast('Example selected. Use Copy to save it.');}
  }
  if('condition' in data){
   document.querySelectorAll('[data-condition]').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
   $('observed').replaceChildren();
  }
  if(b.id==='observe'){
   const i=+document.querySelector('[data-condition][aria-pressed="true"]').dataset.condition;
   const [state,reason]=[
    ['open','The local TCP connection succeeded. The name of the application is still unknown.'],
    ['closed','The host refused this connection. The example service is stopped.'],
    ['filtered','This exercise assumes the policy silently discards the attempt. An actual timeout can have other causes.']
   ][i];
   $('observed').innerHTML=`<pre>8765/tcp   ${state}   unknown</pre><p>${reason}</p>`;
  }
 });
 return {time,heading,renderBody,quickLinks,toolsBar,map,updateRates};
})();
