import {studies} from './tour-catalog.js';
import {surfaceOptions,surfaceLabels} from './surface-options.js';
import {projects,rooms,materials} from './data.js';
import {details,enriched} from './content.js';
export function reference(key,lang){
 let [type,id]=String(key).split(':'),en=lang==='en';
 if(type==='surface'){let [kind,n]=(id||'').split('~'),opt=surfaceOptions[kind]?.[Number(n)];if(!opt||!/^[0-5]$/.test(n))return null;return {name:surfaceLabels[kind][en?1:0]+' · '+opt[en?1:0],image:({floor:'m-0',joinery:'m-1',counter:'m-0',wall:'m-2'})[kind]};}
 if(type==='study'){let [pid,i,f,l]=(id||'').split('~'),p=projects.find(x=>x.id===pid),r=studies[pid]?.rooms[Number(i)];if(!p||!r||!/^[0-2]$/.test(f)||!/^[0-4]$/.test(l))return null;return {name:p.name+' · '+(en?r.en:r.name)+' · '+(en?['Travertine','Oak','Concrete'][f]:['Travertino','Carvalho','Concreto'][f]),image:'p-'+pid+'-1'};}
 if(type==='photo'){let [pid,n]=id.split('~'),p=projects.find(x=>x.id===pid);if(!p||!(/^[0-5]$/.test(n)))return null;return {name:p.name+' · '+(en?'View ':'Vista ')+(Number(n)+1),image:enriched.find(x=>x.id===p.id).gallery[Number(n)]};}
 if(type==='detail'){let d=details.find(x=>x.id===id);return d?{name:en?d.en:d.name,image:d.image}:null}
 if(type==='scene'){let [rid,f,l]=(id||'').split('~'),r=rooms.find(x=>x.id===rid);if(!r||!(/^[0-2]$/.test(f))||!(/^[0-4]$/.test(l)))return null;return {name:(en?r.en:r.name)+' · '+(en?['Travertine','Oak','Concrete'][f]:['Travertino','Carvalho','Concreto'][f])+' · '+(en?['Morning','Afternoon','Sunset','Night','Low light'][l]:['Manhã','Tarde','Pôr do sol','Noite','Luz reduzida'][l]),image:r.image};}
 let item=({project:projects,room:rooms,material:materials}[type]||[]).find(x=>x.id===id);
 return item?{name:en?item.en||item.name:item.name,image:item.image}:null;
}
export async function exportDocument({lang='pt',title,sections=[],references=[],version='full'}){
 const {PDFDocument,StandardFonts,rgb}=await import('/pdf.js');
 const en=lang==='en',doc=await PDFDocument.create(),font=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold);
 const ink=rgb(.16,.17,.14),red=rgb(.77,.22,.09),muted=rgb(.36,.37,.32);
 const safe=s=>String(s??'').replace(/[\u0000-\u001f]/g,' ').replace(/[^\x20-\x7e\u00a0-\u00ff]/g,' ');
 let page,y;
 function newPage(){page=doc.addPage([595,842]);y=782;page.drawText('TAIPORA',{x:42,y:807,font:bold,size:13,color:ink});page.drawLine({start:{x:42,y:797},end:{x:553,y:797},thickness:1,color:red});}
 function line(s,sz=11,f=font,color=ink){if(y<55+sz)newPage();page.drawText(safe(s),{x:42,y,font:f,size:sz,color});y-=sz*1.45}
 function wrap(s){let lines=[],line='';for(let word of safe(s).split(/\s+/)){if(font.widthOfTextAtSize(line+' '+word,11)>505&&line){lines.push(line);line=word}else line+=(line?' ':'')+word;}if(line)lines.push(line);return lines}
 newPage();y=700;line(title,24,bold);line(en?'Project document':'Documento de projeto',13,font,muted);line(new Date().toLocaleDateString(en?'en-GB':'pt-BR'),11,font,muted);y-=28;
 for(let [label,value] of sections){if(!value)continue;if(y<110)newPage();line(label,14,bold,red);for(let l of wrap(value))line(l);y-=12;}
 let refs=[...new Set(references)].map(k=>reference(k,lang)).filter(Boolean);
 if(refs.length){if(y<150)newPage();line(en?'Visual references':'Referências visuais',16,bold,red);
  for(let ref of refs){
   if(version==='summary'){for(let l of wrap(ref.name))line(l);continue}
   if(y<230)newPage();
   try{
    let res=await fetch('/media/'+ref.image+'.webp');if(!res.ok)throw Error('image');
    let bitmap=await createImageBitmap(await res.blob()),canvas=document.createElement('canvas');canvas.width=400;canvas.height=Math.round(400*bitmap.height/bitmap.width);
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
    let bytes=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',.8).split(',')[1]),c=>c.charCodeAt(0)),im=await doc.embedJpg(bytes),scale=Math.min(240/im.width,125/im.height);
    let w=im.width*scale,h=im.height*scale;page.drawImage(im,{x:42,y:y-h,width:w,height:h});y-=h+12;
   }catch{}
   for(let l of wrap(ref.name))line(l);y-=12;
  }
 }
 doc.getPages().forEach((p,i)=>p.drawText(String(i+1),{x:535,y:25,font,size:9,color:muted}));
 let bytes=await doc.save(),url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');a.href=url;a.download=title.replace(/[^a-z0-9À-ÿ-]+/gi,'-')+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
