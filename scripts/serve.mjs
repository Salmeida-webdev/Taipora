import http from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../dist/index.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_initial.sql','utf8').replaceAll('--> statement-breakpoint',''));
const DB={prepare(sql){return{bind(...args){return{async run(){return db.prepare(sql).run(...args)}}}}}};
http.createServer(async(req,res)=>{try{
 let chunks=[];for await(let c of req)chunks.push(c);let body=Buffer.concat(chunks);
 let r=await worker.fetch(new Request('http://'+req.headers.host+req.url,{method:req.method,headers:req.headers,...(body.length?{body}: {})}),{DB});
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()));
}catch(e){res.writeHead(500);res.end(String(e))}}).listen(4173,'0.0.0.0',()=>console.log('Taipora http://localhost:4173'));
