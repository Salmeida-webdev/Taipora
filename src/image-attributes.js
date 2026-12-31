import {imageSizes} from './image-sizes.js';
export function imageAttributes(id,sizes='(max-width:600px) 100vw, 40vw'){
 let dim=imageSizes[id],small=imageSizes[id+'-sm'];
 if(!dim)return '';
 let attr='width="'+dim[0]+'" height="'+dim[1]+'" ';
 if(small&&small[0]<dim[0])attr+='srcset="/media/'+id+'-sm.webp '+small[0]+'w, /media/'+id+'.webp '+dim[0]+'w" sizes="'+sizes+'" ';
 if(id.startsWith('team-'))attr+='class="portrait-image" ';
 return attr;
}
