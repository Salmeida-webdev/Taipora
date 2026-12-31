import {readdir,readFile,writeFile,rm,mkdir} from 'node:fs/promises';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
let entries=[],chunks=[];
for(const name of (await readdir('assets')).sort()){
 const data=await readFile('assets/'+name),header=Buffer.alloc(512),path='assets/'+name;
 if(Buffer.byteLength(path)>100||!/^assets\/[a-zA-Z0-9_.-]+$/.test(path))throw Error('Invalid asset name: '+path);
 header.write(path,0,100);header.write('0000644\0',100);header.write('0000000\0',108);header.write('0000000\0',116);
 header.write(data.length.toString(8).padStart(11,'0')+'\0',124);header.write('00000000000\0',136);
 header.fill(32,148,156);header.write('0',156);header.write('ustar\0',257);header.write('00',263);
 let sum=header.reduce((a,b)=>a+b,0);header.write(sum.toString(8).padStart(6,'0')+'\0 ',148);
 chunks.push(header,data,Buffer.alloc((512-data.length%512)%512));entries.push({path,sha256:sha(data)});
}
chunks.push(Buffer.alloc(1024));const archive=gzipSync(Buffer.concat(chunks),{level:9});
await rm('asset-packs',{recursive:true,force:true});await mkdir('asset-packs');
let parts=[];
for(let i=0;i<archive.length;i+=1800000){
 let name='taipora.tar.gz.part-'+String(parts.length).padStart(2,'0');parts.push(name);await writeFile('asset-packs/'+name,archive.subarray(i,i+1800000));
}
await writeFile('asset-packs/manifest.json',JSON.stringify({sha256:sha(archive),parts,entries},null,2)+'\n');
console.log('Packed '+entries.length+' assets in '+parts.length+' parts.');
