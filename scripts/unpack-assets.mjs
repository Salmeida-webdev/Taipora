import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
const manifest=JSON.parse(await readFile('asset-packs/manifest.json','utf8'));
let missing=false;
for(const entry of manifest.entries){try{await access(entry.path)}catch{missing=true;break}}
if(missing){
 const archive=Buffer.concat(await Promise.all(manifest.parts.map(p=>readFile('asset-packs/'+p))));
 if(sha(archive)!==manifest.sha256)throw Error('Asset archive checksum mismatch');
 const tar=gunzipSync(archive),expected=new Map(manifest.entries.map(e=>[e.path,e.sha256]));
 await mkdir('assets',{recursive:true});
 for(let i=0;i+512<=tar.length;){
  const header=tar.subarray(i,i+512);if(!header[0])break;
  const name=header.subarray(0,100).toString().replace(/\0.*$/s,''),size=parseInt(header.subarray(124,136).toString().replace(/\0.*$/s,'').trim(),8);
  if(!/^assets\/[a-zA-Z0-9_.-]+$/.test(name)||!expected.has(name)||!Number.isSafeInteger(size)||size<0)throw Error('Invalid archive entry');
  const data=tar.subarray(i+512,i+512+size);if(data.length!==size||sha(data)!==expected.get(name))throw Error('Asset checksum mismatch: '+name);
  await writeFile(name,data);expected.delete(name);i+=512+Math.ceil(size/512)*512;
 }
 if(expected.size)throw Error('Incomplete asset archive');
}
