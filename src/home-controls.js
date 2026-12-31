const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
if($('.story-home')){
 const en=new URLSearchParams(location.search).get('lang')==='en',data=JSON.parse($('.cinema-hero').dataset.hero);
 let current=0;
 function hero(i){current=(i+data.length)%data.length;$$('[data-hero-frame]').forEach((x,j)=>x.classList.toggle('active',j===current));$('#heroCaption').textContent=String(current+1).padStart(2,'0')+' / '+String(data.length).padStart(2,'0')+' · '+data[current].n;$('#heroProject').href='/projetos/'+data[current].p+(en?'?lang=en':'');}
 $('[data-hero-prev]').onclick=()=>hero(current-1);$('[data-hero-next]').onclick=()=>hero(current+1);
 const names=en?['Morning','Afternoon','Sunset','Night','Artificial light']:['Manhã','Tarde','Pôr do sol','Noite','Luz artificial'];
 $$('[data-home-light]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.homeLight),im=$('.light-stage img');im.src='/media/light-'+i+'.webp';im.removeAttribute('srcset');im.alt=names[i];$$('[data-home-light]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 import('/home-motion.js').then(m=>m.initStory()).catch(()=>{
  $$('[data-stage]').forEach(b=>b.onclick=()=>{let i=b.dataset.stage;$$('[data-stage-panel]').forEach(x=>x.classList.toggle('active',x.dataset.stagePanel===i));$$('[data-stage]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 });
}
$$('[data-comparison]').forEach(box=>{
 const frame=box.querySelector('.transformation-frame'),range=box.querySelector('input[type=range]'),side=box.querySelector('[data-side-by-side]'),versions=[...box.querySelectorAll('[data-version]')];
 function split(v){frame.style.setProperty('--split',v+'%');range.value=v;versions.forEach(x=>x.setAttribute('aria-pressed',String((v===100&&x.dataset.version==='0')||(v===0&&x.dataset.version==='1'))))}
 range.oninput=()=>split(Number(range.value));
 side.onclick=()=>{let on=box.classList.toggle('side-by-side');side.setAttribute('aria-pressed',String(on));range.parentElement.hidden=on;versions.forEach(b=>b.disabled=on)};
 versions.forEach(b=>b.onclick=()=>split(b.dataset.version==='0'?100:0));
 box.querySelector('[data-compare-full]').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else box.requestFullscreen?.().catch(()=>{})};
});
