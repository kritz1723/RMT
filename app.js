const groups = ['Requirements','Sources','Design outputs','Risks','Evidence','Change & release','Quality events','Post-market'];
const descriptions = ['User needs, system inputs, and subsystem specifications.','Controlled inputs and applicability decisions.','Specifications and implementation references.','Hazard evaluations and linked controls.','Test protocols and executed results.','Change impact and release decisions.','Defects, nonconformances, and corrective or preventive actions.','Complaints, signals, vigilance assessments, and field actions.'];
const rows = [
 ['UN-001','Recognize a disconnected sensor','User need','Approved',0,'The operator can identify which sensor needs attention.'],
 ['SYS-014','Indicate loss of sensor connection','System input','In review',0,'When the sensor is disconnected, the monitor identifies the affected channel. Acceptance is assessed against the approved alert specification.'],
 ['SW-023','Display the affected channel','Subsystem','Approved',0,'The status panel identifies the disconnected channel and clears the indication after reconnection.'],
 ['SYS-018','Retain event history','System input','Draft',0,'The monitor retains the sequence of connection events for subsequent review.'],
 ['SRC-001','Operator workflow observation','User research','Approved',1,'Fictional formative observation. Operators need to identify a disconnected channel during monitoring.'],
 ['SRC-002','Risk management applicability','Standard review','In review',1,'Illustrative applicability record for ISO 14971. Regulatory Affairs owns the project-specific decision.'],
 ['DES-004','Channel status specification','Design output','Approved',2,'Defines disconnected, reconnecting, and connected display states.'],
 ['IMP-009','Status panel implementation','Code revision','In review',2,'Demo build 1.2-rc2 implements the channel status specification.'],
 ['RSK-003','Missed sensor disconnection','Risk control','In review',3,'A missed disconnection could delay recognition of missing data. The proposed control identifies the affected channel. Residual-risk review is open.'],
 ['TC-011','Verify channel indication','Test case','Approved',4,'Disconnect the simulated sensor and compare the affected channel against the design input.'],
 ['RUN-008','Channel indication · build rc2','Test run','Passed',4,'Demo bench run against TC-011 revision A. The channel indicator matched the expected result.'],
 ['VAL-002','Operator recognition study','Validation','Planned',4,'Planned simulated-use evaluation against the operator need. Execution evidence is pending.']
];
const edges=[['SRC-001','UN-001'],['SRC-002','RSK-003'],['UN-001','SYS-014'],['SYS-014','SW-023'],['SYS-014','RSK-003'],['SW-023','DES-004'],['DES-004','IMP-009'],['SYS-014','TC-011'],['RSK-003','TC-011'],['TC-011','RUN-008'],['IMP-009','RUN-008'],['UN-001','VAL-002']];
const byId=id=>document.getElementById(id);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if(project){rows.length=0;edges.length=0;}else{rows.push(...impactExamples);}
const savedKey='rmt.preview.records.v1'+projectSuffix;
let custom=[];
try{custom=JSON.parse(localStorage.getItem(savedKey)||'[]').filter(r=>Array.isArray(r)&&(r.length===6||(r.length===7&&r[6]&&typeof r[6]==="object"&&!Array.isArray(r[6])))&&r.slice(0,6).every((v,i)=>i===4?Number.isInteger(v)&&v>=0&&v<groups.length:typeof v==='string'));}catch{}
rows.push(...custom);
let current=0;
const tabs=byId('tabs'), dialog=byId('detail'), search=byId('search');
function selectGroup(index){byId("guide").hidden=true;byId("register").hidden=false;current=index;search.value='';render();}
groups.forEach((name,i)=>{const b=document.createElement('button');b.className='tab';b.textContent=name;b.onclick=()=>selectGroup(i);tabs.append(b);});
const stageDefs=[['Inputs',1,9.17,11,'▤'],['Requirements',0,29.17,52,'≡'],['Design & code',2,50,88,'⌘'],['Risk controls',3,70.83,52,'◇'],['V&V evidence',4,90.83,11,'✓']];
stageDefs.forEach(([name,idx,x,y,symbol])=>{const b=document.createElement('button');b.className='stage';b.dataset.index=idx;b.style.left=x+'%';b.style.top=y+'px';b.innerHTML='<span class="node">'+symbol+'</span>'+name;b.onclick=()=>selectGroup(idx);byId('stages').append(b);});
function render(){
 const list=rows.filter(r=>r[4]===current&&r.slice(0,4).join(' ').toLowerCase().includes(search.value.toLowerCase()));
 byId('heading').textContent=['Requirement register','Source register','Design outputs','Risk register','Verification & validation','Change & release','Quality events','Post-market surveillance'][current];
 if(current===0 && byId('mode').value==='Agile')byId('heading').textContent='Requirements board';
 byId('desc').textContent=descriptions[current]; byId('location').textContent=groups[current];
 [...tabs.children].forEach((b,i)=>{b.classList.toggle('active',i===current);b.setAttribute('aria-pressed',i===current);});
 document.querySelectorAll('.stage').forEach(b=>b.classList.toggle('on',Number(b.dataset.index)===current));
 const target=byId('records');
 const status=s=>s==='In review'?'review':['Approved','Passed'].includes(s)?'':'draft';
 if(!list.length){target.innerHTML='<p class="empty">No matching records.</p>';return;}
 if(byId('mode').value==='Agile'){
 const lanes=[['Backlog',['Draft','Planned','Open']],['In review',['In review','Failed','Investigating','Action in progress','Awaiting review']],['Done',['Approved','Passed','Closed']]];
 target.innerHTML='<div class="board">'+lanes.map(([name,states])=>{const items=list.filter(r=>states.includes(r[3]));return '<div class="lane"><h3>'+name+' · '+items.length+'</h3>'+items.map(r=>'<button class="card" data-id="'+escapeHtml(r[0])+'"><span class="id">'+escapeHtml(r[0])+'</span>'+escapeHtml(r[1])+'</button>').join('')+'</div>';}).join('')+'</div>';
 }else{
 target.innerHTML='<div class="table"><div class="row th"><span>Record ID</span><span>Title</span><span>Type</span><span>Status</span><span class="end"></span></div>'+list.map(r=>'<button class="row" data-id="'+escapeHtml(r[0])+'"><span class="id">'+escapeHtml(r[0])+'</span><strong>'+escapeHtml(r[1])+'</strong><span class="level">'+escapeHtml(r[2])+'</span><span class="status '+status(r[3])+'">'+escapeHtml(r[3])+'</span><span class="end">›</span></button>').join('')+'</div>';
 }}
