import './home-controls.js';
import {storage,initializeStore,clearLocalStore} from './local-store.js';
await initializeStore();
import {exportDocument,reference} from './documents.js';
import {details} from './content.js';
import './extra-client.js';
import {projects,rooms,materials,articles,pick,asset} from './data.js';
import {projectNotes} from './project-notes.js';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'pt', en=lang==='en', t=(a,b)=>en?b:a;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let favorites=storage.get('favorites',[]),collections=storage.get('collections',[]),draft=storage.get('draft',{}),toastTimer;
// Preserve saved photo references when the project galleries are reordered.
if(!storage.get('photoOrderV2',false)){
 const remap=k=>typeof k==='string'?k.replace(/^(photo:[^~]+~)([0-5])$/,(_,p,n)=>p+[4,5,0,1,2,3][Number(n)]):k;
 favorites=favorites.map(remap);collections=collections.map(c=>({...c,items:(c.items||[]).map(remap),notes:Object.fromEntries(Object.entries(c.notes||{}).map(([k,v])=>[remap(k),v]))}));
 if(Array.isArray(draft.references))draft.references=draft.references.map(remap);
 storage.set('favorites',favorites);storage.set('collections',collections);storage.set('draft',draft);storage.set('photoOrderV2',true);
}

function toast(s){let e=$('#toast');e.textContent=s;e.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('show'),2800)}
function trackLocal(name){let log=storage.get('activity',[]);log.push({event:name,time:Date.now()});storage.set('activity',log.slice(-200))}
function event(name,subject=''){trackLocal(name);navigator.sendBeacon?.(location.hostname.endsWith('.netlify.app')?'https://taipora-events.treinador-jhonysmariani-941.workers.dev/api/events':'/api/events',new Blob([JSON.stringify({event:name,subject})],{type:'application/json'}))}
function saved(type,id){return favorites.includes(type+':'+id)}
function refreshSaves(){ $$('[data-save]').forEach(b=>{let on=favorites.includes(b.dataset.save);b.setAttribute('aria-pressed',String(on));b.textContent=b.classList.contains('btn')?(on?'♥ ':'♡ ')+b.textContent.replace(/^[♡♥]\s*/,''):(on?'♥':'♡');b.title=on?t('Remover referência','Remove reference'):t('Salvar referência','Save reference')});}
function toggle(key){trackLocal('favorite_changed');favorites=favorites.includes(key)?favorites.filter(x=>x!==key):[...favorites,key];storage.set('favorites',favorites);refreshSaves();toast(favorites.includes(key)?t('Referência salva','Reference saved'):t('Referência removida','Reference removed'));renderSaved();}
let currentCollection=-1;
function validKey(k){return typeof k==='string'&&!!reference(k,lang)}
function renderSaved(){
 let grid=$('#savedGrid');if(!grid)return;
 let active=collections[currentCollection],items=(active?active.items:favorites).filter(validKey);
 grid.innerHTML=items.map((key,i)=>{let [type,id]=key.split(':'),x=reference(key,lang),href=type==='project'?'/projetos/'+id:type==='room'?'/experiencia?room='+id:type==='photo'?'/projetos/'+id.split('~')[0]:type==='detail'?'/experiencia?room='+details.find(d=>d.id===id)?.room:type==='surface'?'/experiencia?surface='+id:type==='scene'?'/experiencia?room='+id.split('~')[0]:type==='study'?'/visita/'+id.split('~')[0]+'?room='+id.split('~')[1]+'&finish='+id.split('~')[2]+'&light='+id.split('~')[3]:'/materiais/'+id;if(en)href+=(href.includes('?')?'&':'?')+'lang=en';
 return '<article class="project-card"><div class="card-image"><a class="image-link" href="'+href+'"><img loading="lazy" src="'+asset(x.image)+'" alt="'+esc(x.name)+'"></a>'+(!active?'<button class="save" data-save="'+key+'">♥</button>':'')+'</div><div class="card-caption"><div><h3><a href="'+href+'">'+esc(x.name)+'</a></h3>'+(active?'<p>'+esc(active.notes?.[key]||'')+'</p><div class="guided-controls"><button data-note="'+i+'">'+t('Nota','Note')+'</button><button data-up="'+i+'" '+(i===0?'disabled':'')+'>↑</button><button data-down="'+i+'" '+(i===items.length-1?'disabled':'')+'>↓</button></div>':'')+'</div></div></article>';}).join('')||'<p class="empty">'+t('Nenhuma referência salva. Explore projetos, ambientes e materiais.','No saved references. Explore projects, spaces and materials.')+'</p>';
 let c=$('#collections');c.innerHTML=collections.map((v,i)=>'<div class="collection"><strong>'+esc(v.name)+'</strong><span>'+v.items.length+' '+t('itens','items')+'</span><button data-collection="'+i+'">'+t('Abrir','Open')+'</button><button data-rename="'+i+'">'+t('Renomear','Rename')+'</button><button data-delete-collection="'+i+'">'+t('Excluir','Delete')+'</button></div>').join('')+
 (active?'<div class="guided-controls"><button class="btn" data-back-collections>'+t('Favoritos','Favorites')+'</button><button class="btn" data-share-collection>'+t('Compartilhar coleção','Share collection')+'</button><button class="btn" data-pdf-collection>'+t('Exportar PDF','Export PDF')+'</button><a class="btn" href="/briefing'+(en?'?lang=en':'')+'" data-use-collection>'+t('Usar no briefing','Use in brief')+'</a></div>':'');
 refreshSaves();
}
if($('#savedGrid')){
 try{let hash=new URLSearchParams(location.hash.slice(1)).get('collection');if(hash){let v=JSON.parse(decodeURIComponent(escape(atob(hash))));if(typeof v.name==='string'&&Array.isArray(v.items)){collections.push({name:v.name.slice(0,80),items:v.items.filter(validKey).slice(0,100)});currentCollection=collections.length-1;storage.set('collections',collections);history.replaceState(null,'',location.pathname+location.search)}}}catch{}
}
refreshSaves();renderSaved();
document.addEventListener('click',async e=>{
 let b=e.target.closest('button,a');if(!b)return;
 if(b.dataset.save){e.preventDefault();toggle(b.dataset.save)}
 if(b.id==='clearLocalData'){if(confirm(t('Apagar favoritos, coleções e rascunhos deste navegador?','Delete favorites, collections and drafts from this browser?'))){await clearLocalStore();location.reload()}}
 if(b.id==='language'){let u=new URL(location.href);if(en)u.searchParams.delete('lang');else u.searchParams.set('lang','en');location.href=u.href;}
 if(b.id==='menuOpen'){$('#menuDialog').showModal();b.setAttribute('aria-expanded','true')}
 if(b.hasAttribute('data-close'))b.closest('dialog')?.close();
 if(b.dataset.full){let d=$('#imageDialog');d.querySelector('img').src=b.dataset.full;d.querySelector('img').alt=t('Vista ampliada','Expanded view');d.showModal()}
 if(b.hasAttribute('data-share')){try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);toast(t('Link copiado','Link copied'))}}catch{toast(t('Não foi possível compartilhar','Unable to share'))}}
 if(b.id==='newCollection'){let name=prompt(t('Nome da coleção','Collection name'));if(name?.trim()&&favorites.length){trackLocal('collection_created');collections.push({name:name.trim().slice(0,80),items:[...favorites]});storage.set('collections',collections);renderSaved()}else if(!favorites.length)toast(t('Salve referências primeiro','Save references first'))}
 if(b.dataset.collection!==undefined){currentCollection=Number(b.dataset.collection);renderSaved()}
 if(b.hasAttribute('data-back-collections')){currentCollection=-1;renderSaved()}
 if(b.dataset.rename!==undefined){let v=collections[Number(b.dataset.rename)],n=prompt(t('Nome da coleção','Collection name'),v.name);if(n?.trim()){v.name=n.trim().slice(0,80);storage.set('collections',collections);renderSaved()}}
 if(b.dataset.deleteCollection!==undefined){collections.splice(Number(b.dataset.deleteCollection),1);currentCollection=-1;storage.set('collections',collections);renderSaved()}
 let col=collections[currentCollection];
 if(col&&b.dataset.note!==undefined){let key=col.items[Number(b.dataset.note)];col.notes??={};let n=prompt(t('Observação','Note'),col.notes[key]||'');if(n!==null){col.notes[key]=n.slice(0,1000);storage.set('collections',collections);renderSaved()}}
 if(col&&(b.dataset.up!==undefined||b.dataset.down!==undefined)){let up=b.dataset.up!==undefined,i=Number(up?b.dataset.up:b.dataset.down),j=i+(up?-1:1);if(j>=0&&j<col.items.length){[col.items[i],col.items[j]]=[col.items[j],col.items[i]];storage.set('collections',collections);renderSaved()}}
 if(col&&b.hasAttribute('data-use-collection')){let d=storage.get('draft',{});d.references=[...new Set([...(d.references||[]),...col.items])];storage.set('draft',d)}
 if(col&&b.hasAttribute('data-share-collection')){let u=new URL(location.href);u.hash='collection='+btoa(unescape(encodeURIComponent(JSON.stringify({name:col.name,items:col.items}))));try{await navigator.clipboard.writeText(u.href);toast(t('Link da coleção copiado','Collection link copied'))}catch{prompt(t('Link da coleção','Collection link'),u.href)}}
 if(col&&b.hasAttribute('data-pdf-collection')){try{await exportDocument({lang,title:'Taipora-Colecao',sections:[[col.name,Object.values(col.notes||{}).join(' · ')]],references:col.items})}catch{toast(t('Falha ao gerar PDF','Unable to generate PDF'))}}

});
$('#menuDialog')?.addEventListener('close',()=>$('#menuOpen').setAttribute('aria-expanded','false'));
$$('[data-preview]').forEach(a=>{for(let ev of ['mouseenter','focus'])a.addEventListener(ev,()=>{$('#menuPreview').src=asset(a.dataset.preview)})});
if($('#projectGrid')){
 const ids=['category','style','city','year','area','material','projectRoom'],grid=$('#projectGrid'),params=new URLSearchParams(location.search);
 ids.forEach(id=>{if(params.has(id))$('#'+id).value=params.get(id)});
 function filter(){
  let v=Object.fromEntries(ids.map(id=>[id,$('#'+id).value.toLowerCase()])),count=0;
  [...grid.children].forEach((el,i)=>{let p=projects[i],show=(!v.category||(en?p.en:p.category).toLowerCase()===v.category)&&(!v.style||(en?p.styleEn:p.style).toLowerCase()===v.style)&&(!v.city||p.city.toLowerCase()===v.city)&&(!v.year||String(p.year)===v.year)&&(!v.area||p.area>=Number(v.area))&&(!v.material||p.materials.toLowerCase().includes(v.material))&&(!v.projectRoom||projectNotes[p.id].rooms.includes(v.projectRoom));el.hidden=!show;if(show)count++});
  $('#resultCount').textContent=count+' '+t('projetos','projects');$('#emptyFilters').hidden=!!count;
  let u=new URL(location.href);ids.forEach(id=>{$('#'+id).value?u.searchParams.set(id,$('#'+id).value):u.searchParams.delete(id)});history.replaceState(null,'',u);try{sessionStorage.setItem('taipora:portfolio',u.pathname+u.search)}catch{}
 }
 ids.forEach(id=>$('#'+id).addEventListener('input',filter));$('#clearFilters').onclick=()=>{ids.forEach(id=>$('#'+id).value='');filter()};
 function view(mode){grid.className='project-grid '+mode;$$('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view===mode)));let u=new URL(location.href);u.searchParams.set('view',mode);history.replaceState(null,'',u);try{sessionStorage.setItem('taipora:portfolio',u.pathname+u.search)}catch{}}
 $$('[data-view]').forEach(b=>b.onclick=()=>view(b.dataset.view));
 if(['editorial','grid','list'].includes(params.get('view')))view(params.get('view'));filter();
}
if(location.pathname.startsWith('/projetos/')){try{let saved=sessionStorage.getItem('taipora:portfolio');if(saved?.startsWith('/projetos?'))$('.breadcrumb a')?.setAttribute('href',saved)}catch{}}
if($('#roomFilter')){
 const filterSpaces=()=>{let n=0;$$('#roomGrid [data-space-type]').forEach(el=>{let show=(!$('#roomFilter').value||el.dataset.spaceType===$('#roomFilter').value)&&(!$('#spaceStyle').value||el.dataset.spaceStyle===$('#spaceStyle').value)&&(!$('#spaceProject').value||el.dataset.spaceProject===$('#spaceProject').value);el.hidden=!show;if(show)n++});$('#spaceEmpty').hidden=!!n};
 ['#roomFilter','#spaceStyle','#spaceProject'].forEach(id=>$(id).addEventListener('change',filterSpaces));
}
let scene=null,activeRoom='fachada',tourTimer=null,sceneModule=null;
function roomInfo(r){return '<span class="eyebrow accent">'+t('Ambiente selecionado','Selected space')+'</span><h2>'+esc(pick(r,lang))+'</h2><p>'+r.area+' m² · Casa Itú</p>'}
function detailHTML(id){return details.filter(d=>d.room===id).map(d=>'<button class="detail-chip" data-detail="'+d.id+'">'+esc(en?d.en:d.name)+' ↗</button>').join('')}
function selectRoom(id,move=true){let r=rooms.find(x=>x.id===id);if(!r)return;activeRoom=id;let u=new URL(location.href);u.searchParams.set('room',id);history.replaceState(null,'',u);
 $$('[data-room]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.room===id)));
 if($('#tourInfo')){$('#tourInfo').innerHTML=roomInfo(r)+'<div class="hotspot-list">'+detailHTML(id)+'</div><div class="detail-actions"><button data-save="room:'+id+'" class="btn">♡ '+t('Salvar ambiente','Save space')+'</button><a class="text-link" href="/briefing?room='+id+(en?'&lang=en':'')+'">'+t('Usar no briefing','Use in brief')+' ↗</a><button class="btn" data-save="scene:'+id+'~'+($('#finishMode')?.value||'0')+'~'+($('#lightMode')?.value||'0')+'">'+t('Salvar configuração 3D','Save 3D settings')+'</button></div>';refreshSaves();}
 if(scene&&move)scene.position(id,$('#tourMode')?.value==='top'?'top':$('#tourMode')?.value==='detail'?'detail':'free');
}
function showDetail(id){let d=details.find(x=>x.id===id);if(!d)return;$('#tourInfo').innerHTML=roomInfo(rooms.find(x=>x.id===d.room))+'<div class="detail-description"><h3>'+esc(en?d.en:d.name)+'</h3><p>'+esc(en?d.materialEn:d.material)+' · '+d.measure+'</p><button class="btn" data-save="detail:'+d.id+'">'+t('Salvar detalhe','Save detail')+'</button></div><div class="hotspot-list">'+detailHTML(d.room)+'</div>';}
async function startScene(){if(scene)return true;try{sceneModule??=await import('/scene.js');scene=sceneModule.createScene($('#canvasHost'),id=>selectRoom(id));$('#startTour').hidden=true;$('#canvasHost').addEventListener('scene-lost',()=>{scene?.dispose();scene=null;$('#startTour').hidden=false;$('#canvasHost').innerHTML='<img src="'+asset(rooms.find(x=>x.id===activeRoom).image)+'" alt="">';toast(t('3D interrompido. Você pode reativar ou usar a galeria.','3D interrupted. Re-enable it or use the gallery.'))},{once:true});scene.lighting($('#lightMode').value);scene.finish($('#finishMode').value);$$('[data-surface]').forEach(b=>scene.surfaceFinish(b.dataset.surface,b.value));selectRoom(activeRoom);return true}catch(e){$('#canvasHost').innerHTML='<img src="'+asset(rooms.find(x=>x.id===activeRoom)?.image||'hero')+'" alt="">';toast(t('3D indisponível neste dispositivo. Use a galeria alternativa.','3D unavailable on this device. Use the alternative gallery.'));return false}}
if($('#canvasHost')){
 let params=new URLSearchParams(location.search);selectRoom(params.get('room')||'fachada',false);
 $('#startTour').onclick=startScene;
 $('#canvasHost').addEventListener('scene-detail',e=>{let i=rooms.findIndex(r=>r.id===e.detail.room);showDetail('d'+(i*2+e.detail.index))});
 document.addEventListener('click',e=>{let b=e.target.closest('[data-detail]');if(b)showDetail(b.dataset.detail)});
 $$('[data-room]').forEach(b=>b.onclick=async()=>{selectRoom(b.dataset.room);if(!scene)await startScene();});
 $('#nextTour').onclick=async()=>{let i=rooms.findIndex(r=>r.id===activeRoom);selectRoom(rooms[(i+1)%rooms.length].id);if(!scene)await startScene()};
 let controls=document.createElement('div');controls.className='guided-controls';
 controls.innerHTML='<button id="prevTour" class="btn">← '+t('Anterior','Previous')+'</button><button id="playTour" class="btn">'+t('Reproduzir visita','Play tour')+'</button><button id="fullTour" class="btn">'+t('Tela cheia','Full screen')+'</button>';
 $('.tour-settings').after(controls);
 function stop(){clearInterval(tourTimer);tourTimer=null;$('#playTour').textContent=t('Reproduzir visita','Play tour')}
 $('#prevTour').onclick=async()=>{stop();let i=rooms.findIndex(r=>r.id===activeRoom);selectRoom(rooms[(i-1+rooms.length)%rooms.length].id);if(!scene)await startScene()};
 $('#playTour').onclick=async()=>{if(tourTimer){stop();return}if(!await startScene())return;$('#tourMode').value='guided';$('#playTour').textContent=t('Pausar visita','Pause tour');tourTimer=setInterval(()=>{let i=rooms.findIndex(r=>r.id===activeRoom);if(i===rooms.length-1){stop();return}selectRoom(rooms[i+1].id)},4500)};
 $('#fullTour').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else $('.tour-stage').requestFullscreen?.().catch(()=>{})};
 $('#tourMode').onchange=async e=>{stop();if(!await startScene())return;scene.position(activeRoom,e.target.value==='guided'?'free':e.target.value);if(e.target.value==='guided')$('#playTour').click()};
 $('#lightMode').onchange=async e=>{if(await startScene()){scene.lighting(e.target.value);selectRoom(activeRoom,false);storage.set('scenePrefs',{...storage.get('scenePrefs',{}),light:e.target.value})}};
 $('#finishMode').onchange=async e=>{if(await startScene()){scene.finish(e.target.value);selectRoom(activeRoom,false);storage.set('finish',e.target.value);storage.set('scenePrefs',{...storage.get('scenePrefs',{}),finish:e.target.value})}};
 let surfaces=storage.get('surfaces',{});let requestedSurface=new URLSearchParams(location.search).get('surface');if(requestedSurface){let [kind,n]=requestedSurface.split('~');if(['floor','joinery','counter','wall'].includes(kind)&&/^[0-5]$/.test(n))surfaces[kind]=n;}
 $$('[data-surface]').forEach(b=>{
  let kind=b.dataset.surface;b.value=surfaces[kind]||'0';
  b.onchange=async()=>{surfaces[kind]=b.value;storage.set('surfaces',surfaces);updateSurfaceSaves();if(await startScene())scene.surfaceFinish(kind,b.value)};
 });
 function updateSurfaceSaves(){$$('[data-save-surface]').forEach(b=>{let kind=b.dataset.saveSurface;b.dataset.save='surface:'+kind+'~'+(surfaces[kind]||'0')});refreshSaves()}
 updateSurfaceSaves();
 $('#resetSurfaces').onclick=()=>{surfaces={};storage.set('surfaces',surfaces);$$('[data-surface]').forEach(b=>{b.value='0';scene?.surfaceFinish(b.dataset.surface,0)});updateSurfaceSaves()};
 $('#finishMode').value=storage.get('finish','0');$('#lightMode').value=storage.get('scenePrefs',{}).light||'0';
 $('#tourFallback').innerHTML='<div class="section-head"><h2>'+t('Galeria de ambientes','Space gallery')+'</h2></div><div class="project-grid grid">'+rooms.map(r=>'<article class="project-card"><button data-fallback="'+r.id+'" class="image-link"><img loading="lazy" src="'+asset(r.image)+'" alt="'+esc(pick(r,lang))+'"></button><div class="card-caption"><h3>'+pick(r,lang)+'</h3></div></article>').join('')+'</div>';
 $$('[data-fallback]').forEach(b=>b.onclick=()=>{selectRoom(b.dataset.fallback);$('#canvasHost').scrollIntoView({block:'center'});if(!scene)startScene()});
 if(params.has('room')||params.has('surface'))startScene();
 let lighting=document.createElement('div');lighting.className='static-light';lighting.innerHTML='<h2>'+t('Cenários de luz','Lighting scenarios')+'</h2><label class="field">'+t('Iluminação da fachada','Facade lighting')+'<select id="staticLight">'+[t('Manhã','Morning'),t('Tarde','Afternoon'),t('Pôr do sol','Sunset'),t('Noite','Night'),t('Luz reduzida','Low light')].map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label><img id="lightImage" src="/media/light-0.webp" loading="lazy" alt="'+t('Fachada sob diferentes iluminações','Facade in different lighting')+'">';
 $('#tourFallback').before(lighting);$('#staticLight').onchange=e=>$('#lightImage').src='/media/light-'+e.target.value+'.webp';
 addComparison();
 window.addEventListener('pagehide',()=>{stop();scene?.dispose();scene=null});window.addEventListener('pageshow',e=>{if(e.persisted){$('#startTour').hidden=false;$('#canvasHost').innerHTML='<img src="'+asset(rooms.find(x=>x.id===activeRoom).image)+'" alt="">'}});
}
function addComparison(){let el=document.createElement('div');el.className='comparison-section';el.innerHTML='<div class="section-head"><div><span class="eyebrow accent">'+t('Estudo visual','Visual study')+'</span><h2>'+t('Antes e depois do acabamento','Finish comparison')+'</h2></div></div><label class="field">' +t('Ponto de vista','Viewpoint')+'<select id="comparePreset">'+[t('Cozinha','Kitchen'),t('Estar','Living room'),t('Suíte','Suite'),t('Banheiro','Bathroom'),t('Varanda','Veranda'),t('Piscina','Pool')].map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label><button id="makeCompare" class="btn dark">'+t('Gerar comparação 3D','Generate 3D comparison')+'</button><div id="compareView"></div>';$('#tourFallback').before(el);
 $('#makeCompare').onclick=async()=>{if(!await startScene())return;let shots=scene.compare(Number($('#comparePreset').value));$('#compareView').innerHTML='<div class="guided-controls"><button id="compareLayout" class="btn">'+t('Lado a lado','Side by side')+'</button><button id="compareFull" class="btn">'+t('Tela cheia','Full screen')+'</button></div><div class="compare-frame"><img src="'+shots[0]+'" alt="'+t('Travertino','Travertine')+'"><img class="compare-top" src="'+shots[1]+'" alt="'+t('Carvalho','Oak')+'"></div><label class="field">'+t('Revelar acabamento','Reveal finish')+'<input id="compareRange" type="range" min="0" max="100" value="50"></label>';
 $('#compareRange').oninput=e=>$('.compare-top').style.clipPath='inset(0 0 0 '+e.target.value+'%)';
 $('#compareLayout').onclick=()=>{let side=$('.compare-frame').classList.toggle('side-by-side');$('#compareRange').parentElement.hidden=side};
 $('#compareFull').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else $('#compareView').requestFullscreen?.().catch(()=>{})};
 };
}
if($('#floorPlan')){
 let selected='fachada',zoom=1;
 function update(id){selected=id;let r=rooms.find(x=>x.id===id);$$('[data-plan-room]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.planRoom===id)));$('#planInfo').innerHTML=roomInfo(r)+'<a class="btn dark" href="/experiencia?room='+id+(en?'&lang=en':'')+'">'+t('Abrir câmera','Open camera')+' ↗</a>'}
 $$('[data-plan-room]').forEach(b=>b.onclick=()=>update(b.dataset.planRoom));update(selected);
 const set=()=>$('#floorPlan').style.width=(zoom*100)+'%';$('#zoomIn').onclick=()=>{zoom=Math.min(2,zoom+.25);set()};$('#zoomOut').onclick=()=>{zoom=Math.max(1,zoom-.25);set()};$('#resetPlan').onclick=()=>{zoom=1;set();update('fachada')};
}
if($('#briefApp')){
 const q=new URLSearchParams(location.search);
 if(q.get('project')){draft.project=q.get('project');draft.references=[...new Set([...(draft.references||[]),'project:'+q.get('project')])]}
 if(q.get('study'))draft.references=[...new Set([...(draft.references||[]),'study:'+q.get('study')])];
 if(q.get('material'))draft.references=[...new Set([...(draft.references||[]),'material:'+q.get('material')])];
 if(q.get('room'))draft.references=[...new Set([...(draft.references||[]),'room:'+q.get('room')])];
 draft.references??=[...favorites];
 let step=Math.max(0,Math.min(10,Number(storage.get('briefStep',0))||0)),complete=false,receipt='';
 const labels=[t('Tipo de projeto','Project type'),t('Localização','Location'),t('Características','Space details'),t('Ambientes','Spaces'),t('Preferências visuais','Visual preferences'),t('Materiais','Materials'),t('Necessidades','Needs'),t('Investimento e prazo','Budget and timeline'),t('Referências','References'),t('Contato','Contact'),t('Revisão','Review')];
 const choices={
  type:[t('Construção residencial','Residential build'),t('Reforma','Renovation'),t('Interiores','Interiors'),t('Comercial','Commercial'),t('Corporativo','Corporate'),t('Consultoria','Consulting')],
  spaces:rooms.slice(1).map(r=>pick(r,lang)),
  style:[t('Contemporâneo','Contemporary'),t('Minimalista','Minimalist'),t('Industrial','Industrial'),t('Natural','Natural'),t('Clássico','Classic'),t('Escandinavo','Scandinavian'),t('Moderno','Modern'),t('Tropical','Tropical')],
  materials:materials.map(r=>pick(r,lang)),
  needs:[t('Praticidade','Practicality'),t('Conforto','Comfort'),t('Integração','Open spaces'),t('Acessibilidade','Accessibility'),t('Luz natural','Daylight'),t('Privacidade','Privacy'),t('Convivência','Gathering'),t('Animais','Pets'),t('Trabalho remoto','Remote work'),t('Armazenamento','Storage')]
 };
 const fields={
  1:[['country',t('País','Country'),true],['state',t('Estado ou região','State or region'),true],['city',t('Cidade','City'),true],['district',t('Bairro','District')],['service',t('Atendimento','Service'),'select',[t('Presencial','In person'),t('Remoto','Remote')]]],
  2:[['area',t('Área aproximada (m²)','Approximate area (m²)'),'number'],['property',t('Tipo de imóvel','Property type'),'select',[t('Casa','House'),t('Apartamento','Apartment'),t('Comercial','Commercial'),t('Corporativo','Corporate')]],['floors',t('Pavimentos','Floors'),'number'],['count',t('Ambientes','Rooms'),'number'],['condition',t('Situação atual','Current condition'),'select',[t('Terreno','Land'),t('Construído','Existing'),t('Em obra','Under construction')]],['previous',t('Projeto anterior','Prior project'),'select',[t('Não','No'),t('Sim','Yes')]]],
  7:[['budget',t('Faixa de investimento','Budget'),'select',[t('A definir','To be defined'),t('Até R$ 100 mil','Up to BRL 100k'),t('R$ 100 a 500 mil','BRL 100k–500k'),t('R$ 500 mil a 1 milhão','BRL 500k–1m'),t('Acima de R$ 1 milhão','Over BRL 1m')]],['start',t('Início desejado','Desired start'),'date'],['deadline',t('Prazo esperado','Expected completion'),'date'],['planning',t('Etapa atual','Planning stage'),'select',[t('Ideia inicial','Initial idea'),t('Terreno definido','Land selected'),t('Em planejamento','Planning')]],['meeting',t('Disponibilidade para reunião','Meeting availability'),false]],
  9:[['name',t('Nome completo','Full name'),true],['email',t('E-mail','Email'),'email'],['phone',t('Telefone','Phone'),true],['company',t('Empresa','Company')],['channel',t('Preferência de atendimento','Contact preference'),'select',[t('E-mail','Email'),t('Telefone','Phone')]],['message',t('Mensagem complementar','Additional message'),'textarea']]
 };
 const translations=[
  ['Construção residencial','Residential build'],['Reforma','Renovation'],['Interiores','Interiors'],['Comercial','Commercial'],['Corporativo','Corporate'],['Consultoria','Consulting'],
  ['Contemporâneo','Contemporary'],['Minimalista','Minimalist'],['Industrial','Industrial'],['Natural','Natural'],['Clássico','Classic'],['Escandinavo','Scandinavian'],['Moderno','Modern'],['Tropical','Tropical'],
  ['Praticidade','Practicality'],['Conforto','Comfort'],['Integração','Open spaces'],['Acessibilidade','Accessibility'],['Luz natural','Daylight'],['Privacidade','Privacy'],['Convivência','Gathering'],['Animais','Pets'],['Trabalho remoto','Remote work'],['Armazenamento','Storage'],
  ['Presencial','In person'],['Remoto','Remote'],['Casa','House'],['Apartamento','Apartment'],['Terreno','Land'],['Construído','Existing'],['Em obra','Under construction'],['Não','No'],['Sim','Yes'],
  ['A definir','To be defined'],['Até R$ 100 mil','Up to BRL 100k'],['R$ 100 a 500 mil','BRL 100k–500k'],['R$ 500 mil a 1 milhão','BRL 500k–1m'],['Acima de R$ 1 milhão','Over BRL 1m'],
  ['Ideia inicial','Initial idea'],['Terreno definido','Land selected'],['Em planejamento','Planning'],['E-mail','Email'],['Telefone','Phone'],
  ...rooms.map(r=>[r.name,r.en]),...materials.map(m=>[m.name,m.en])
 ];
 if(storage.get('briefLang',lang)!==lang){
  let convert=v=>{if(typeof v!=='string')return v;let pair=translations.find(p=>p[en?0:1]===v);return pair?pair[en?1:0]:v};
  Object.keys(draft).forEach(k=>{if(k!=='references')draft[k]=Array.isArray(draft[k])?draft[k].map(convert):convert(draft[k])});
  storage.set('draft',draft);
 }
 storage.set('briefLang',lang);
 const styleImages=['b-0','a-2','a-3','c-3','a-1','b-2','c-0','e-4'];
 const keyFor={0:'type',3:'spaces',4:'style',5:'materials',6:'needs'};
 function fieldHTML([key,label,kind,opts]){
  let v=esc(draft[key]||''),req=kind===true||kind==='email';
  let el=kind==='select'?'<select name="'+key+'">'+opts.map(o=>'<option '+(draft[key]===o?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select>':kind==='textarea'?'<textarea name="'+key+'" maxlength="1500">'+v+'</textarea>':'<input name="'+key+'" value="'+v+'" type="'+(kind==='number'||kind==='date'||kind==='email'?kind:'text')+'" '+(req?'required':'')+' '+(kind==='number'?'min="1" max="100000"':'maxlength="150"')+'>';
  return '<label class="field">'+esc(label)+el+'</label>';
 }
 function choicesHTML(key,multiple){return '<div class="choice-grid">'+choices[key].map((s,i)=>'<label class="choice '+(key==='style'?'style-choice':'')+'">'+(key==='style'?'<img src="'+asset(styleImages[i])+'" alt="">':'')+'<span><input type="'+(multiple?'checkbox':'radio')+'" name="'+key+'" value="'+esc(s)+'" '+((multiple?(draft[key]||[]).includes(s):draft[key]===s)?'checked':'')+' '+(!multiple?'required':'')+'> '+esc(s)+'</span></label>').join('')+'</div>'}
 function refLabel(k){return reference(k,lang)?.name||k}
 function persist(){storage.set('draft',draft)}
 function capture(form){let fd=new FormData(form);if(keyFor[step]){let k=keyFor[step];draft[k]=step===0?fd.get(k):fd.getAll(k)}else if(fields[step]){fields[step].forEach(([k])=>draft[k]=fd.get(k)||'')}persist()}
 function draw(){
  if(!complete)storage.set('briefStep',step);
  if(complete){$('#briefApp').innerHTML='<div class="brief-form"><span class="eyebrow accent">'+t('Confirmação local','Local confirmation')+'</span><h2>'+t('Briefing concluído.','Brief complete.')+'</h2><p>'+t('Protocolo','Reference')+' '+esc(receipt)+'</p><div class="detail-actions"><button id="pdfDone" class="btn dark">'+t('Baixar PDF','Download PDF')+'</button><a href="/" class="btn">'+t('Voltar ao início','Home')+'</a></div></div>';$('#pdfDone').onclick=pdf;return}
  let content='';
  if(keyFor[step])content=choicesHTML(keyFor[step],step!==0);
  else if(fields[step]){content='<div class="field-grid">'+fields[step].map(fieldHTML).join('')+'</div>';if(step===2&&draft.type===t('Consultoria','Consulting'))content+='<p class="muted">'+t('Preencha os dados disponíveis.','Provide the details you have.')+'</p>'}
  else if(step===8){let keys=[...new Set([...favorites,...(draft.references||[])])];content=keys.length?keys.map(k=>'<label class="choice"><input type="checkbox" name="references" value="'+esc(k)+'" '+((draft.references||[]).includes(k)?'checked':'')+'> '+esc(refLabel(k))+'</label>').join(''):'<p>'+t('Nenhuma referência salva. Você pode continuar ou explorar o portfólio.','No saved references. Continue or explore the portfolio.')+'</p>';content+='<label class="field">'+t('Observações pessoais','Personal notes')+'<textarea name="notes" maxlength="1500">'+esc(draft.notes||'')+'</textarea></label><a class="text-link" target="_blank" rel="noopener" href="/projetos'+(en?'?lang=en':'')+'">'+t('Explorar projetos','Explore projects')+' ↗</a>'}
  else if(step===10){content=labels.slice(0,10).map((l,i)=>'<div class="review-row"><button type="button" data-edit="'+i+'">'+t('Editar','Edit')+'</button><strong>'+l+'</strong><p>'+esc(summary(i)||'—')+'</p></div>').join('')+'<label class="choice"><input name="consent" type="checkbox" required> '+t('Entendo que esta confirmação é local e demonstrativa.','I understand this confirmation is local and demonstrative.')+'</label><p><a class="text-link" href="/privacidade'+(en?'?lang=en':'')+'" target="_blank" rel="noopener">'+t('Ler privacidade','Read privacy')+'</a></p><label class="field">'+t('Versão do PDF','PDF version')+'<select id="pdfVersion"><option value="full">'+t('Completa com imagens','Full with images')+'</option><option value="summary">'+t('Resumida','Summary')+'</option></select></label><button type="button" id="pdfReview" class="text-link">'+t('Baixar PDF do briefing','Download brief PDF')+' ↗</button>'}
  $('#briefApp').innerHTML='<form class="brief-form" id="wizard"><span class="eyebrow accent">'+t('Etapa','Step')+' '+String(step+1).padStart(2,'0')+' / 11</span><div class="progress"><span style="width:'+((step+1)/11*100)+'%"></span></div><h2>'+labels[step]+'</h2>'+content+'<p id="formError" role="alert"></p><div class="brief-actions"><button type="button" id="prevStep" class="btn" '+(step===0?'disabled':'')+'>← '+t('Voltar','Back')+'</button><button type="submit" class="btn dark">'+(step===10?t('Concluir briefing','Complete brief'):t('Continuar','Continue'))+' →</button></div></form>'+
  '<aside class="brief-panel"><span class="eyebrow accent">'+t('Seu briefing','Your brief')+'</span><h2>'+t('Jornada do projeto','Project journey')+'</h2><ol>'+labels.map((l,i)=>'<li style="'+(i===step?'color:#c43818;font-weight:700':'')+'">'+l+'</li>').join('')+'</ol><p>'+t('Seu rascunho é salvo neste navegador.','Your draft is saved in this browser.')+'</p></aside>';
  let f=$('#wizard');f.addEventListener('input',()=>{if(step===8){draft.references=new FormData(f).getAll('references');draft.notes=new FormData(f).get('notes')||'';persist()}else capture(f)});
  $('#prevStep').onclick=()=>{capture(f);step=Math.max(0,step-1);draw()};
  $$('[data-edit]').forEach(b=>b.onclick=()=>{step=Number(b.dataset.edit);draw()});
  if($('#pdfReview'))$('#pdfReview').onclick=pdf;
  f.onsubmit=async e=>{e.preventDefault();if(step===8){draft.references=new FormData(f).getAll('references');draft.notes=new FormData(f).get('notes')||'';persist()}else if(step!==10)capture(f);if(step<10){trackLocal('brief_step_completed');step++;draw();return}let submit=f.querySelector('[type=submit]');submit.disabled=true;try{
    receipt=crypto.randomUUID();complete=true;storage.set('draft',{});storage.set('briefStep',0);event('brief_completed');draw();
   }catch(err){$('#formError').textContent=t('Não foi possível enviar. Seu rascunho foi mantido. Tente novamente.','Unable to submit. Your draft is saved. Please retry.');submit.disabled=false;}
  };
 }
 function summary(i){if(keyFor[i]){let v=draft[keyFor[i]];return Array.isArray(v)?v.join(', '):v||''}if(i===8)return (draft.references||[]).map(refLabel).join(', ');return (fields[i]||[]).map(([k,l])=>draft[k]?l+': '+draft[k]:'').filter(Boolean).join(' · ')}
 async function pdf(){
  try{await exportDocument({lang,title:'Taipora-Briefing',version:$('#pdfVersion')?.value||'full',sections:labels.slice(0,10).map((l,i)=>[l,summary(i)]).concat([[t('Observações','Notes'),draft.notes||''],[t('Configuração 3D','3D settings'),JSON.stringify(storage.get('scenePrefs',{}))]]),references:draft.references||[]})}
  catch{toast(t('Falha ao gerar PDF','Unable to generate PDF'))}
 }
 draw();event('brief_started');
}
// Animate only when motion is allowed, leaving content visible at all times.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
 let obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('chapter-visible');obs.unobserve(e.target)}}),{threshold:.12});$$('[data-chapter]').forEach(e=>obs.observe(e));
}
const motionButton=$('#motionToggle');
if(storage.get('reduceMotion',false))document.body.classList.add('reduce-motion');
if(motionButton){motionButton.setAttribute('aria-pressed',String(document.body.classList.contains('reduce-motion')));motionButton.onclick=()=>{let on=document.body.classList.toggle('reduce-motion');storage.set('reduceMotion',on);motionButton.setAttribute('aria-pressed',String(on));if(on)clearInterval(tourTimer);window.dispatchEvent(new Event('taipora-motion-change'))}}
if(location.pathname.startsWith('/projetos/'))event('project_view',location.pathname.split('/')[2]);
if(location.pathname==='/contato')event('contact_view');
if($('#startTour'))$('#startTour').addEventListener('click',()=>event('tour_started'),{once:true});

const localActions={category:'filter_changed',style:'filter_changed',city:'filter_changed',year:'filter_changed',material:'filter_changed',projectRoom:'filter_changed',roomFilter:'filter_changed',spaceStyle:'filter_changed',lightMode:'lighting_changed',staticLight:'lighting_changed',finishMode:'material_changed'};
document.addEventListener('change',e=>{let el=e.target;if(localActions[el.id])trackLocal(localActions[el.id]);else if(el.dataset?.surface)trackLocal('material_changed')});
document.addEventListener('click',e=>{let el=e.target.closest('button,a');if(!el)return;if(el.dataset.room)trackLocal('space_selected');if(el.dataset.planRoom)trackLocal('plan_space_selected');if(el.id==='pdfReview')trackLocal('pdf_requested')});
if(location.pathname==='/')trackLocal('home_view');
if(location.pathname==='/projetos')trackLocal('portfolio_view');
if(location.pathname==='/planta')trackLocal('plan_view');
