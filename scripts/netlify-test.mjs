import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {access} from 'node:fs/promises';
import site from '../netlify/functions/site.mjs';
import events from '../cloudflare/events.js';
import {assetVersion} from '../.generated/assets.js';
const db=new DatabaseSync(':memory:');
db.exec("CREATE TABLE conversion_events(id TEXT PRIMARY KEY, created_at TEXT DEFAULT (datetime('now')),event TEXT NOT NULL,subject TEXT)");
const env={DB:{prepare(sql){return{bind(...args){return{async run(){return db.prepare(sql).run(...args)}}}}}},LIMITER:{async limit(){return{success:true}}}};
for(const path of ['/','/projetos','/visitas','/briefing','/privacidade']){
 const response=await site(new Request('https://taipora.netlify.app'+path));
 assert.equal(response.status,200,path);
 const csp=response.headers.get('content-security-policy'),html=await response.text();
 assert.match(csp,/strict-dynamic/);
 const nonce=csp.match(/nonce-([^']+)/)[1];
 for(const tag of html.matchAll(/<script[^>]*>/g))assert.ok(tag[0].includes('nonce="'+nonce+'"'),tag[0]);
 assert.ok(html.includes('/v/'+assetVersion+'/'));
}
for(const file of ['style.css','client.js','media/hero.webp','fonts/anybody.woff2'])
 await access('dist-netlify/v/'+assetVersion+'/'+file);
const cfUrl='https://taipora-events.treinador-jhonysmariani-941.workers.dev/api/events';
const realFetch=globalThis.fetch;
globalThis.fetch=async(url,init)=>{assert.equal(url,cfUrl);return events.fetch(new Request(url,init),env)};
const post=(origin,data)=>site(new Request('https://taipora.netlify.app/api/events',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(data)}));
assert.equal((await post('https://evil.test',{event:'tour_started',subject:''})).status,403);
assert.equal((await post('https://taipora.netlify.app',{event:'tour_started',subject:''})).status,200);
assert.equal((await post('https://taipora.netlify.app',{event:'bad',subject:''})).status,400);
assert.equal(db.prepare('SELECT count(*) AS n FROM conversion_events').get().n,1);
const preflight=await events.fetch(new Request(cfUrl,{method:'OPTIONS',headers:{origin:'https://taipora.netlify.app'}}),env);
assert.equal(preflight.status,204);
assert.equal(preflight.headers.get('access-control-allow-origin'),'https://taipora.netlify.app');
assert.equal(preflight.headers.get('access-control-allow-credentials'),'true');
globalThis.fetch=realFetch;
console.log('Netlify SSR, CSP, CDN assets, Cloudflare CORS and D1 adapter passed.');
