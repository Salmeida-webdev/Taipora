import {zones,planPosition} from './spatial.js';
export const plans=[
 ['casa-itu','Casa Itú','Residência','Residence'],['casa-patio','Casa Pátio','Residência','Residence'],
 ['casa-horizonte','Casa Horizonte','Residência','Residence'],['apartamento-aurora','Apartamento Aurora','Apartamento','Apartment'],
 ['apartamento-linha','Apartamento Linha','Apartamento','Apartment'],['casa-mare','Casa Maré','Residência','Residence']
].map(([id,name,type,typeEn],i)=>({id,name,type,typeEn,variant:i}));
export function planDrawing(i){
 if(i===0){
  let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 590" role="img" aria-label="Casa Itú"><rect width="600" height="590" fill="#e7e1d4"/>';
  zones.forEach(([id,x,y,w,h],j)=>{
   let X=20+(x-w/2+9)*31,Y=20+(y-h/2+7)*31,W=w*31,H=h*31;
   svg+='<rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'" fill="'+(id==='piscina'?'#a1b9b9':j%2?'#f5efe2':'#d9d1bf')+'" stroke="#393b30" stroke-width="3"/>';
   svg+='<text x="'+(X+W/2)+'" y="'+(Y+H/2)+'" text-anchor="middle" font-family="Arial" font-size="13" fill="#292b25">'+id+'</text>';
  });
  return svg+'</svg>';
 }
 // Illustrative plans use distinct room arrangements and proportional dimensions.
 const layouts=[
 [[0,0,7,5,'Estar'],[7,0,5,5,'Jantar'],[12,0,4,5,'Cozinha'],[0,5,5,6,'Suíte'],[5,5,6,6,'Pátio'],[11,5,5,6,'Quarto']],
 [[0,0,5,7,'Entrada'],[5,0,9,7,'Estar'],[14,0,4,7,'Cozinha'],[0,7,7,4,'Varanda'],[7,7,6,4,'Jantar'],[13,7,5,4,'Suíte']],
 [[0,0,8,5,'Estar'],[8,0,5,5,'Jantar'],[13,0,4,5,'Cozinha'],[0,5,6,5,'Suíte'],[6,5,4,5,'Banho'],[10,5,7,5,'Quarto']],
 [[0,0,6,4,'Cozinha'],[6,0,8,4,'Estar'],[0,4,5,6,'Quarto'],[5,4,5,6,'Suíte'],[10,4,4,6,'Banho']],
 [[0,0,7,6,'Estar'],[7,0,5,6,'Jantar'],[12,0,5,6,'Cozinha'],[0,6,6,5,'Varanda'],[6,6,6,5,'Suíte'],[12,6,5,5,'Quarto']]
 ];
 let cells=layouts[i-1]||layouts[0],w=Math.max(...cells.map(c=>c[0]+c[2])),h=Math.max(...cells.map(c=>c[1]+c[3])),scale=32,pad=24;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(w*scale+pad*2)+' '+(h*scale+pad*2)+'" role="img" aria-label="Planta ilustrativa"><rect width="100%" height="100%" fill="#e7e1d4"/>';
 cells.forEach(([x,y,c,r,name],j)=>{
  let X=pad+x*scale,Y=pad+y*scale,W=c*scale,H=r*scale;
  svg+='<rect x="'+X+'" y="'+Y+'" width="'+W+'" height="'+H+'" fill="'+(j%2?'#f5efe2':'#d9d1bf')+'" stroke="#393b30" stroke-width="4"/>';
  svg+='<rect x="'+(X+W*.13)+'" y="'+(Y+H*.18)+'" width="'+(W*.45)+'" height="'+(H*.25)+'" rx="3" fill="#beb299" stroke="#746c59" stroke-width="1.5"/>';
  svg+='<path d="M '+(X+W*.1)+' '+Y+' h '+(W*.32)+'" stroke="#b9c9da" stroke-width="5"/>';
  svg+='<text x="'+(X+W/2)+'" y="'+(Y+H*.8)+'" text-anchor="middle" font-family="Arial" font-size="13" fill="#292b25">'+name+'</text>';
 });
 return svg+'</svg>';
}
