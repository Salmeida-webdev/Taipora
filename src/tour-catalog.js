// Each study has its own measured footprint and room arrangement.
const R=(name,en,type,x,z,w,d)=>({name,en,type,x,z,w,d});
export const studies={
 'casa-patio':{style:'courtyard',palette:['#b3a18b','#e3d5bc','#74533d'],rooms:[
  R('Estar','Living room','living',0,0,7,6),R('Jantar','Dining room','dining',7,0,5,4),R('Cozinha','Kitchen','kitchen',12,0,4,6),
  R('Pátio central','Central courtyard','garden',7,4,5,5),R('Suíte','Suite','bed',0,6,7,5),R('Galeria','Gallery','hall',7,9,9,2),R('Varanda','Veranda','outdoor',12,6,4,3)]},
 'casa-horizonte':{style:'pavilion',palette:['#a3917a','#d0c2a7','#594c40'],rooms:[
  R('Pavilhão social','Living pavilion','living',0,0,9,6),R('Cozinha e jantar','Kitchen and dining','kitchen',9,0,7,6),
  R('Jardim de chegada','Arrival garden','garden',0,6,6,4),R('Suíte','Suite','bed',6,6,6,4),R('Estúdio','Studio','office',12,6,4,4),R('Terraço','Terrace','outdoor',0,10,16,3)]},
 'apartamento-aurora':{style:'interior',palette:['#c5ae91','#e8dcca','#93745a'],rooms:[
  R('Estar integrado','Living room','living',0,0,7,5),R('Jantar','Dining room','dining',7,0,4,5),R('Cozinha','Kitchen','kitchen',11,0,4,5),
  R('Suíte','Suite','bed',0,5,6,5),R('Banho','Bathroom','bath',6,5,3,5),R('Escritório','Office','office',9,5,6,5)]},
 'loft-industrial':{style:'loft',palette:['#77746e','#b9aa96','#4f3c30'],rooms:[
  R('Living aberto','Open living','living',0,0,9,6),R('Cozinha de aço','Steel kitchen','kitchen',9,0,5,6),
  R('Ateliê','Atelier','office',0,6,6,4),R('Jantar','Dining','dining',6,6,8,4),R('Mezanino','Mezzanine','bed',0,10,10,4),R('Banho','Bathroom','bath',10,10,4,4)]},
 'apartamento-linha':{style:'interior',palette:['#cdb491','#eae2d4','#a8815c'],rooms:[
  R('Sala compacta','Compact living','living',0,0,6,5),R('Cozinha linear','Linear kitchen','kitchen',6,0,4,5),
  R('Quarto','Bedroom','bed',0,5,5,5),R('Banho','Bathroom','bath',5,5,3,5),R('Trabalho','Workspace','office',8,5,2,5)]},
 'boutique-terracota':{style:'retail',palette:['#af7054','#e7c7a9','#6c4836'],rooms:[
  R('Vitrine','Show window','display',0,0,6,3),R('Exposição','Display gallery','display',0,3,9,6),
  R('Atendimento','Service counter','counter',9,0,4,5),R('Provadores','Fitting rooms','fitting',9,5,4,4),R('Estoque','Stock room','office',0,9,13,3)]},
 'galeria-livre':{style:'gallery',palette:['#c7c4bb','#e9e6dc','#a59a87'],rooms:[
  R('Acesso','Entrance','hall',0,0,5,4),R('Sala expositiva A','Exhibition A','display',5,0,8,7),
  R('Sala expositiva B','Exhibition B','display',0,4,5,7),R('Sala expositiva C','Exhibition C','display',5,7,8,4),R('Convívio','Lounge','living',0,11,13,4)]},
 'sede-intervalo':{style:'office',palette:['#96928a','#d2c7b5','#604633'],rooms:[
  R('Recepção','Reception','counter',0,0,6,4),R('Colaboração','Collaboration','office',6,0,10,7),
  R('Reunião','Meeting room','dining',0,4,6,6),R('Estações','Workstations','office',6,7,10,5),R('Lounge','Lounge','living',0,10,6,4),R('Copa','Kitchenette','kitchen',6,12,10,2)]},
 'cafe-oliva':{style:'cafe',palette:['#77805b','#d9c9ab','#684e37'],rooms:[
  R('Varanda','Terrace','outdoor',0,0,7,4),R('Salão','Dining hall','dining',0,4,8,6),
  R('Balcão de pedra','Stone counter','counter',8,0,4,6),R('Preparo','Preparation','kitchen',8,6,4,4),R('Jardim','Garden','garden',0,10,12,3)]},
 'sitio-vento':{style:'country',palette:['#a68f70','#cdb99b','#715039'],rooms:[
  R('Alpendre','Porch','outdoor',0,0,12,3),R('Sala','Living room','living',0,3,7,6),
  R('Cozinha rural','Country kitchen','kitchen',7,3,5,6),R('Dormitório','Bedroom','bed',0,9,6,5),R('Ateliê','Atelier','office',6,9,6,5)]},
 'casa-mare':{style:'coastal',palette:['#c9b99e','#e7d9bf','#8a7458'],rooms:[
  R('Terraço costeiro','Coastal terrace','outdoor',0,0,14,4),R('Estar voltado ao mar','Ocean living','living',0,4,8,6),
  R('Jantar','Dining room','dining',8,4,6,4),R('Cozinha','Kitchen','kitchen',8,8,6,4),R('Suíte','Suite','bed',0,10,8,5),R('Pátio','Courtyard','garden',8,12,6,3)]}
};
export const tourPath=id=>id==='casa-itu'?'/experiencia':'/visita/'+id;
export const bounds=study=>({w:Math.max(...study.rooms.map(r=>r.x+r.w)),d:Math.max(...study.rooms.map(r=>r.z+r.d))});