const editKey='rmt.preview.workitems.v1'+projectSuffix;
const levels=['Unclassified','User need','System input','Subsystem'];
let edits={};
try { edits=JSON.parse(localStorage.getItem(editKey)||'{}') || {}; } catch {}
for(const record of rows){
 const patch=edits[record[0]];
 if(patch && [patch.type,patch.status,patch.title,patch.description].every(v=>typeof v==='string')){
  record[1]=patch.title;record[2]=patch.type;record[3]=patch.status;record[5]=patch.description;
 }
}
function options(items,value){
 return items.map(item=>'<option'+(item===value?' selected':'')+'>'+escapeHtml(item)+'</option>').join('');
}
const relationshipTypes={
 derived:['Derives from','Parent of'],
 implementation:['Implements','Implemented by'],
 verification:['Verifies','Verified by'],
 control:['Controls','Controlled by'],
 execution:['Executes','Executed by'],
 escalation:['Escalates to','Raised from'], resolution:['Resolves','Resolved by'], affects:['Affects requirement','Affected by defect'], uses:['Uses','Used by'], contains:['Contains test','In test suite'], related:['Related to','Related to']
};
const sampleTypes=['derived','derived','derived','derived','control','implementation','implementation','verification','verification','execution','verification','verification'];
function projectLinks(){
 const sample=edges.map(([parent,child],i)=>i===4?[parent,child,sampleTypes[i]]:[child,parent,sampleTypes[i]]);
 return sample.concat(project?[]:impactExampleLinks,Object.values(edits).flatMap(p=>Array.isArray(p.links)?p.links:[]));
}
function fieldsForRecord(record){
 const definitions=definitionFor(record).fields;
 // Older locally created requirements already store acceptance criteria in the main text.
 return record[0].startsWith('REQ-')?definitions.filter(name=>name!=='Acceptance criteria'):definitions;
}
function showRecord(id){
 const r=rows.find(item=>item[0]===id);
 if(!r)return;
 const patch=edits[id]||{};
 const history=Array.isArray(patch.history)?patch.history:[];
 const linked=projectLinks().filter(([a,b])=>a===id||b===id).map(([a,b,type])=>({item:rows.find(x=>x[0]===(a===id?b:a)),label:relationshipTypes[type]?.[a===id?0:1]})).filter(x=>x.item&&x.label);
 const states=r[4]>=6?['Open','Investigating','Action in progress','Awaiting review','Closed']:id.startsWith('RUN-')?['Planned','Passed','Failed']:['Draft','In review','Approved',...(r[4]===4?['Planned']:[])];
 const e=escapeHtml;
 const targets=rows.filter(item=>item[0]!==id);
 const linkEditor=targets.length?'<details class="activity"><summary>Add a work-item link</summary><label>Relationship<select name="relation">'+Object.entries(relationshipTypes).map(([key,names])=>'<option value="'+key+'">'+names[0]+'</option>').join('')+'</select></label><label>Target work item<select name="target"><option value="">Select a record</option>'+targets.map(x=>'<option value="'+e(x[0])+'">'+e(x[0]+' · '+x[1])+'</option>').join('')+'</select></label></details>':'';
 const descriptionLabel=id.startsWith('REQ-')?'Acceptance criteria':'Description';
 const definitions=fieldsForRecord(r);
 const attributes=patch.attributes||r[6]||{};
 const fieldEditor='<details class="item-specific"><summary>'+e(definitionFor(r).type)+' fields</summary>'+definitions.map(name=>'<label>'+e(name)+'<textarea rows="2" maxlength="4000" name="attribute:'+e(name)+'">'+e(attributes[name]||'')+'</textarea></label>').join('')+'</details>';
 const links=linked.map(({item,label})=>'<button type="button" class="relation" data-id="'+e(item[0])+'"><span class="id">'+e(item[0])+'</span><span>'+e(item[1])+'<small>'+e(label)+' · '+e(item[2])+'</small></span><span aria-hidden="true">›</span></button>').join('');
 dialog.classList.add('workitem');
 dialog.setAttribute('aria-label',id+' '+r[1]);
 byId('inside').innerHTML='<div class="workbar">'+e(projectName)+' &nbsp; / &nbsp; '+groups[r[4]]+'</div><div class="itemhead"><small>WORK ITEM &nbsp; / &nbsp; '+e(id)+'</small><h2>'+e(r[1])+'</h2></div><form class="itemform"><div class="itemlayout"><div class="story"><h3>Details</h3><label>Title<input required maxlength="120" name="title" value="'+e(r[1])+'"></label><label>'+descriptionLabel+'<textarea rows="4" required name="description">'+e(r[5])+'</textarea></label>'+fieldEditor+'<h3>Linked work items <b>'+linked.length+'</b></h3>'+(links||'<p>No linked work items yet.</p>')+linkEditor+'<details class="activity"><summary>Activity ('+history.length+')</summary>'+(history.slice().reverse().map(entry=>'<p>'+e(entry)+'</p>').join('')||'<p>No local edits recorded.</p>')+'</details></div><div class="fields"><h3>Work item fields</h3><label>Status<select name="status">'+options(states,r[3])+'</select></label><label>Assigned to<input maxlength="80" name="owner" placeholder="Unassigned" value="'+e(patch.owner||'')+'"></label>'+(r[4]===0?'<label>Requirement level<select name="type">'+options(levels,r[2])+'</select></label>':'<label>Record type<strong>'+e(r[2])+'</strong></label>')+processOptions(patch.step||'')+(project?'':'<label>Release<strong>1.2</strong></label>')+'</div></div><div class="itemactions"><span role="status"></span><button class="primary">Save changes</button></div></form>';
 const form=dialog.querySelector('form');
 if(r[2]==='Defect')mountImpact(form,r,patch);
 form.onsubmit=event=>{
  event.preventDefault();
  const values=new FormData(form);
  const next={title:values.get('title').trim(),description:values.get('description').trim(),status:values.get('status'),owner:values.get('owner').trim(),type:values.get('type')||r[2]};
  next.step=values.get('step')||'';const notice=form.querySelector('[role=status]');
  if(!next.title||!next.description){notice.textContent='Enter a title and description.';return;}
  if(next.type==='Unclassified' && next.status==='Approved'){notice.textContent='Choose a level before approval.';return;}
  const fields=[[next.step,patch.step||'','process step'],[next.title,r[1],'title'],[next.description,r[5],'description'],[next.type,r[2],'level'],[next.status,r[3],'status'],[next.owner,patch.owner||'','assignee']].filter(([a,b])=>a!==b).map(f=>f[2]);
  next.attributes={...attributes};
  for(const name of definitions){
   const value=values.get('attribute:'+name).trim();
   if(value!==(attributes[name]||''))fields.push(name);
   next.attributes[name]=value;
  }
  next.links=[...(patch.links||[])];
  if(r[2]==='Defect'){
   next.reproduction=values.get('reproduction');
   if(next.reproduction!==(patch.reproduction||defaultReproduction(id)))fields.push('reproduction status');
   const impacted=values.get('impacted');
   if(impacted&&!projectLinks().some(([a,b,t])=>a===id&&b===impacted&&t==='affects')){
    next.links.push([id,impacted,'affects']);fields.push('affected requirement '+impacted);
   }
  }
  const target=values.get('target');
  if(target){
   const type=values.get('relation');
   const duplicate=projectLinks().some(([a,b,t])=>t===type&&((a===id&&b===target)||(type==='related'&&a===target&&b===id)));
   if(duplicate){notice.textContent='That relationship already exists.';return;}
   next.links=[...next.links,[id,target,type]];
   fields.push(relationshipTypes[type][0]+' '+target);
  }
  if(!fields.length){notice.textContent='Already saved.';return;}
  next.history=[...history,new Date().toLocaleString()+' · Updated '+fields.join(', ')];
  const updated={...edits,[id]:next};
  try{localStorage.setItem(editKey,JSON.stringify(updated));}catch{notice.textContent='Browser storage is unavailable.';return;}
  edits=updated;r[1]=next.title;r[2]=next.type;r[3]=next.status;r[5]=next.description;
  render();showRecord(id);dialog.querySelector('[role=status]').textContent='Saved locally.';
 };
 dialog.scrollTop=0;
 if(!dialog.open)dialog.showModal();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)showRecord(b.dataset.id);});
