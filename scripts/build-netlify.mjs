import {build} from 'esbuild';
import {mkdir,writeFile,rm} from 'node:fs/promises';
import {assets,assetVersion} from '../.generated/assets.js';
import {dirname,join} from 'node:path';
await rm('dist-netlify',{recursive:true,force:true});
await mkdir('dist-netlify',{recursive:true});
for(const [path,asset] of Object.entries(assets)){
 for(const target of [path,'/v/'+assetVersion+path]){
  const file=join('dist-netlify',target);
  await mkdir(dirname(file),{recursive:true});
  await writeFile(file,Buffer.from(asset.data,'base64'));
 }
}
// The server renders the same pages. Binary assets are served by Netlify's CDN.
await build({entryPoints:['src/worker.js'],bundle:true,format:'esm',platform:'node',target:'node24',minify:true,outfile:'.generated/netlify-worker.mjs',plugins:[{name:'cdn-assets',setup(b){
 b.onResolve({filter:/\.generated\/assets\.js$/},()=>({path:'assets',namespace:'cdn'}));
 b.onLoad({filter:/.*/,namespace:'cdn'},()=>({contents:'export const assets={};export const assetVersion='+JSON.stringify(assetVersion)+';',loader:'js'}));
}}]});
await writeFile('dist-netlify/_headers','/v/*\n  Cache-Control: public, max-age=31536000, immutable\n  X-Content-Type-Options: nosniff\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n');
console.log('Netlify CDN and server prepared, version '+assetVersion);
