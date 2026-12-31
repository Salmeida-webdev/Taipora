import {zones} from './spatial.js';
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
export function createScene(host, onHit){
 const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(48,1,.1,120);
 let renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});}catch(e){throw new Error('WebGL unavailable');}
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 host.replaceChildren(renderer.domElement);renderer.domElement.setAttribute('aria-label','Interactive architectural model');renderer.domElement.tabIndex=0;
 scene.background=new THREE.Color('#c2d1d4');
 const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.48;controls.minDistance=2;controls.maxDistance=45;
 const hemi=new THREE.HemisphereLight(0xe8f1ff,0x736150,2.1);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xffe4b7,3);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:65});sun.shadow.bias=-.0005;scene.add(sun);
 const warm=new THREE.PointLight(0xffa34f,0,25);warm.position.set(0,3,0);scene.add(warm);
 const textureCanvas=document.createElement('canvas');textureCanvas.width=textureCanvas.height=128;const ctx=textureCanvas.getContext('2d');let seed=11;
 function rand(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
 ctx.fillStyle='#c8b59a';ctx.fillRect(0,0,128,128);
 for(let i=0;i<2200;i++){let v=120+Math.floor(rand()*90);ctx.fillStyle='rgba('+v+','+(v-12)+','+(v-24)+',.25)';ctx.fillRect(rand()*128,rand()*128,rand()*16+.5,rand()*2+.5);}
 const tex=new THREE.CanvasTexture(textureCanvas);tex.colorSpace=THREE.SRGBColorSpace;tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat.set(3,3);
 const mat=(c,r=.8,metal=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:metal});
 const floor=new THREE.MeshStandardMaterial({color:0xf3e2c7,map:tex,roughness:.8});
 const wall=mat(0xd9cdb9), concrete=mat(0x8f887a),wood=mat(0x81553c),fabric=mat(0xb5aa96),dark=mat(0x353a35),green=mat(0x536842),water=mat(0x55949a,.22,.25),glass=new THREE.MeshPhysicalMaterial({color:0x9bb5bc,transparent:true,opacity:.23,roughness:.15,metalness:.15,depthWrite:false});
 const counter=mat(0xd9cdb9,.65),surfaces={};const floors=[],hits=[],partitions=[];
 function box(x,y,z,w,h,d,m,id){let o=new THREE.Mesh((id&&h<1.2&&w<6?new RoundedBoxGeometry(w,h,d,2,Math.min(.055,h/4,d/4)):new THREE.BoxGeometry(w,h,d)),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;if(id){o.userData.room=id;hits.push(o)}if(!id&&h>1.5&&Math.min(w,d)<.3)partitions.push(o);scene.add(o);return o;}
 function surface(id,x,y,z,w,h,d,m){let material=m.clone();surfaces[id]=material;return box(x,y,z,w,h,d,material,id);}
 function cyl(x,y,z,r,h,m,id){let o=new THREE.Mesh(new THREE.CylinderGeometry(r*.85,r,h,14),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;if(id){o.userData.room=id;hits.push(o)}scene.add(o);return o;}
 const areas=[
 ['fachada',-6,-5.25,6,3.5],['hall',-1.5,-5.25,3,3.5],['estar',-4.5,0,9,7],['jantar',4.5,-5.25,9,3.5],
 ['cozinha',3,-1.75,6,3.5],['suite',3,3.5,6,7],['banheiro',7.5,3.5,3,7],['escritorio',7.5,-1.75,3,3.5],
 ['varanda',-4.5,5.25,9,3.5],['piscina',0,9,16,3]
 ];
 box(0,-.38,1,21,.5,21,concrete);
 for(const [id,x,z,w,d] of areas){let o=box(x,-.04,z,w-.035,.12,d-.035,id==='piscina'?water:floor,id);floors.push(o);}
 // Perimeter walls and low partitions keep the spatial model legible from above.
 box(4.5,1.35,-7,9,2.7,.16,wall);box(-4.5,1.35,-7,9,2.7,.03,glass);box(-9,1.35,-2, .18,2.7,10,concrete);
 box(9,1.35,-.1,.18,2.7,14,wall);
 box(0,.18,7,18,.36,.12,concrete);
 box(-.1,1.25,2.8,.15,2.5,4.4,wall);box(6,1.25,3.5,.14,2.5,7,wall);
 box(6,1.25,-1.75,.14,2.5,3.5,wall);box(1.5,1.25,-3.5,3,2.5,.14,wall);
 box(-5.7,2.8,-5.3,6.5,.18,3.7,concrete);
 for(let i=0;i<12;i++)box(-8.7+i*.5,1.35,-6.75,.08,2.65,.12,wood);
 for(let i=0;i<4;i++)box(-8.6+i*2.2,1.3,1.4,.055,2.6,.055,dark);
 box(-5.3,1.3,1.4,6.6,2.55,.02,glass);
 // Living room sofa, rug, coffee table and side tables.
 box(-5,.015,-.1,5.6,.035,3.2,fabric,'estar');box(-5,.36,-1.3,4,.55,1.05,fabric,'estar');
 box(-5,.72,-1.76,4,.48,.24,fabric,'estar');box(-7,.48,-1.25,.22,.64,1.1,fabric,'estar');box(-3,.48,-1.25,.22,.64,1.1,fabric,'estar');
 for(let i=0;i<3;i++)box(-6.25+i*1.25,.66,-1.25,1.15,.16,.85,wall,'estar');
 surface('estar',-5,.31,.35,2,.35,.9,wood);cyl(-7.8,.28,-.5,.38,.55,wood,'estar');
 // Joinery seams, handles and furniture supports.
 for(let x of [-6.7,-5.3,-3.6])for(let z of [-1.65,-.85])box(x,.13,z,.09,.25,.09,dark,'estar');
 for(let x of [-5.75,-4.25])for(let z of [.05,.65])box(x,.14,z,.08,.28,.08,dark,'estar');
 // Dining and kitchen.
 box(4.5,.78,-5.2,3,.16,1.45,wood,'jantar');
 const chairFallback=[];
 for(let i=0;i<3;i++)for(let z of [-6.1,-4.3]){
  chairFallback.push(box(3.5+i,.42,z,.55,.12,.55,fabric,'jantar'),box(3.5+i,.72,z+(z<-5?-.22:.22),.55,.52,.1,wood,'jantar'));
  for(let dx of [-.18,.18])chairFallback.push(box(3.5+i+dx,.2,z,.04,.4,.04,dark,'jantar'));
 }
 // Replace the fallback chairs with the compact Blender-authored glTF asset.
 new GLTFLoader().load('/media/cadeira-jantar.glb',gltf=>{
  if(disposed){gltf.scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});return}
  let source=gltf.scene,oldMaterials=new Set();
  source.traverse(o=>{if(o.isMesh){oldMaterials.add(o.material);o.material=o.name.startsWith('Estofado')?fabric:wood;o.castShadow=true;o.receiveShadow=true}});
  oldMaterials.forEach(m=>m?.dispose());
  for(let i=0;i<3;i++)for(let z of [-6.1,-4.3]){
   let chair=source.clone(true);chair.position.set(3.5+i,0,z);chair.rotation.y=z<-5?0:Math.PI;
   chair.traverse(o=>{if(o.isMesh){o.userData.room='jantar';hits.push(o)}});scene.add(chair);
  }
  for(let o of chairFallback){scene.remove(o);o.geometry.dispose();let i=hits.indexOf(o);if(i>=0)hits.splice(i,1)}
  invalidate();
 },undefined,()=>{});
 box(3,.42,-2.9,5,.84,.7,wood,'cozinha');box(3,.9,-2.9,5.1,.12,.75,counter,'cozinha');surface('cozinha',3,.47,-1,3,.94,.85,counter);
 // Cabinet fronts, recessed pulls, sink and induction surface.
 for(let x of [1.1,2.1,3.1,4.1,5.1]){
  box(x,.42,-2.53,.96,.73,.035,wood,'cozinha');
  box(x,.72,-2.50,.48,.025,.035,dark,'cozinha');
 }
 box(2.2,.96,-2.88,.8,.025,.49,dark,'cozinha');
 box(2.22,1.12,-3.08,.045,.34,.045,dark,'cozinha');
 box(2.22,1.28,-2.99,.045,.045,.23,dark,'cozinha');
 box(4.2,.97,-2.88,.86,.025,.52,dark,'cozinha');
 for(let x of [3.9,4.4])for(let z of [-3.02,-2.77])cyl(x,.993,z,.09,.009,concrete,'cozinha');

 box(3,.3,3.8,2.4,.55,2.7,wood,'suite');box(3,.65,3.8,2.3,.35,2.5,fabric,'suite');surface('suite',3,.85,4.6,1.8,.2,.7,wall);
 surface('banheiro',7.5,.32,3.4,1.6,.64,1.9,wall);cyl(7.5,.73,3.5,.42,.2,wall,'banheiro');
 // Bedding, basin fittings and vertical joinery.
 box(3,.87,3.35,2.18,.09,1.65,wall,'suite');
 for(let x of [2.45,3.55])box(x,.96,4.55,.85,.17,.48,fabric,'suite');
 box(7.5,.87,4.05,.045,.33,.045,dark,'banheiro');
 box(7.5,1.03,3.95,.045,.045,.24,dark,'banheiro');
 box(7.5,.76,-2.2,1.9,.14,.8,wood,'escritorio');box(7.5,.42,-1.3,.55,.65,.55,fabric,'escritorio');
 surface('varanda',-4.6,.72,5.3,2.5,.15,1.1,wood);
 for(let [x,z] of [[-8,4],[-7,6],[-1,6],[8,8.3],[-8,8.3],[-6,-5.4]]){cyl(x,.25,z,.35,.5,concrete);for(let j=0;j<5;j++){let o=new THREE.Mesh(new THREE.SphereGeometry(.32,8,6),green);o.scale.set(.7,2.3,.7);o.position.set(x+Math.cos(j*1.26)*.2,.85,z+Math.sin(j*1.26)*.2);scene.add(o);}}
 for(let i=0;i<12;i++){let x=-8+i*1.5;box(x,.025,7.55,1.3,.09,.7,wall,'piscina');}
 surface('piscina',0,.05,7.35,5,.12,.65,wall);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(100,100),mat(0xb7b29d));ground.rotation.x=-Math.PI/2;ground.position.y=-.65;ground.receiveShadow=true;scene.add(ground);
 // Shared photographic surface maps are loaded only with the 3D experience.
 const loader=new THREE.TextureLoader(),maps=[];
 function mapFile(file,materials){
  let map=loader.load('/media/'+file+'.webp',()=>invalidate());map.colorSpace=THREE.SRGBColorSpace;map.wrapS=map.wrapT=THREE.RepeatWrapping;map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
  maps.push(map);for(let m of materials){m.map=map;m.color.set(0xffffff);m.needsUpdate=true;}return map;
 }
 const stoneMap=mapFile('m-0',[floor,wall,counter]),woodMap=mapFile('m-1',[wood]),concreteMap=mapFile('m-2',[concrete]),fabricMap=mapFile('m-5',[fabric]);
 const finishMaps=[stoneMap,woodMap,concreteMap];
 const originals=Object.fromEntries(Object.entries({floor,joinery:wood,counter,wall}).map(([k,m])=>[k,{map:m.map,color:m.color.clone(),roughness:m.roughness}]));
 const surfacePresets={
  floor:[[woodMap,0xffffff,.7],[stoneMap,0xf2ece1,.35],[concreteMap,0xffffff,.8],[stoneMap,0xffffff,.65]],
  joinery:[[woodMap,0xffffff,.65],[woodMap,0x796052,.65],[woodMap,0xd1ac83,.75],[woodMap,0xffffff,.95],[woodMap,0xffffff,.3]],
  counter:[[stoneMap,0xffffff,.5],[concreteMap,0x69625a,.5],[stoneMap,0xf5eee3,.25],[concreteMap,0xaca8a0,.45],[concreteMap,0xe6e2db,.65]],
  wall:[[null,0xded5c4,.85],[concreteMap,0xd4c4ab,.9],[stoneMap,0xffffff,.8],[concreteMap,0xffffff,.85],[woodMap,0xffffff,.65]]
 };
 function surfaceFinish(kind,index){
  let material={floor,joinery:wood,counter,wall}[kind];if(!material)return;
  let preset=Number(index)===0?null:surfacePresets[kind]?.[Number(index)-1],original=originals[kind];if(Number(index)!==0&&!preset)return;
  function apply(m){m.map=preset?preset[0]:original.map;m.color.copy(original.color);if(preset)m.color.setHex(preset[1]);m.roughness=preset?preset[2]:original.roughness;m.needsUpdate=true}
  apply(material);if(kind==='counter'&&surfaces.cozinha)apply(surfaces.cozinha);invalidate();
 }
 function clearSight(){
  for(let p of partitions)p.visible=true;
  let direction=controls.target.clone().sub(camera.position),distance=direction.length();direction.normalize();
  ray.set(camera.position,direction);
  for(let hit of ray.intersectObjects(partitions))if(hit.distance<distance-.4)hit.object.visible=false;
 }
 let active='fachada',mode='free',frame=0,anim=null,disposed=false,dirty=true,visible=true;
 const overlay=document.createElement('div');overlay.className='scene-markers';host.append(overlay);
 const points=[];
 function markers(id){
  overlay.replaceChildren();points.length=0;
  let a=zones.find(z=>z[0]===id);if(!a)return;
  for(let i=0;i<2;i++){
   let button=document.createElement('button');button.className='scene-marker';button.textContent=String(i+1);button.type='button';
   button.setAttribute('aria-label',(document.documentElement.lang==='en'?'Detail ':'Detalhe ')+(i+1));
   button.onclick=()=>host.dispatchEvent(new CustomEvent('scene-detail',{detail:{room:id,index:i},bubbles:true}));
   overlay.append(button);points.push({button,pos:new THREE.Vector3(a[1]+(i?1:-1)*a[3]*.22,1.15,a[2]+(i?-1:1)*a[4]*.18)});
  }
 }
 function position(id,view='free'){
  let previous=active;active=id;mode=view;let a=zones.find(x=>x[0]===id)||zones[0];
  let target=new THREE.Vector3(a[1],.65,a[2]);
  let distance=Math.max(a[3],a[4])*.72+1.5;
  let pos=view==='top'?new THREE.Vector3(0,28,9):new THREE.Vector3(a[1]+distance*.7,view==='detail'?2.1:distance*.72,a[2]+distance*.75);
  if(view==='top'){target.set(0,0,1);controls.maxPolarAngle=.32}else controls.maxPolarAngle=Math.PI*.48;
  // Lift the camera above partitions during transitions between rooms.
  let reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('reduce-motion');
  if(reduced){camera.position.copy(pos);controls.target.copy(target);controls.update();anim=null}
  else anim={from:camera.position.clone(),to:pos,ft:controls.target.clone(),tt:target,start:performance.now(),lift:previous!==id&&view!=='top'};
  markers(id);invalidate();
 }
 camera.position.set(14,12,19);controls.target.set(0,0,1);controls.update();
 function lighting(n){let v=[[0xffe9c7,3.1,[-9,13,5],0],[0xffe2a8,3.4,[8,12,3],0],[0xff9b51,2.8,[-12,6,-3],12],[0x839dd5,.35,[4,8,5],38],[0xb8b7a7,.8,[0,12,0],14]][Number(n)]||[0xffe9c7,3.1,[-9,13,5],0];sun.color.setHex(v[0]);sun.intensity=v[1];sun.position.set(...v[2]);warm.intensity=v[3];hemi.intensity=Number(n)===3?.7:1.8;scene.background.set(Number(n)===3?'#293343':'#c2d1d4');invalidate();}
 function finish(n){let m=surfaces[active]||surfaces.cozinha;m.map=finishMaps[Number(n)]||stoneMap;m.color.set(0xffffff);m.needsUpdate=true;invalidate();}
 function resize(){let w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();invalidate();}
 const ro=new ResizeObserver(resize);ro.observe(host);
 const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();let down;
 function pd(e){down=[e.clientX,e.clientY];anim=null}
 function pu(e){if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;let r=renderer.domElement.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(mouse,camera);let hit=ray.intersectObjects(hits)[0];if(hit)onHit(hit.object.userData.room);}
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();host.dispatchEvent(new Event('scene-lost'))},{once:true});
 renderer.domElement.addEventListener('pointerdown',pd);renderer.domElement.addEventListener('pointerup',pu);
 function invalidate(){dirty=true;if(!frame&&!disposed&&visible)frame=requestAnimationFrame(loop);}
 function loop(t){frame=0;if(disposed||!visible)return;
  if(anim){let k=Math.min(1,(t-anim.start)/650);k=k*k*(3-2*k);camera.position.lerpVectors(anim.from,anim.to,k);if(anim.lift)camera.position.y+=Math.sin(k*Math.PI)*5;controls.target.lerpVectors(anim.ft,anim.tt,k);if(k>=1)anim=null;dirty=true;}
  controls.update();
  if(dirty){
   clearSight();renderer.render(scene,camera);
   for(let p of points){let v=p.pos.clone().project(camera);p.button.hidden=v.z>1||v.z< -1||Math.abs(v.x)>.95||Math.abs(v.y)>.9;p.button.style.left=(v.x+1)*50+'%';p.button.style.top=(1-v.y)*50+'%';}
   dirty=false;
  }
  if(anim&&!frame)frame=requestAnimationFrame(loop);
 }
 controls.addEventListener('change',invalidate);
 function visibility(){visible=!document.hidden;if(visible)invalidate();else if(frame){cancelAnimationFrame(frame);frame=0}}
 document.addEventListener('visibilitychange',visibility);
 function compare(view=0){
  let zi=[4,2,5,6,8,9][Number(view)]??4,zone=zones[zi],m=surfaces[zone[0]],old=m.color.clone(),oldMap=m.map,a,b,cam=camera.clone();
  cam.position.set(zone[1]+Math.max(3,zone[3]*.65),3.6,zone[2]+Math.max(3,zone[4]*.65));cam.lookAt(zone[1],.6,zone[2]);cam.updateMatrixWorld();
  try{m.color.set(0xffffff);m.map=stoneMap;m.needsUpdate=true;renderer.render(scene,cam);a=renderer.domElement.toDataURL('image/png');m.map=woodMap;m.needsUpdate=true;renderer.render(scene,cam);b=renderer.domElement.toDataURL('image/png');}finally{m.color.copy(old);m.map=oldMap;m.needsUpdate=true;invalidate()}return [a,b];
 }
 resize();markers(active);
 return {position,lighting,finish,surfaceFinish,compare,dispose(){disposed=true;if(frame)cancelAnimationFrame(frame);ro.disconnect();document.removeEventListener('visibilitychange',visibility);controls.dispose();scene.traverse(o=>{if(o.geometry)o.geometry.dispose()});[floor,wall,concrete,wood,fabric,dark,green,water,glass,counter,...Object.values(surfaces)].forEach(m=>m.dispose());tex.dispose();maps.forEach(m=>m.dispose());renderer.dispose();overlay.remove();}};
}
