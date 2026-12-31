import {studies} from './tour-catalog.js';
import {render,esc} from './render.js';
import {projects,articles,materials} from './data.js';
import {team,serviceDetails} from './content.js';
import {plans} from './plans.js';
import {assets,assetVersion} from '../.generated/assets.js';
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const routes=['/','/projetos','/visitas','/ambientes','/experiencia','/planta','/plantas','/materiais','/favoritos','/briefing','/contato','/escritorio','/equipe','/servicos','/processo','/transformacoes','/inspiracoes','/privacidade',
 ...Object.keys(studies).map(id=>'/visita/'+id),...projects.map(x=>'/projetos/'+x.id),...materials.map(x=>'/materiais/'+x.id),...team.map(x=>'/equipe/'+x.id),...serviceDetails.map(x=>'/servicos/'+x.id),...articles.map(x=>'/inspiracoes/'+x.id),...plans.slice(1).map(x=>'/plantas/'+x.id)];
const validRoutes=new Set(routes),events=new Set(['brief_started','brief_completed','project_view','tour_started','contact_view']);
export default {
 async fetch(request,env){
  const u=new URL(request.url),path=u.pathname;
  if(path.startsWith('/api/')){
   if(request.method!=='POST')return json({error:'Method not allowed'},405);
   if(path!=='/api/events')return json({error:'Not found'},404);
   let origin=request.headers.get('origin'),sameSite=request.headers.get('sec-fetch-site')==='same-origin',referer=request.headers.get('referer'),matching=false;
   try{matching=!!referer&&new URL(referer).origin===u.origin}catch{}
   if(origin?origin!==u.origin:!(sameSite&&matching))return json({error:'Origin rejected'},403);
   if(!request.headers.get('content-type')?.includes('application/json'))return json({error:'JSON required'},415);
   if(Number(request.headers.get('content-length')||0)>1024)return json({error:'Payload too large'},413);
   let b;try{let raw=await request.text();if(raw.length>1024)return json({error:'Payload too large'},413);b=JSON.parse(raw)}catch{return json({error:'Invalid JSON'},400)}
   if(!b||!events.has(b.event)||typeof b.subject!=='string'||b.subject.length>80||!/^[a-z0-9:_-]*$/i.test(b.subject))return json({error:'Invalid event'},400);
   if(b.subject&&!projects.some(p=>p.id===b.subject))return json({error:'Invalid reference'},400);
   if(!env.DB)return json({error:'Database unavailable'},503);
   try{await env.DB.prepare('INSERT INTO conversion_events(id,event,subject) VALUES(?,?,?)').bind(crypto.randomUUID(),b.event,b.subject).run();return json({ok:true})}catch{return json({error:'Unable to store event'},500)}
  }
  if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405});
  const head=request.method==='HEAD';
  const assetPrefix='/v/'+assetVersion,versioned=path.startsWith(assetPrefix+'/'),assetPath=versioned?path.slice(assetPrefix.length):path;
  if(path.startsWith('/v/')&&!versioned)return new Response('Asset version not found',{status:404,headers:{'Cache-Control':'no-store'}});
  if(assets[assetPath]){
   let a=assets[assetPath];return new Response(head?null:Uint8Array.from(atob(a.data),c=>c.charCodeAt(0)),{headers:{'Content-Type':a.type,'Cache-Control':versioned?'public, max-age=31536000, immutable':'no-cache','X-Content-Type-Options':'nosniff'}});
  }
  if(path.startsWith('/media/')||path.startsWith('/fonts/'))return new Response('Not found',{status:404});
  if(path==='/robots.txt')return new Response(head?null:'User-agent: *\nAllow: /\nSitemap: '+u.origin+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
  if(path==='/sitemap.xml'){
   let xml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(p=>'<url><loc>'+esc(u.origin+p)+'</loc></url><url><loc>'+esc(u.origin+p+'?lang=en')+'</loc></url>').join('')+'</urlset>';
   return new Response(head?null:xml,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
  }
  let valid=validRoutes.has(path),lang=u.searchParams.get('lang')==='en'?'en':'pt',en=lang==='en',page=render(path,lang);
  let p=projects.find(x=>path==='/projetos/'+x.id||path==='/visita/'+x.id),desc=p?(en?p.descEn:p.desc):(en?'Explore Taipora architecture, interiors, material studies and interactive 3D tours.':'Explore a arquitetura e os interiores da Taipora, materiais e visitas interativas em 3D.');
  let canonical=u.origin+path+(en?'?lang=en':''),nonce=crypto.randomUUID().replaceAll('-',''),schema=JSON.stringify({'@context':'https://schema.org','@type':p?'CreativeWork':'WebSite',name:p?p.name:'Taipora',description:desc,url:canonical,image:u.origin+'/media/'+(p?p.image:'hero')+'.webp'}).replaceAll('<','\\u003c');
  let html='<!doctype html><html lang="'+(en?'en':'pt-BR')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(page.title)+'</title><meta name="description" content="'+esc(desc)+'"><link rel="canonical" href="'+esc(canonical)+'"><link rel="alternate" hreflang="pt-BR" href="'+esc(u.origin+path)+'"><link rel="alternate" hreflang="en" href="'+esc(u.origin+path+'?lang=en')+'"><meta property="og:title" content="'+esc(page.title)+'"><meta property="og:description" content="'+esc(desc)+'"><meta property="og:url" content="'+esc(canonical)+'"><meta property="og:image" content="'+esc(u.origin+'/media/'+(p?p.image:'hero')+'.webp')+'"><meta property="og:type" content="website"><script type="application/ld+json" nonce="'+nonce+'">'+schema+'</script>'+(path==='/'?'<link rel="preload" as="image" href="/media/hero-1600.webp" imagesrcset="/media/hero-960.webp 960w, /media/hero-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">':'')+'<link rel="stylesheet" href="/style.css"><script type="module" nonce="'+nonce+'" src="/client.js"></script>'+((path==='/visitas'||path.startsWith('/visita/'))?'<script type="module" nonce="'+nonce+'" src="/tour-client.js"></script>':'')+'</head><body>'+page.html+'</body></html>';
  for(const resource of ['/media/','/fonts/','/style.css','/client.js','/tour-client.js'])html=html.replaceAll(resource,assetPrefix+resource);
  return new Response(head?null:html,{status:valid?200:404,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'nonce-"+nonce+"' 'strict-dynamic' 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://taipora-events.treinador-jhonysmariani-941.workers.dev; object-src 'none'; base-uri 'self'; frame-ancestors 'self'"}});
 }
};
