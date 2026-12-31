import {articles,rooms,asset} from './data.js';
import {phases} from './content.js';
const en=new URLSearchParams(location.search).get('lang')==='en',t=(a,b)=>en?b:a;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let gallery=[],index=0,swipeX=0;
const dialog=$('#imageDialog');
function showImage(i){
 if(!gallery.length||!dialog)return;
 index=(i+gallery.length)%gallery.length;
 let tile=gallery[index],im=dialog.querySelector('img');
 im.src=tile.dataset.src;im.alt=tile.getAttribute('aria-label')||t('Vista ampliada','Expanded view');
 $('#galleryCount').textContent=(index+1)+' / '+gallery.length;
 if(!dialog.open)dialog.showModal();
}
document.addEventListener('click',e=>{
 let tile=e.target.closest('[data-gallery]');
 if(tile){gallery=$$('[data-gallery-set="'+tile.dataset.gallerySet+'"]');showImage(Number(tile.dataset.gallery));return}
 if(e.target.closest('[data-gallery-prev]'))showImage(index-1);
 if(e.target.closest('[data-gallery-next]'))showImage(index+1);
 if(e.target.closest('[data-gallery-full]')){if(document.fullscreenElement)document.exitFullscreen?.();else dialog?.requestFullscreen?.().catch(()=>{});}
});
dialog?.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showImage(index+(e.key==='ArrowRight'?1:-1))}});
dialog?.addEventListener('touchstart',e=>{swipeX=e.changedTouches[0].clientX},{passive:true});
dialog?.addEventListener('touchend',e=>{let dx=e.changedTouches[0].clientX-swipeX;if(Math.abs(dx)>50)showImage(index+(dx<0?1:-1))},{passive:true});
dialog?.addEventListener('close',()=>{if(document.fullscreenElement)document.exitFullscreen?.()});
$$('[data-phase]').forEach(b=>b.onclick=()=>{
 let p=phases[Number(b.dataset.phase)],box=$('#phaseDetail');
 $$('[data-phase]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 box.innerHTML='<img src="'+asset(p.image)+'" alt="" loading="lazy"><h2>'+esc(en?p.en:p.name)+'</h2><p class="lead">'+esc(en?p.descEn:p.desc)+'</p>';
});
$('#materialFilter')?.addEventListener('change',e=>$$('[data-material]').forEach(x=>x.hidden=!!e.target.value&&x.dataset.material!==e.target.value));
function filterArticles(){
 let q=($('#articleSearch')?.value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),f=$('#articleFilter')?.value,count=0;
 $$('[data-article]').forEach(x=>{let a=articles.find(v=>v.id===x.dataset.article),s=(en?a.en+' '+a.bodyEn:a.name+' '+a.body).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');x.hidden=!!((f&&f!==x.dataset.category)||(q&&!s.includes(q)));if(!x.hidden)count++});
 if($('#articleEmpty'))$('#articleEmpty').hidden=!!count;
}
$('#articleSearch')?.addEventListener('input',filterArticles);$('#articleFilter')?.addEventListener('change',filterArticles);
$('#quickContact')?.addEventListener('submit',e=>{
 e.preventDefault();let f=new FormData(e.currentTarget),message=[f.get('name'),f.get('email'),f.get('message')].join('\n');
 let box=$('#quickResult');box.innerHTML='<p>'+t('Mensagem preparada localmente. Nenhum envio foi realizado.','Message prepared locally. Nothing was sent.')+'</p><textarea readonly aria-label="'+t('Mensagem preparada','Prepared message')+'">'+esc(message)+'</textarea><button type="button" class="btn" id="copyQuick">'+t('Copiar mensagem','Copy message')+'</button>';
 $('#copyQuick').onclick=async()=>{try{await navigator.clipboard.writeText(message);$('#copyQuick').textContent=t('Copiado','Copied')}catch{box.querySelector('textarea').select()}};
});
let pending=false;
const chapterRules=[...document.querySelectorAll('[data-chapter] .chapter-rule')],bar=$('.reading-progress');
function scrollUpdate(){
 pending=false;let h=document.documentElement,range=h.scrollHeight-innerHeight,p=range>0?Math.min(1,scrollY/range):0;
 if(bar)bar.style.transform='scaleX('+p+')';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.body.classList.contains('reduce-motion')){
  // Read all geometry before writing styles to avoid repeated layout.
  let visible=chapterRules.map(el=>[el,el.getBoundingClientRect()]).filter(([,r])=>r.top<innerHeight&&r.bottom>0);
  visible.forEach(([el,r])=>el.style.setProperty('--scroll-progress',String(Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height))))));
 }
}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(scrollUpdate)}},{passive:true});
if(bar||scrollY)requestAnimationFrame(scrollUpdate);

let imperial=false;
try{imperial=localStorage.getItem('taipora:imperial')==='true'}catch{}
function units(){
 $$('[data-area]').forEach(el=>{let n=Number(el.dataset.area);el.textContent=imperial?Math.round(n*10.7639).toLocaleString(en?'en-US':'pt-BR')+' ft²':n+' m²'});
}
$('#unitToggle')?.addEventListener('click',()=>{imperial=!imperial;try{localStorage.setItem('taipora:imperial',String(imperial))}catch{}units()});
units();
new MutationObserver(m=>{if(imperial&&m.some(x=>[...x.addedNodes].some(n=>n.nodeType===1&&n.matches?.('[data-area]'))))units()}).observe(document.querySelector('main'),{childList:true,subtree:true});
