const allowedOrigins=new Set(['https://taipora.netlify.app','https://taiporalmx.netlify.app']);
const events=new Set(['brief_started','brief_completed','project_view','tour_started','contact_view']);
const json=(data,status=200,origin='')=>Response.json(data,{status,headers:{'cache-control':'no-store','x-content-type-options':'nosniff',...(allowedOrigins.has(origin)?{'access-control-allow-origin':origin,'access-control-allow-credentials':'true','vary':'Origin'}:{})}});
export default {
 async fetch(request,env){
  const url=new URL(request.url),origin=request.headers.get('origin')||'';
  const respond=(data,status=200)=>json(data,status,origin);
  if(request.method==='OPTIONS'&&url.pathname==='/api/events'&&allowedOrigins.has(origin))return new Response(null,{status:204,headers:{'access-control-allow-origin':origin,'access-control-allow-credentials':'true','access-control-allow-methods':'POST','access-control-allow-headers':'content-type','access-control-max-age':'600','vary':'Origin'}});
  if(url.pathname!=='/api/events')return respond({error:'Not found'},404);
  if(request.method!=='POST')return respond({error:'Method not allowed'},405);
  if(!allowedOrigins.has(request.headers.get('origin')))return respond({error:'Origin rejected'},403);
  if(!request.headers.get('content-type')?.includes('application/json'))return respond({error:'JSON required'},415);
  if(Number(request.headers.get('content-length')||0)>1024)return respond({error:'Payload too large'},413);
  const reader=request.body?.getReader();let chunks=[],size=0;
  if(reader){for(;;){let {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1024){await reader.cancel();return respond({error:'Payload too large'},413)}chunks.push(value)}}
  let data;try{const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length}data=JSON.parse(new TextDecoder().decode(bytes))}catch{return respond({error:'Invalid JSON'},400)}
  if(!data||!events.has(data.event)||typeof data.subject!=='string'||data.subject.length>80||!/^[a-z0-9:_-]*$/i.test(data.subject))return respond({error:'Invalid event'},400);
  if(data.subject&&!["casa-itu","casa-patio","casa-horizonte","apartamento-aurora","loft-industrial","apartamento-linha","boutique-terracota","galeria-livre","sede-intervalo","cafe-oliva","sitio-vento","casa-mare"].includes(data.subject))return respond({error:'Invalid reference'},400);
  try{
   if(env.LIMITER){const limit=await env.LIMITER.limit({key:request.headers.get('CF-Connecting-IP')||'unknown'});if(!limit.success)return respond({error:'Rate limited'},429)}
   await env.DB.prepare('INSERT INTO conversion_events(id,event,subject) VALUES(?,?,?)').bind(crypto.randomUUID(),data.event,data.subject).run();
   return respond({ok:true});
  }catch{return respond({error:'Database unavailable'},503)}
 }
};
