// Public recruitment data stays separate from each profile's saved notes.
window.jobsBoard = (() => {
  'use strict';
  const tabs = [...document.querySelectorAll('[data-jobs]')];
  const list = $('jobList');
  const refresh = $('jobsRefresh');
  const format = new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
  const ist = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'});
  function today() {
    const parts = Object.fromEntries(ist.formatToParts(new Date()).map(p => [p.type,p.value]));
    return [parts.year,parts.month,parts.day].join('-');
  }
  const pretty = day => format.format(new Date(day+'T00:00:00Z'));
  const validDate = day => typeof day === 'string' && /^\d{4}-\d\d-\d\d$/.test(day) &&
    Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0,10) === day;
  const daysUntil = (day,now) => (Date.parse(day)-Date.parse(now))/86400000;
  const textField = value => typeof value === 'string' && !!value.trim();
  let feed, loading = false, failed = false, lastFetch = 0, active = 'open', lastDay = '', nextClose = Infinity;
  function official(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password && !url.port &&
        /(^|\.)(gov\.in|nic\.in|digitalindiacorporation\.in|cert-in\.org\.in|cdac\.in)$/.test(url.hostname);
    } catch { return false; }
  }
  function validFeed(value) {
    return validDate(value?.asOf) && Array.isArray(value.sources) && value.sources.length &&
      value.sources.every(s => s && [s.name,s.org,s.summary].every(textField) && official(s.url)) &&
      Array.isArray(value.items) && value.items.every(item => item &&
        [item.id,item.org,item.title,item.requirement].every(textField) && validDate(item.checked) &&
        official(item.notice) && (!item.apply || official(item.apply)) &&
        (!item.deadline || validDate(item.deadline)) &&
        (!item.closesAt || (typeof item.closesAt === 'string' && !!item.deadline &&
          item.closesAt.startsWith(item.deadline+'T') && item.closesAt.endsWith('+05:30') &&
          Number.isFinite(Date.parse(item.closesAt)))) &&
        ['open','closed','notice'].includes(item.status) &&
        (item.status !== 'open' || (item.deadline && item.apply))) &&
      new Set(value.items.map(item => item.id)).size === value.items.length;
  }
  const showing = () => inJobs() && !$('search').value.trim() && !document.body.classList.contains('locked');
  async function load() {
    if (loading) return;
    failed = false;
    loading = true;
    refresh.disabled = true;
    if (showing()) draw();
    try {
      const response = await fetch('./jobs.json',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
      if (!response.ok) throw Error();
      const update = await response.json();
      if (!validFeed(update)) throw Error();
      feed = update;
      lastFetch = Date.now();
    } catch {
      failed = true;
    } finally {
      loading = false;
      refresh.disabled = false;
      if (showing()) draw();
    }
  }
  function external(url,label,style='') {
    const link = el('a',style,label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(icon('diagonal'));
    return link;
  }
  function sourceCard(s) {
    const block = el('article','jobs-source');
    block.append(external(s.url,s.org),el('h2','',s.name),el('p','',s.summary));
    return block;
  }
  function closed(item,now) {
    return item.status === 'closed' || (item.status === 'open' &&
      (item.deadline < now || (item.closesAt && Date.now() >= Date.parse(item.closesAt))));
  }
  function isOpen(item,now) {
    return item.status === 'open' && !closed(item,now);
  }
  function deadline(item) {
    const time = item.closesAt ? ' · '+item.closesAt.slice(11,16)+' IST' : '';
    return pretty(item.deadline)+time;
  }
  function existing(item) {
    return data.notes.find(n => n.jobId === item.id);
  }
  function track(item) {
    let note = existing(item);
    if (!note) {
      const section = jobsFolder();
      if (!data.sections.includes(section)) data.sections.push(section);
      const body = [item.location,item.type,'Deadline — '+deadline(item),item.requirement,
        'Listing checked '+pretty(item.checked),item.notice,item.apply,'','Next steps',''].filter(v => v != null).join('\n');
      note = {title:item.org+' · '+item.title,body,section,jobId:item.id,jobStage:'Saved',
        kind:'blank',star:false,done:false,updated:Date.now()};
      data.notes.unshift(note);
      save();
      render();
    }
    openEditor(note);
    $('body').focus();
    $('body').setSelectionRange(note.body.length,note.body.length);
    $('body').scrollTop = $('body').scrollHeight;
  }
  function jobCard(item,now) {
    const block = el('article','jobs-card');
    const open = isOpen(item,now);
    const head = el('div','jobs-line');
    const days = open ? daysUntil(item.deadline,now) : null;
    const label = open ? days === 0 ? 'Closes today' : days === 1 ? 'Closes tomorrow' : 'Open' :
      closed(item,now) ? 'Closed' : (item.label || 'Notice');
    const badge = el('span','jobs-badge'+(open ? days <= 3 ? ' urgent' : ' available' : ''),label);
    head.append(el('strong','',item.org),badge);
    const context = [item.location,item.type].filter(Boolean).join(' · ');
    block.append(head,el('h2','',item.title),el('p','jobs-context',context));
    if (item.deadline) {
      const due = el('div','jobs-due row');
      due.append(icon('calendar'),el('span','',(open ? 'Apply by ' : 'Deadline · ')+deadline(item)));
      block.append(due);
    }
    block.append(el('p','jobs-requirement',item.requirement));
    if (item.detail || item.action) {
      const detail = el('details','jobs-detail');
      detail.append(el('summary','',open ? 'Eligibility and how to apply' : 'More details'));
      if (item.detail) detail.append(el('p','',item.detail));
      if (open && item.action) detail.append(el('p','',item.action));
      block.append(detail);
    }
    const actions = el('div','jobs-actions');
    if (open) actions.append(external(item.apply,'Application portal','primary'));
    const saved = existing(item);
    if (open || saved) {
      const button = el('button','secondary',saved ? (saved.jobStage || 'Saved')+' · Edit note' : 'Save job');
      button.onclick = () => track(item);
      actions.append(button);
    }
    actions.append(external(item.notice,'Official notice'));
    block.append(actions,el('small','','Checked '+pretty(item.checked)));
    return block;
  }
  function draw() {
    const mine = active === 'mine';
    const now = today();
    lastDay = now;
    const open = (feed?.items || []).filter(i => isOpen(i,now)).sort((a,b)=>a.deadline.localeCompare(b.deadline));
    nextClose = Math.min(...open.filter(i => i.closesAt).map(i => Date.parse(i.closesAt)));
    const section = jobsFolder();
    const notes = data.notes.filter(n => n.section === section).length;
    for (const tab of tabs) {
      const mode = tab.dataset.jobs;
      tab.setAttribute('aria-pressed',mode === active);
      const label = {open:'Open',mine:'My notes',notices:'Notices',sources:'Sources'}[mode];
      const count = mode === 'mine' ? notes : feed && mode === 'open' ? open.length : null;
      tab.textContent = label + (count === null ? '' : ' '+count);
    }
    const update = $('jobUpdate');
    update.classList.toggle('jobs-alert',failed && !mine);
    list.replaceChildren();
    list.className = active === 'sources' ? 'jobs-sources' : '';
    if (mine) {
      update.textContent = 'Saved jobs and application status follow your notebook’s usual sharing and sync settings.';
      return true;
    }
    const status = loading ? 'Loading updates…' : failed ? 'Couldn’t refresh. '+(feed ? 'Showing earlier information.' : 'Try Refresh. Your job notes are still available.') : '';
    const review = feed ? 'Last review · '+pretty(feed.asOf) : '';
    const stale = feed && daysUntil(now,feed.asOf)>2;
    update.textContent = [status,review,stale ? 'Check the official portal for changes.' : ''].filter(Boolean).join('  ');
    if (!feed) return false;
    if (active === 'sources') {
      list.append(...feed.sources.map(sourceCard));
    } else {
      const items = active === 'open' ? open : feed.items.filter(i => !isOpen(i,now));
      if (items.length) list.append(...items.map(i => jobCard(i,now)));
      else {
        const box = el('div','jobs-empty');
        box.append(el('h2','',active === 'open' ? 'No verified openings right now' : 'No other notices'));
        const go = el('button','secondary','Browse official sources');
        go.onclick = () => select('sources');
        box.append(go);
        list.append(box);
      }
      if (active === 'open') {
        list.append(el('p','jobs-foot','Each vacancy has its own deadline. Check the closing time on the official portal. Saving a job only creates a notebook entry.'));
      }
    }
    return false;
  }
  function select(name) {
    active = name;
    render();
  }
  for (const tab of tabs) tab.onclick = () => select(tab.dataset.jobs);
  refresh.onclick = load;
  function enter() {
    active = 'open';
    if (Date.now()-lastFetch > 60000 || !feed) load();
  }
  function checkTime() {
    if (!showing() || document.querySelector('dialog[open]')) return;
    if (Date.now()-lastFetch > 15*60000 && !failed) load();
    else if (lastDay !== today() || Date.now() >= nextClose) draw();
  }
  setInterval(checkTime,60000);
  window.addEventListener('focus',checkTime);
  document.addEventListener('visibilitychange',() => { if (!document.hidden) checkTime(); });
  return {enter,draw,showNotes:() => select('mine')};
})();
// The first sign-in may finish before this optional script loads.
if (inJobs()) {
  window.jobsBoard.enter();
  render();
}
