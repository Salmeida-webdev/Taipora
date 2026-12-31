import worker from '../../.generated/netlify-worker.mjs';
const endpoint='https://taipora-events.treinador-jhonysmariani-941.workers.dev/api/events';
export default async function handler(request){
 const url=new URL(request.url);
 if(url.pathname==='/api/events'){
  // Apply the original same-origin checks before forwarding to the D1 worker.
  const origin=request.headers.get('origin');
  let refererOrigin='';try{refererOrigin=new URL(request.headers.get('referer')||'').origin}catch{}
  if(request.method!=='POST')return Response.json({error:'Method not allowed'},{status:405});
  if(origin?origin!==url.origin:!(request.headers.get('sec-fetch-site')==='same-origin'&&refererOrigin===url.origin))return Response.json({error:'Origin rejected'},{status:403});
  if(!request.headers.get('content-type')?.includes('application/json'))return Response.json({error:'JSON required'},{status:415});
  if(Number(request.headers.get('content-length')||0)>1024)return Response.json({error:'Payload too large'},{status:413});
  const reader=request.body?.getReader();let chunks=[],size=0;
  if(reader){for(;;){let {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1024){await reader.cancel();return Response.json({error:'Payload too large'},{status:413})}chunks.push(value)}}
  const body=Buffer.concat(chunks.map(x=>Buffer.from(x)));
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'content-type':'application/json','origin':url.origin},body,signal:AbortSignal.timeout(5000)});
   return new Response(await response.text(),{status:response.status,headers:{'content-type':'application/json','cache-control':'no-store'}});
  }catch{return Response.json({error:'Database unavailable'},{status:503})}
 }
 return worker.fetch(request,{});
}
export const config={path:'/*',preferStatic:true};
