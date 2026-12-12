const impactExamples=[
 ['DEF-TRACE','Reconnect indication stays stale','Defect','Investigating',6,'Reproduced in the simulated reconnect sequence. The status panel retains the previous channel indication.'],
 ['MOD-STATUS','Channel status service','Module','Approved',2,'Publishes channel connection state.'],
 ['MOD-PANEL','Bedside display panel','Module','Approved',2,'Consumes the channel status service.'],
 ['TC-PANEL','Verify reconnect display refresh','Test case','Approved',4,'Check the display against the current channel state after reconnecting.'],
 ['SUITE-REG','Device regression suite','Test suite','Draft',4,'Selected regression cases for the candidate build.']
];
const impactExampleLinks=[
 ['DEF-TRACE','SYS-014','affects'],['MOD-STATUS','SW-023','implementation'],
 ['MOD-PANEL','MOD-STATUS','uses'],['TC-PANEL','MOD-PANEL','verification']
];
function defaultReproduction(id){return !project&&id==='DEF-TRACE'?'Reproduced':'Pending';}
function traceImpact(id){
 const links=projectLinks();
 const records=new Map(rows.map(r=>[r[0],r]));
 const roots=links.filter(([a,b,t])=>a===id&&t==='affects'&&records.get(b)?.[4]===0).map(x=>x[1]);
 const reached=new Set(roots),queue=[...reached],parent=new Map();
 for(let i=0;i<queue.length;i++){
  const target=queue[i];
  for(const [from,to,type] of links){
   if(to!==target||reached.has(from)||!['uses','derived','implementation'].includes(type))continue;
   const rec=records.get(from);
   if(!rec||![0,2].includes(rec[4]))continue;
   parent.set(from,target);reached.add(from);queue.push(from);
  }
 }
 const modules=rows.filter(r=>r[2]==='Module'&&reached.has(r[0]));
 const tests=rows.filter(r=>r[2]==='Test case'&&links.some(([a,b,t])=>a===r[0]&&t==='verification'&&reached.has(b)));
 return {roots,modules,tests,parent};
}
function mountImpact(form,defect,patch){
 const id=defect[0], result=traceImpact(id), e=escapeHtml;
 const reproduction=patch.reproduction||defaultReproduction(id);
 const suites=rows.filter(r=>r[2]==='Test suite');
 const panel=document.createElement('section');
 panel.className='impact';
 const requirements=rows.filter(r=>r[4]===0&&!result.roots.includes(r[0]));
 const itemOptions=items=>items.map(r=>'<option value="'+e(r[0])+'">'+e(r[0]+' · '+r[1])+'</option>').join('');
 const recordButton=r=>'<button type="button" class="link" data-id="'+e(r[0])+'">'+e(r[0]+' · '+r[1])+'</button>';
 panel.innerHTML='<h3>Defect impact</h3><label>Reproduction status<select name="reproduction">'+options(['Pending','Reproduced','Could not reproduce'],reproduction)+'</select></label><label>Link an affected requirement<select name="impacted"><option value="">Select a requirement</option>'+itemOptions(requirements)+'</select></label><p>Save changes to refresh the impact analysis.</p>';
 form.querySelector('.story').prepend(panel);
 if(!result.roots.length||reproduction!=='Reproduced')return;
 const section=document.createElement('div');
 section.innerHTML='<p>Traced from '+result.roots.map(e).join(', ')+'</p><h4>Affected modules ('+result.modules.length+')</h4>'+result.modules.map(r=>'<div class="affected">'+recordButton(r)+'<small>Via '+e(result.parent.get(r[0])||'')+'</small></div>').join('')+(result.modules.length?'':'<p>No module links found.</p>')+'<h4>Regression test cases ('+result.tests.length+')</h4>'+result.tests.map(r=>'<label class="casePick"><input type="checkbox" value="'+e(r[0])+'" checked>'+e(r[0]+' · '+r[1])+'</label>').join('')+(result.tests.length?'':'<p>No linked test cases found. Review coverage before planning a retest.</p>');
 panel.append(section);
 if(!result.tests.length)return;
 if(!suites.length){section.insertAdjacentHTML('beforeend','<p>Create a Test suite under New work item, then return here.</p>');return;}
 section.insertAdjacentHTML('beforeend','<label>Test suite<select name="suite">'+itemOptions(suites)+'</select></label><button type="button" class="primary addCases">Add selected tests to suite</button><p role="status"></p>');
 section.querySelector('.addCases').onclick=()=>{
  const suite=suites.find(r=>r[0]===form.elements.suite.value);
  const links=projectLinks();
  const selected=[...section.querySelectorAll('input:checked')].map(input=>input.value);
  const fresh=selected.filter(test=>!links.some(([a,b,t])=>a===suite[0]&&b===test&&t==='contains'));
  const notice=section.querySelector('[role=status]');
  if(!fresh.length){notice.textContent=selected.length?'Selected tests are already in the suite.':'Select a test case.';return;}
  const previous=edits[suite[0]]||{};
  const update={...previous,links:[...(previous.links||[]),...fresh.map(test=>[suite[0],test,'contains'])],history:[...(previous.history||[]),new Date().toLocaleString()+' · Added '+fresh.join(', ')+' from '+id]};
  const next={...edits,[suite[0]]:update};
  try{localStorage.setItem(editKey,JSON.stringify(next));}catch{notice.textContent='Could not save suite membership.';return;}
  edits=next;notice.textContent='Added '+fresh.length+' to '+suite[0]+'.';
 };
}
