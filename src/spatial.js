// Shared bounds in model coordinates, ordered like the room catalogue.
export const zones=[
 ['fachada',-6,-5.25,6,3.5],['hall',-1.5,-5.25,3,3.5],
 ['estar',-4.5,0,9,7],['jantar',4.5,-5.25,9,3.5],
 ['cozinha',3,-1.75,6,3.5],['suite',3,3.5,6,7],
 ['banheiro',7.5,3.5,3,7],['escritorio',7.5,-1.75,3,3.5],
 ['varanda',-4.5,5.25,9,3.5],['piscina',0,9,16,3]
];
export function planPosition(z){
 const [,x,y,w,h]=z;
 return 'left:'+((x-w/2+9)/18*100)+'%;top:'+((y-h/2+7)/17.5*100)+'%;width:'+(w/18*100)+'%;height:'+(h/17.5*100)+'%';
}