document.querySelector('.close').onclick=()=>dialog.close();
byId('mode').onchange=render;search.oninput=render;
byId('guideButton').onclick=()=>{
 byId('guide').hidden=false;byId('register').hidden=true;byId('location').textContent='How the Tool Works';
 [...tabs.children].forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false');});
 byId('guide').scrollIntoView({block:'nearest'});
};
byId('create').textContent='＋ New work item';
byId('create').onclick=()=>{
 dialog.classList.remove('workitem');
 dialog.setAttribute('aria-label','New work item');
 const choices=groups.map((group,i)=>'<optgroup label="'+escapeHtml(group)+'">'+catalog.filter(d=>d.group===i).map(d=>'<option>'+escapeHtml(d.type)+'</option>').join('')+'</optgroup>').join('');
 byId('inside').innerHTML='<small>'+escapeHtml(projectName)+'</small><h2>New work item</h2><form><label>Work item type<select name="kind">'+choices+'</select></label><label>Title<input name="title" required maxlength="120"></label><label id="levelField">Requirement level<select name="level">'+options(levels,'Unclassified')+'</select></label><label><span id="bodyLabel"></span><textarea name="body" rows="3" required></textarea></label><details class="item-specific"><summary>Fields for this type</summary><div id="fieldList"></div></details><button class="primary">Create work item</button><p role="alert"></p></form>';
 const form=dialog.querySelector('form'), kind=form.elements.kind;
 kind.value=catalog.find(d=>d.group===current).type;
 const drafts=new Map();
 function updateType(){
  const d=catalog.find(d=>d.type===kind.value);
  byId('levelField').style.display=d.group===0?'grid':'none';
  byId('bodyLabel').textContent=d.group===0?'Acceptance criteria':'Description';
  const fieldList=byId('fieldList');
  for(const input of fieldList.querySelectorAll('textarea'))drafts.set(input.dataset.key,input.value);
  const names=d.fields.filter(name=>d.group!==0||name!=='Acceptance criteria');
  fieldList.innerHTML=names.map(name=>{
   const key=d.type+'/'+name;
   return '<label>'+escapeHtml(name)+'<textarea rows="2" maxlength="4000" name="attribute:'+escapeHtml(name)+'" data-key="'+escapeHtml(key)+'">'+escapeHtml(drafts.get(key)||'')+'</textarea></label>';
  }).join('');
 }
 kind.onchange=updateType;updateType();dialog.showModal();
 form.onsubmit=event=>{
  event.preventDefault();
  const d=catalog.find(d=>d.type===kind.value);
  const title=form.elements.title.value.trim(),body=form.elements.body.value.trim();
  if(!title||!body){form.querySelector('[role=alert]').textContent='Enter a title and description.';return;}
  let number=1,id;
  do{id=d.prefix+'-'+String(number++).padStart(3,'0');}while(rows.some(r=>r[0]===id));
  const status=d.group>=6?'Open':d.type==='Test run'?'Planned':'Draft';
  const attributes=Object.fromEntries([...form.querySelectorAll('#fieldList textarea')].map(input=>[input.name.slice('attribute:'.length),input.value.trim()]).filter(([,value])=>value));
  const record=[id,title,d.group===0?form.elements.level.value:d.type,status,d.group,body,attributes];
  try{localStorage.setItem(savedKey,JSON.stringify([...custom,record]));}catch{form.querySelector('[role=alert]').textContent='Could not save locally.';return;}
  custom.push(record);rows.push(record);selectGroup(d.group);showRecord(id);
  dialog.querySelector('.item-specific').open=true;
 };
};
render();