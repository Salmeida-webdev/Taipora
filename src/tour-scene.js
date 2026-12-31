import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {bounds} from './tour-catalog.js';

export function createProjectScene(host,study,onRoom,onDetail){
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(43,1,.1,180);
 let renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'low-power'})}catch{throw Error('WebGL unavailable')}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 host.replaceChildren(renderer.domElement);renderer.domElement.tabIndex=0;
 renderer.domElement.setAttribute('aria-label',document.documentElement.lang==='en'?'Interactive 3D model':'Modelo 3D interativo');
 scene.background=new THREE.Color('#d6dfdd');
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.listenToKeyEvents(renderer.domElement);controls.maxPolarAngle=Math.PI*.485;controls.minDistance=2;controls.maxDistance=65;
 const hemi=new THREE.HemisphereLight(0xeef3ff,0x81715d,2);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xffe4bc,3);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:.5,far:80});sun.shadow.bias=-.0004;scene.add(sun);
 const {w:W,d:D}=bounds(study),ox=W/2,oz=D/2;
 const materials=[],geometries=[],textures=[];
 const material=(color,roughness=.78,metalness=0)=>{let m=new THREE.MeshStandardMaterial({color,roughness,metalness});materials.push(m);return m};
 const stone=material(study.palette[0]),plaster=material(study.palette[1]),wood=material(study.palette[2]),dark=material('#383934',.5,.15),fabric=material('#b4a995'),plant=material('#526e46'),water=material('#5e9698',.19,.25),glass=material('#9ab5b7',.12,.1);
 glass.transparent=true;glass.opacity=.22;glass.depthWrite=false;
 const feature=material('#ddd1bb'),accent=material(study.style==='cafe'?'#64744c':study.style==='retail'?'#b66b4e':'#a28c72');
 const loader=new THREE.TextureLoader();
 let disposed=false,frame=0,dirty=true,visible=!document.hidden,active=0,mode='free',animation=null;
 function invalidate(){dirty=true;if(!frame&&!disposed&&visible)frame=requestAnimationFrame(loop)}
 const maps=['m-0','m-1','m-2'].map(id=>{let tex=loader.load('/media/'+id+'.webp',invalidate,undefined,()=>{});tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(3,3);textures.push(tex);return tex});
 // Only surfaces whose tint is neutral use the photographic maps.
 const finishMat=material('#ffffff');finishMat.map=maps[0];
 const cube=new THREE.BoxGeometry(1,1,1),sphere=new THREE.SphereGeometry(1,10,8),cylinder=new THREE.CylinderGeometry(1,1,1,20);
 geometries.push(cube,sphere,cylinder);
 function mesh(geo,x,y,z,sx,sy,sz,mat,room){
  let o=new THREE.Mesh(geo,mat);o.position.set(x-ox,y,z-oz);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;
  if(room!==undefined)o.userData.room=room;scene.add(o);return o
 }
 const box=(x,y,z,w,h,d,m,i)=>mesh(cube,x,y,z,w,h,d,m,i);
 const ball=(x,y,z,w,h,d,m,i)=>mesh(sphere,x,y,z,w,h,d,m,i);
 const cyl=(x,y,z,r,h,m,i)=>mesh(cylinder,x,y,z,r,h,r,m,i);
 box(ox,-.38,oz,W+.8,.55,D+.8,stone);
 box(ox,-.72,oz,100,.1,100,material('#a9aa92'));
 const roomMeshes=[];
 function plantPot(x,z,i,scale=1){
  cyl(x,.22*scale,z,.25*scale,.44*scale,stone,i);
  for(let k=0;k<5;k++){let a=k*1.2566;ball(x+Math.cos(a)*.16*scale,.66*scale,z+Math.sin(a)*.16*scale,.14*scale,.43*scale,.14*scale,plant,i)}
 }
 function table(x,z,w,d,i){
  box(x,.77,z,w,.12,d,wood,i);
  for(let dx of [-w*.38,w*.38])for(let dz of [-d*.33,d*.33])box(x+dx,.37,z+dz,.08,.74,.08,dark,i);
 }
 function chair(x,z,i,back=1){
  box(x,.43,z,.55,.12,.55,fabric,i);box(x,.71,z+back*.23,.55,.52,.10,wood,i);
  for(let dx of [-.19,.19])for(let dz of [-.19,.19])box(x+dx,.21,z+dz,.045,.42,.045,dark,i);
 }
 study.rooms.forEach((r,i)=>{
  let {x,z,w,d,type}=r,c=x+w/2,q=z+d/2;
  let floor=box(c,.005,q,w-.025,.10,d-.025,type==='garden'?plant:type==='outdoor'?stone:finishMat,i);
  roomMeshes.push(floor);
  const small=Math.min(w,d),s=Math.min(1,small/3);
  if(type==='living'){
   let sw=Math.min(3.1,w*.55),sd=Math.min(1.1,d*.22);
   box(c,.035,q,w*.65,.025,d*.6,fabric,i);
   box(c,.39,z+d*.27,sw,.62,sd,fabric,i);box(c,.76,z+d*.27-sd*.43,sw,.48,.20,wood,i);
   for(let k=0;k<3;k++)box(c-sw/3+k*sw/3,.72,z+d*.27,sw/3-.05,.18,sd*.86,plaster,i);
   box(c,.32,z+d*.64,sw*.60,.40,.82,stone,i);plantPot(x+w*.86,z+d*.78,i,s);
  }else if(type==='dining'){
   let tw=Math.min(w*.62,3.3),td=Math.min(d*.37,1.5);table(c,q,tw,td,i);
   for(let k=0;k<3;k++){let cx=c+(k-1)*tw*.32;chair(cx,q-td*.72,i,-1);chair(cx,q+td*.72,i,1)}
   cyl(c,2.1,q,.21,.18,dark,i);
  }else if(type==='kitchen'||type==='counter'){
   let len=Math.min(w*.82,4.5),dep=Math.min(.85,d*.28);
   box(c,.43,z+dep*.7,len,.83,dep,wood,i);box(c,.88,z+dep*.7,len+.10,.12,dep+.10,stone,i);
   box(c-len*.22,.95,z+dep*.7,Math.min(.72,len*.28),.025,dep*.63,dark,i);
   cyl(c-len*.22,1.08,z+dep*.4,.035,.28,dark,i);
   if(type==='kitchen'&&d>3.5){box(c,.46,z+d*.68,len*.73,.87,.85,plaster,i);box(c,.92,z+d*.68,len*.76,.10,.92,stone,i)}
   else for(let k=0;k<3;k++)chair(c+(k-1)*.72,z+d*.72,i);
  }else if(type==='bed'){
   let bw=Math.min(2.3,w*.55),bd=Math.min(2.8,d*.65);
   box(c,.25,q,bw,.42,bd,wood,i);box(c,.53,q,bw-.05,.24,bd-.04,fabric,i);
   box(c,.86,q-bd*.46,bw+.18,.85,.15,wood,i);
   for(let k of [-1,1])box(c+k*bw*.25,.71,q-bd*.30,bw*.43,.18,.47,plaster,i);
   box(c,.68,q+bd*.18,bw,.08,bd*.46,accent,i);
  }else if(type==='office'){
   let n=study.style==='office'?Math.min(4,Math.floor(w/2)):1;
   for(let k=0;k<n;k++){let cx=x+w*(k+1)/(n+1);table(cx,q-.25,Math.min(1.6,w/(n+1)),.75,i);box(cx,1.13,q-.48,.53,.34,.045,dark,i);chair(cx,q+.5,i)}
  }else if(type==='bath'){
   box(c,.43,z+d*.28,Math.min(w*.76,2),.8,.85,wood,i);box(c,.86,z+d*.28,Math.min(w*.8,2.1),.12,.91,stone,i);
   cyl(c,1,z+d*.28,.28,.22,plaster,i);box(c,1.6,z+d*.1,Math.min(w*.72,1.8),1.1,.045,glass,i);
   box(x+w*.8,1.15,z+d*.78,.05,2.2,Math.min(1.3,d*.35),glass,i);
  }else if(type==='display'||type==='fitting'){
   let count=study.style==='gallery'?2:3;
   for(let k=0;k<count;k++){
    let cx=x+w*(k+1)/(count+1);box(cx,.42,q,Math.min(1.1,w/(count+1)*.72),.83,.85,stone,i);
    if(study.style==='gallery'){box(cx,1.07,q,.45,.45,.45,accent,i);box(cx,1.55,z+.23,1.1,1.1,.09,wood,i)}
    else {box(cx,1.12,q,.45,.48,.35,accent,i);box(cx,1.25,z+.22,.85,1.7,.12,wood,i)}
   }
   if(study.style==='gallery')cyl(x+w*.8,1.1,z+d*.78,.19,2.2,plaster,i);
  }else if(type==='garden'){
   for(let k=0;k<5;k++)plantPot(x+w*(.18+(k%3)*.32),z+d*(k<3?.25:.75),i,Math.min(2,s*1.45));
   box(c,.07,q,w*.25,.10,d*.86,stone,i);
  }else if(type==='outdoor'){
   table(c,q,Math.min(2.2,w*.4),Math.min(1,d*.45),i);chair(c-1,q,i);chair(c+1,q,i);plantPot(x+w*.88,q,i,s*1.3);
  }else{box(x+w*.15,.55,q,.32,1.1,d*.65,wood,i);plantPot(x+w*.8,q,i,s)}
 });
 // Style-specific details and built-in elements.
 if(study.style==='cafe'){
  let r=study.rooms.find(x=>x.type==='counter');
  if(r){let cx=r.x+r.w*.55,cz=r.z+r.d*.55;
   box(cx,.48,cz,r.w*.75,.92,.65,accent,2);box(cx,.98,cz,r.w*.80,.10,.76,stone,2);
   for(let k=0;k<3;k++){let x=cx+(k-1)*.7;cyl(x,.49,cz+.75,.23,.10,wood,2);cyl(x,.24,cz+.75,.05,.48,dark,2)}
  }
 }
 if(study.style==='gallery'){
  const arc=new THREE.CylinderGeometry(1.8,1.8,2.3,32,1,true,0,Math.PI*.8);geometries.push(arc);
  let curved=mesh(arc,W*.68,1.15,D*.38,1,1,1,plaster,1);curved.material.side=THREE.DoubleSide;
 }
 if(study.style==='retail'||study.style==='office'){
  for(let x=.4;x<W-.3;x+=.35)box(x,1.15,.09,.06,2.2,.11,wood);
 }
 study.rooms.forEach((r,i)=>{
  if(['dining','kitchen','counter'].includes(r.type)){
   let x=r.x+r.w/2,z=r.z+r.d/2;
   cyl(x,2.27,z,.025,.72,dark,i);cyl(x,1.93,z,.22,.12,wood,i);
  }
  if(r.type==='living'||r.type==='bed'){
   let x=r.x+r.w*.24,z=r.z+.12;
   box(x,1.58,z,Math.min(1.15,r.w*.38),.74,.06,wood,i);
   box(x,1.58,z+.04,Math.min(1.03,r.w*.34),.62,.025,accent,i);
  }
 });
 if(study.style==='retail'||study.style==='cafe'){
  const arch=new THREE.TorusGeometry(.65,.055,8,24,Math.PI);geometries.push(arch);
  let n=Math.floor(W/2.1);
  for(let k=0;k<n;k++){
   let x=(k+1)*W/(n+1);
   mesh(arch,x,1.60,D+.015,1,1,1,wood);
   box(x-.65,.79,D+.015,.08,1.6,.08,wood);box(x+.65,.79,D+.015,.08,1.6,.08,wood);
  }
 }
 if(study.style==='office'){
  study.rooms.filter(r=>r.type==='dining'||r.type==='office').forEach(r=>{
   box(r.x+r.w*.5,1.18,r.z,r.w*.88,2.3,.035,glass);
   for(let x=r.x+.25;x<r.x+r.w;x+=1.4)box(x,1.18,r.z,.045,2.3,.05,dark);
  });
 }
 if(study.style==='coastal'){
  box(ox,-.20,D+1.1,W+1.6,.17,2,water);
  for(let x=.3;x<W;x+=1.25)box(x,-.02,D+.22,1.15,.07,.55,wood);
 }
 if(study.style==='loft'){
  box(W*.25,1.45,D*.75,W*.48,.15,D*.47,wood);
  for(let k=0;k<8;k++)box(W*.50,.09+k*.18,D*.96-k*.23,.85,.12,.28,dark);
 }
 // Perimeter glazing and solid walls use each study's actual footprint.
 let wallH=2.65;
 box(ox,wallH/2,0,W,wallH,.14,plaster);
 box(0,wallH/2,oz,.14,wallH,D,plaster);
 box(W,wallH/2,oz,.055,wallH,D,glass);
 box(ox,wallH/2,D,W,wallH,.055,glass);
 for(let x=0;x<=W;x+=2.3)box(x,wallH/2,D,.065,wallH,.07,dark);
 for(let z=0;z<=D;z+=2.3)box(W,wallH/2,z,.07,wallH,.065,dark);
 // Partial partitions preserve sightlines into the adjacent rooms.
 study.rooms.forEach((r,i)=>{
  if(r.type==='garden'||r.type==='outdoor')return;
  if(r.z>0&&['bed','bath','office','fitting'].includes(r.type)){
   box(r.x+r.w*.25,1.16,r.z,r.w*.50,2.32,.12,plaster);
   box(r.x+r.w*.80,1.16,r.z,r.w*.35,2.32,.12,plaster);
  }
 });
 if(study.style==='country'||study.style==='loft'){
  for(let x=1;x<W;x+=3.5)box(x,2.6,oz,.16,.18,D,wood);
 }
 if(study.style==='pavilion'||study.style==='coastal'||study.style==='courtyard'){
  for(let z=1;z<D;z+=3)box(.1,1.32,z,.17,2.65,.17,wood);
 }
 const roofs=[];
 if(study.style==='country'||study.style==='loft'){
  let angle=.22,span=W/2/Math.cos(angle);
  let left=box(W*.25,3.25,oz,span+.24,.16,D+.35,stone);left.rotation.z=angle;roofs.push(left);
  let right=box(W*.75,3.25,oz,span+.24,.16,D+.35,stone);right.rotation.z=-angle;roofs.push(right);
 }else if(study.style==='courtyard'||study.style==='pavilion'||study.style==='coastal'){
  study.rooms.filter(r=>!['garden','outdoor'].includes(r.type)).forEach(r=>roofs.push(box(r.x+r.w/2,2.82,r.z+r.d/2,r.w+.08,.16,r.d+.08,stone)));
 }else roofs.push(box(ox,2.82,oz,W+.3,.18,D+.3,stone));
 roofs.forEach(r=>r.visible=false);
 const interiorLights=[];
 study.rooms.filter(r=>!['garden','outdoor','hall'].includes(r.type)).slice(0,4).forEach(r=>{
  let l=new THREE.PointLight(0xffbf77,0,9,2);l.position.set(r.x+r.w/2-ox,2.35,r.z+r.d/2-oz);scene.add(l);interiorLights.push(l);
 });

 const overlay=document.createElement('div');overlay.className='project-markers';host.append(overlay);
 let markers=[];
 function mark(i){
  overlay.replaceChildren();markers=[];let r=study.rooms[i];
  for(let k=0;k<2;k++){
   let b=document.createElement('button');b.type='button';b.className='scene-marker';b.textContent=String(k+1);
   b.setAttribute('aria-label',(document.documentElement.lang==='en'?'Detail ':'Detalhe ')+(k+1));
   b.onclick=()=>onDetail(i,k);overlay.append(b);markers.push({b,pos:new THREE.Vector3(r.x+r.w*(k?.72:.3)-ox,1.05,r.z+r.d*(k?.35:.62)-oz)});
  }
 }
 function position(i,view='room'){
  if(!study.rooms[i])return;active=i;mode=view;let r=study.rooms[i],target=new THREE.Vector3(r.x+r.w/2-ox,.65,r.z+r.d/2-oz);
  let dist=Math.max(r.w,r.d)*.85+2,pos;
  if(view==='overview'||view==='top'){
   target.set(0,.1,0);pos=view==='top'?new THREE.Vector3(0,Math.max(W,D)*1.55,.01):new THREE.Vector3(W*1.0,Math.max(W,D)*1.02,D*1.12);
  }else if(view==='detail'){pos=target.clone().add(new THREE.Vector3(dist*.52,1.65,dist*.52))}
  else pos=target.clone().add(new THREE.Vector3(dist*.70,dist*.68,dist*.75));
  controls.maxPolarAngle=view==='top'?Math.PI*.15:Math.PI*.485;
  let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('reduce-motion');
  if(reduced){camera.position.copy(pos);controls.target.copy(target);controls.update();animation=null}
  else animation={from:camera.position.clone(),to:pos,ft:controls.target.clone(),tt:target,start:performance.now()};
  mark(i);invalidate();
 }
 function lighting(n){
  let options=[[0xffe8c6,3,[-9,15,5]],[0xffe4ac,3.4,[9,13,3]],[0xffa05a,2.6,[-12,6,-3]],[0x99add9,.45,[4,8,5]],[0xb8b7a7,.9,[0,12,0]]];
  let v=options[n]||options[0];sun.color.setHex(v[0]);sun.intensity=v[1];sun.position.set(...v[2]);hemi.intensity=Number(n)===3?.75:1.9;scene.background.set(Number(n)===3?'#283348':'#d6dfdd');interiorLights.forEach(l=>l.intensity=Number(n)===3?20:Number(n)===4?7:Number(n)===2?4:0);invalidate()
 }
 function finish(n){finishMat.map=maps[Number(n)]||maps[0];finishMat.needsUpdate=true;invalidate()}
 function compare(){
  let old=finishMat.map,a,b;
  try{finishMat.map=maps[0];finishMat.needsUpdate=true;renderer.render(scene,camera);a=renderer.domElement.toDataURL('image/png');
   finishMat.map=maps[1];finishMat.needsUpdate=true;renderer.render(scene,camera);b=renderer.domElement.toDataURL('image/png');
  }finally{finishMat.map=old;finishMat.needsUpdate=true;invalidate()}return [a,b]
 }
 function roofToggle(on){roofs.forEach(r=>r.visible=!!on);invalidate()}
 function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();invalidate()}
 const ro=new ResizeObserver(resize);ro.observe(host);
 const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();let down;
 renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];animation=null});
 renderer.domElement.addEventListener('pointerup',e=>{
  if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;
  let r=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);
  let hit=ray.intersectObjects(roomMeshes)[0];if(hit)onRoom(hit.object.userData.room)
 });
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();host.dispatchEvent(new Event('project-scene-lost'))},{once:true});
 controls.addEventListener('change',invalidate);
 function loop(t){
  frame=0;if(disposed||!visible)return;
  if(animation){let k=Math.min(1,(t-animation.start)/600);k=k*k*(3-2*k);camera.position.lerpVectors(animation.from,animation.to,k);camera.position.y+=Math.sin(k*Math.PI)*3;controls.target.lerpVectors(animation.ft,animation.tt,k);if(k>=1)animation=null;dirty=true}
  controls.update();
  if(dirty){renderer.render(scene,camera);for(let {b,pos} of markers){let v=pos.clone().project(camera);b.hidden=v.z>1||v.z< -1||Math.abs(v.x)>.95||Math.abs(v.y)>.92;b.style.left=(v.x+1)*50+'%';b.style.top=(1-v.y)*50+'%'}dirty=false}
  if(animation&&!frame)frame=requestAnimationFrame(loop)
 }
 function visibility(){visible=!document.hidden;if(visible)invalidate();else if(frame){cancelAnimationFrame(frame);frame=0}}
 document.addEventListener('visibilitychange',visibility);
 camera.position.set(W*1.0,Math.max(W,D)*1.02,D*1.12);controls.target.set(0,0,0);controls.update();resize();lighting(0);mark(0);invalidate();
 return {position,lighting,finish,compare,roofToggle,dispose(){disposed=true;if(frame)cancelAnimationFrame(frame);ro.disconnect();document.removeEventListener('visibilitychange',visibility);controls.dispose();geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();overlay.remove()}};
}
