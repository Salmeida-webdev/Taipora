import './unpack-assets.mjs';
import {build} from 'esbuild';
import {mkdir,readFile,writeFile,cp,readdir,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
await rm('dist',{recursive:true,force:true});await mkdir('dist',{recursive:true});await mkdir('.generated',{recursive:true});
const map={};
async function add(url,file,type){map[url]={type,data:(await readFile(file)).toString('base64')}}
for(let f of (await readdir('assets')).sort())await add('/media/'+f,'assets/'+f,f.endsWith('.glb')?'model/gltf-binary':f.endsWith('.png')?'image/png':'image/webp');
await add('/fonts/anybody.woff2','node_modules/@fontsource-variable/anybody/files/anybody-latin-wght-normal.woff2','font/woff2');
await add('/fonts/public.woff2','node_modules/@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2','font/woff2');
await add('/style.css','src/style.css','text/css; charset=utf-8');
for(let [entry,url] of [['src/client.js','/client.js'],['src/home-motion.js','/home-motion.js'],['src/scene.js','/scene.js'],['src/tour-scene.js','/project-scene.js'],['src/tour-client.js','/tour-client.js'],['scripts/pdf-entry.js','/pdf.js']]){
 const b=await build({entryPoints:[entry],bundle:true,external:['/home-motion.js','/pdf.js','/scene.js','/project-scene.js','/tour-client.js'],format:'esm',platform:'browser',target:'es2022',minify:true,write:false});
 map[url]={type:'text/javascript; charset=utf-8',data:Buffer.from(b.outputFiles[0].contents).toString('base64')};
}
// The hash covers every asset, including CSS and client code, before URL rewriting.
const hash=createHash('sha256');
for(const key of Object.keys(map).sort())hash.update(key).update(map[key].data);
const version=hash.digest('hex').slice(0,20),prefix='/v/'+version;
for(const entry of Object.values(map)){
 if(!/^(text\/css|text\/javascript)/.test(entry.type))continue;
 let source=Buffer.from(entry.data,'base64').toString('utf8');
 for(const path of ['/media/','/fonts/','/home-motion.js','/scene.js','/project-scene.js','/tour-client.js','/pdf.js'])
  source=source.replaceAll(path,prefix+path);
 entry.data=Buffer.from(source).toString('base64');
}
await writeFile('.generated/assets.js','export const assetVersion='+JSON.stringify(version)+';export const assets='+JSON.stringify(map)+';');
await build({entryPoints:['src/worker.js'],bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,outfile:'dist/index.js'});
await cp('drizzle','dist/drizzle',{recursive:true});
console.log('Built worker with '+Object.keys(map).length+' assets, version '+version+'.');
