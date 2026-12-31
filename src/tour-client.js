import {projects,asset} from './data.js';
import {studies} from './tour-catalog.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const en=document.documentElement.lang==='en',t=(a,b)=>en?b:a;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const detailNames={
 living:[['Sofá e tecidos','Sofa and textiles'],['Mesa de centro','Coffee table']],
 dining:[['Mesa de jantar','Dining table'],['Assentos','Seating']],
 kitchen:[['Bancada','Countertop'],['Marcenaria','Joinery']],
 bed:[['Cabeceira','Headboard'],['Rouparia','Bedding']],
 bath:[['Bancada','Vanity'],['Box de vidro','Glass shower']],
 office:[['Estação de trabalho','Workstation'],['Assento','Seat']],
 display:[['Expositor','Display'],['Painel','Panel']],
 fitting:[['Painel','Panel'],['Acabamento','Finish']],
 counter:[['Balcão','Counter'],['Atendimento','Service area']],
 garden:[['Vegetação','Planting'],['Piso externo','Outdoor floor']],
 outdoor:[['Mesa externa','Outdoor table'],['Paisagismo','Landscaping']],
 hall:[['Circulação','Circulation'],['Acabamento','Finish']]
};
$$('[data-tour-filter]').forEach(b=>b.onclick=()=>{
 $$('[data-tour-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 $$('[data-tour-group]').forEach(x=>x.hidden=!!b.dataset.tourFilter&&x.dataset.tourGroup!==b.dataset.tourFilter);
});
let section=$('[data-project-tour]');
if(section){
 let id=section.dataset.projectTour,study=studies[id],p=projects.find(x=>x.id===id),room=0,scene=null,mod=null,timer=null,detail=-1;
 let prefs={finish:study.style==='loft'||study.style==='retail'?'2':study.style==='office'?'1':'0'};try{prefs={...prefs,...JSON.parse(localStorage.getItem('taipora:tour:'+id)||'{}')}}catch{}
 function persist(){try{localStorage.setItem('taipora:tour:'+id,JSON.stringify({room,light:$('#projectLight').value,finish:$('#projectFinish').value}))}catch{}}
 let query=new URLSearchParams(location.search);if(query.has('room'))prefs.room=Number(query.get('room'));if(query.has('finish'))prefs.finish=query.get('finish');if(query.has('light'))prefs.light=query.get('light');
 if(Number.isInteger(prefs.room)&&study.rooms[prefs.room])room=prefs.room;
 if(/^[0-4]$/.test(prefs.light))$('#projectLight').value=prefs.light;
 if(/^[0-2]$/.test(prefs.finish))$('#projectFinish').value=prefs.finish;
 function info(){
  let r=study.rooms[room],names=detailNames[r.type]||detailNames.hall;
  $('#projectInfo').innerHTML='<span class="eyebrow accent">'+t('Ambiente selecionado','Selected space')+'</span><h2>'+esc(en?r.en:r.name)+'</h2><p>'+esc(p.name)+' · <span data-area="'+r.w*r.d+'">'+r.w*r.d+' m²</span></p><div class="hotspot-list">'+names.map((n,i)=>'<button class="detail-chip" data-project-detail="'+i+'" aria-pressed="'+(detail===i)+'">'+esc(n[en?1:0])+' ↗</button>').join('')+'</div>'+(detail>=0?'<p class="detail-description">'+esc(names[detail][en?1:0])+' · '+esc((en?['Travertine','Oak','Concrete']:['Travertino','Carvalho','Concreto'])[$('#projectFinish').value])+'</p>':'')+
  '<div class="detail-actions"><button class="btn" data-save="study:'+id+'~'+room+'~'+$('#projectFinish').value+'~'+$('#projectLight').value+'">♡ '+t('Salvar configuração','Save settings')+'</button><a class="text-link" href="/briefing?project='+id+'&amp;study='+id+'~'+room+'~'+$('#projectFinish').value+'~'+$('#projectLight').value+(en?'&lang=en':'')+'">'+t('Usar no briefing','Use in brief')+' ↗</a></div>';
  // Reuse the site's favorite control state after rebuilding this panel.
  let save=$('#projectInfo [data-save]');try{let keys=JSON.parse(localStorage.getItem('taipora:favorites')||'[]');let on=keys.includes(save.dataset.save);save.setAttribute('aria-pressed',String(on));if(on)save.textContent='♥ '+t('Salvar configuração','Save settings')}catch{}
 }
 function select(i,move=true){
  if(!study.rooms[i])return;room=i;detail=-1;
  $$('[data-project-room]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.projectRoom)===room)));
  $$('[data-plan-index]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.planIndex)===room)));
  info();persist();if(scene&&move)scene.position(room,$('#projectView').value);
 }
 function stop(){clearInterval(timer);timer=null;$('#projectPlay').textContent=t('Visita guiada','Guided tour');$('#projectPlay').setAttribute('aria-pressed','false')}
 function fallback(){scene?.dispose();scene=null;$('#projectStart').hidden=false;$('#projectCanvas').innerHTML='<img src="'+asset(p.image)+'" alt="'+esc(p.name)+'">'}
 async function start(){
  if(scene)return true;
  try{
   mod??=await import('/project-scene.js');scene=mod.createProjectScene($('#projectCanvas'),study,i=>{$('#projectView').value='room';select(i)}, (i,k)=>{select(i,false);detail=k;info()});
   $('#projectCanvas').addEventListener('project-scene-lost',()=>{stop();fallback()},{once:true});
   $('#projectStart').hidden=true;scene.lighting($('#projectLight').value);scene.finish($('#projectFinish').value);scene.position(room,$('#projectView').value);return true;
  }catch{fallback();$('#projectStart').hidden=true;$('#projectInfo').insertAdjacentHTML('beforeend','<p role="status">'+t('3D indisponível neste dispositivo. A planta e a galeria permanecem disponíveis.','3D unavailable on this device. The plan and gallery remain available.')+'</p>');return false}
 }
 $('#projectStart').onclick=start;
 $$('[data-project-room],[data-plan-index]').forEach(b=>b.onclick=async()=>{stop();$('#projectView').value='room';select(Number(b.dataset.projectRoom??b.dataset.planIndex));if(!scene)await start()});
 $('#projectInfo').addEventListener('click',e=>{let b=e.target.closest('[data-project-detail]');if(b){detail=Number(b.dataset.projectDetail);info()}});
 $('#projectView').onchange=async()=>{stop();if(await start())scene.position(room,$('#projectView').value)};
 $('#projectLight').onchange=async()=>{persist();info();if(await start())scene.lighting($('#projectLight').value)};
 $('#projectFinish').onchange=async()=>{persist();info();if(await start())scene.finish($('#projectFinish').value)};
 $('#projectPlay').onclick=async()=>{if(timer){stop();return}if(!await start())return;$('#projectView').value='room';select(0);$('#projectPlay').textContent=t('Pausar visita','Pause tour');$('#projectPlay').setAttribute('aria-pressed','true');timer=setInterval(()=>{if(room>=study.rooms.length-1){stop();return}select(room+1)},4500)};
 $('#projectCompare').onclick=async()=>{
  stop();if(!await start())return;
  let [a,b]=scene.compare(),box=$('#projectComparison');box.hidden=false;
  box.innerHTML='<div class="section-head"><h2>'+t('Comparação de acabamentos','Finish comparison')+'</h2></div><div class="guided-controls"><button class="btn" id="projectCompareMode">'+t('Lado a lado','Side by side')+'</button><button class="btn" id="projectCompareFull">'+t('Tela cheia','Full screen')+'</button></div><div class="compare-frame"><img src="'+a+'" alt="'+t('Travertino','Travertine')+'"><img class="compare-top" src="'+b+'" alt="'+t('Carvalho','Oak')+'"></div><label class="field">'+t('Revelar acabamento','Reveal finish')+'<input id="projectCompareRange" type="range" min="0" max="100" value="50"></label>';
  $('#projectCompareRange').oninput=e=>box.querySelector('.compare-top').style.clipPath='inset(0 0 0 '+e.target.value+'%)';
  $('#projectCompareMode').onclick=()=>{let side=box.querySelector('.compare-frame').classList.toggle('side-by-side');$('#projectCompareRange').parentElement.hidden=side};
  $('#projectCompareFull').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else box.requestFullscreen?.().catch(()=>{})};
  box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 };
 let roof=false;$('#projectRoof').onclick=async()=>{if(!await start())return;roof=!roof;if(roof){$('#projectView').value='overview';scene.position(room,'overview')}scene.roofToggle(roof);$('#projectRoof').textContent=roof?t('Ocultar cobertura','Hide roof'):t('Mostrar cobertura','Show roof')};
 $('#projectFull').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else $('.project-tour-stage').requestFullscreen?.().catch(()=>{})};
 select(room,false);window.addEventListener('pagehide',()=>{stop();scene?.dispose();scene=null});
 window.addEventListener('pageshow',e=>{if(e.persisted)fallback()});
}
