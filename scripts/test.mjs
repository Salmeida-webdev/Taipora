import {studies} from '../src/tour-catalog.js';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import worker from '../dist/index.js';
import {projects,materials,articles} from '../src/data.js';
import {team,serviceDetails} from '../src/content.js';
const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_initial.sql','utf8').replaceAll('--> statement-breakpoint',''));
const env={DB:{prepare(sql){return{bind(...args){return{async run(){return db.prepare(sql).run(...args)}}}}}}};
const base='https://example.test',get=p=>worker.fetch(new Request(base+p),env);
let routes=['/','/visitas',...Object.keys(studies).map(id=>'/visita/'+id),'/projetos','/ambientes','/experiencia','/planta','/plantas','/materiais','/favoritos','/briefing','/contato','/escritorio','/equipe','/servicos','/processo','/transformacoes','/inspiracoes','/privacidade',
 ...projects.map(x=>'/projetos/'+x.id),...materials.map(x=>'/materiais/'+x.id),...articles.map(x=>'/inspiracoes/'+x.id),...team.map(x=>'/equipe/'+x.id),...serviceDetails.map(x=>'/servicos/'+x.id)];
for(let p of routes)for(let lang of ['pt','en']){
 let r=await get(p+'?lang='+lang);assert.equal(r.status,200,p);let html=await r.text();assert.equal((html.match(/\bDEMO\b/g)||[]).length,1,p);assert.match(html,/<footer[^]*DEMO[^]*<\/footer>/,p);
}
for(let p of ['/missing','/projetos/nope','/projetos/casa-itu/extra','/media/missing.webp'])assert.equal((await get(p)).status,404,p);
for(let p of ['/client.js','/scene.js','/project-scene.js','/tour-client.js','/pdf.js','/media/hero.webp','/fonts/anybody.woff2','/robots.txt','/sitemap.xml'])assert.equal((await get(p)).status,200,p);
const post=(path,body,origin=base)=>worker.fetch(new Request(base+path,{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify(body)}),env);
assert.equal((await post('/api/events',{event:'tour_started',subject:''},'https://evil.test')).status,403);
assert.equal((await post('/api/events',{event:'tour_started',subject:''})).status,200);
assert.equal((await post('/api/events',{event:'project_view',subject:'casa-itu'})).status,200);
assert.equal((await post('/api/events',{event:'invalid',subject:''})).status,400);
assert.equal((await post('/api/inquiries',{email:'a@b.test'})).status,404);
assert.equal(db.prepare('SELECT count(*) AS n FROM conversion_events').get().n,2);
console.log(routes.length+' routes in both languages, assets, footer, API validation and D1 adapter passed.');
// A published page must never mix new markup with cached assets from an older build.
const home=await (await get('/')).text();
const version=home.match(/href="(\/v\/[a-f0-9]{20})\/style\.css"/)?.[1];
assert.ok(version,'Versioned stylesheet URL missing');
for(const path of ['/style.css','/client.js','/media/hero-1600.webp','/fonts/public.woff2']){
 const response=await get(version+path);
 assert.equal(response.status,200,path);
 assert.match(response.headers.get('cache-control'),/immutable/,path);
}
const css=await (await get(version+'/style.css')).text();
assert.match(css,/\.home-page/);
assert.ok(css.includes(version+'/fonts/'));
const client=await (await get(version+'/client.js')).text();
assert.ok((await (await get('/visitas')).text()).includes(version+'/tour-client.js'));
assert.ok(home.includes(version+'/media/'));
assert.equal((await get('/v/00000000000000000000/style.css')).status,404);
assert.equal((await get('/style.css')).headers.get('cache-control'),'no-cache');
console.log('Versioned assets and cache isolation passed.');
