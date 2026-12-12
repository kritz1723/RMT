const projectStore='trace.projects.v1';
let projects=[];
try{projects=JSON.parse(localStorage.getItem(projectStore)||'[]');}catch{}
const project=projects.find(p=>p.id===new URLSearchParams(location.search).get('project'));
const projectSuffix=project?'.'+project.id:'';
const projectName=project?.name||'ProjectN';
function goProject(id){
 const url=new URL(location.href);
 if(id)url.searchParams.set('project',id);else url.searchParams.delete('project');
 location.href=url.href;
}
function processOptions(value){
 if(!project)return '';
 const groups=project.milestones.map(m=>'<optgroup label="'+escapeHtml(m.name)+'">'+m.steps.map(s=>'<option value="'+s.id+'" '+(value===s.id?'selected':'')+'>'+escapeHtml(m.name+' / '+s.name)+'</option>').join('')+'</optgroup>');
 return '<label>Process step<select name="step"><option value="">Unassigned</option>'+groups.join('')+'</select></label>';
}
function milestoneEditor(){
 const block=document.createElement('fieldset');
 block.className='milestone';
 block.innerHTML='<legend>Milestone '+(document.querySelectorAll('.milestone').length+1)+'</legend><label>Milestone name<input required maxlength="80" placeholder="e.g. Design review"></label><label>Process steps, one per line<textarea required rows="3" placeholder="Review design inputs&#10;Approve review minutes"></textarea></label>';
 return block;
}
function openProjects(){
 dialog.classList.remove('workitem');dialog.setAttribute('aria-label','Projects');
 byId('inside').innerHTML='<small>TRACE WORKSPACE</small><h2>Projects</h2><div id="projectList"></div><button class="primary" id="newProject">New project</button>';
 for(const item of [{id:'',name:'ProjectN'},...projects]){
  const b=document.createElement('button');b.className='link';b.textContent=item.name;b.onclick=()=>goProject(item.id);byId('projectList').append(b);
 }
 byId('newProject').onclick=()=>{
  byId('inside').innerHTML='<small>TRACE WORKSPACE</small><h2>New project</h2><form id="projectForm"><label>Project name<input name="name" required maxlength="80" value="Project N"></label><div id="milestones"></div><button type="button" class="link" id="addMilestone">＋ Add milestone</button><button class="primary">Create project</button><p role="alert"></p></form>';
  const add=()=>byId('milestones').append(milestoneEditor());byId('addMilestone').onclick=add;add();
  byId('projectForm').onsubmit=e=>{
   e.preventDefault();const form=e.currentTarget;
   const name=form.elements.name.value.trim();
   const milestones=[...form.querySelectorAll('fieldset')].map(block=>({name:block.querySelector('input').value.trim(),steps:block.querySelector('textarea').value.split(/\r?\n/).map(s=>s.trim()).filter(Boolean).map(name=>({id:crypto.randomUUID(),name}))}));
   if(!name||milestones.some(m=>!m.name||!m.steps.length)){form.querySelector('[role=alert]').textContent='Enter a name and at least one process step for each milestone.';return;}
   const item={id:crypto.randomUUID(),name,milestones};
   try{localStorage.setItem(projectStore,JSON.stringify([...JSON.parse(localStorage.getItem(projectStore)||'[]'),item]));}catch{form.querySelector('[role=alert]').textContent='Project could not be saved locally.';return;}
   goProject(item.id);
  };
 };
 dialog.showModal();
}
document.addEventListener('DOMContentLoaded',()=>{
 byId('projects').onclick=openProjects;
 if(!project)return;
 document.querySelector('h1').textContent=project.name;
 document.querySelector('.project-id').innerHTML='<b>N</b><div>'+escapeHtml(project.name)+'<span>Custom project</span></div>';
 document.querySelector('.title small').textContent='CUSTOM PROJECT';
 document.querySelector('.title p').textContent=project.milestones.length+' milestones';
 document.querySelector('.user').firstChild.textContent='Local workspace ';
 document.querySelector('footer span').textContent='Local project preview';
 const plan=byId('plan');plan.hidden=false;
 plan.innerHTML='<h2>Milestone plan</h2>'+project.milestones.map((m,i)=>'<details><summary>'+String(i+1).padStart(2,'0')+' &nbsp; '+escapeHtml(m.name)+'</summary><ol>'+m.steps.map(s=>'<li>'+escapeHtml(s.name)+'</li>').join('')+'</ol></details>').join('');
});
