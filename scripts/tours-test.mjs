import {chromium as pw} from 'playwright';
import chromium from '@sparticuz/chromium';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {projects} from '../src/data.js';
import {studies,tourPath} from '../src/tour-catalog.js';
const browser=await pw.launch({executablePath:await chromium.executablePath(),headless:true,args:[...chromium.args,'--no-sandbox']});
const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}),page=await context.newPage();
const base='http://127.0.0.1:4173',errors=[],shots=new Set();
page.on('pageerror',e=>errors.push(e.message));
page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
try{
 await page.goto(base+'/visitas');assert.equal(await page.locator('.tour-card').count(),12);
 await page.click('[data-tour-filter="commercial"]');assert.equal(await page.locator('.tour-card:visible').count(),4);
 for(let p of projects.filter(p=>p.id!=='casa-itu')){
  await page.goto(base+'/projetos/'+p.id);assert.equal(await page.locator('.detail-tour-cta a').getAttribute('href'),tourPath(p.id));
  await page.goto(base+tourPath(p.id));assert.equal(await page.locator('[data-project-room]').count(),studies[p.id].rooms.length);
  await page.click('#projectStart');await page.locator('#projectCanvas canvas').waitFor();
  await page.waitForTimeout(350);
  let shot=await page.locator('#projectCanvas').screenshot();shots.add(createHash('sha256').update(shot).digest('hex'));
  await page.locator('[data-project-room="1"]').click();
  assert.equal(await page.locator('#projectInfo h2').innerText(),studies[p.id].rooms[1].name);
  await page.selectOption('#projectLight','3');await page.selectOption('#projectFinish','1');await page.locator('[data-project-detail="0"]').click();
  await page.locator('#projectInfo [data-save]').click();assert.equal(await page.locator('#projectInfo [data-save]').getAttribute('aria-pressed'),'true');
  await page.click('#projectCompare');assert.equal(await page.locator('#projectComparison img').count(),2);await page.click('#projectCompareMode');await page.selectOption('#projectView','top');await page.click('#projectRoof');await page.click('#projectRoof');
 }
 assert.equal(shots.size,11);
 for(let width of [320,360,390,412,768,1024,1366,1440,1920,2560]){
  await page.setViewportSize({width,height:850});
  for(let path of ['/','/visitas','/projetos','/projetos/cafe-oliva','/visita/cafe-oliva']){
   await page.goto(base+path);let [sw,iw]=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);assert.ok(sw<=iw+1,path+' '+width+' overflow '+sw);
   await page.locator('img').evaluateAll(async imgs=>{await Promise.all(imgs.filter(i=>i.getAttribute("src")).map(async i=>{i.loading='eager';try{await i.decode()}catch{throw Error('Broken image: '+i.src)}}))});
  }
 }
 const no=await browser.newContext({viewport:{width:390,height:800}});await no.addInitScript(()=>{let f=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return /webgl/i.test(t)?null:f.call(this,t,...a)}});
 let q=await no.newPage();await q.goto(base+'/visita/cafe-oliva');await q.click('#projectStart');await q.getByText('3D indisponível neste dispositivo.',{exact:false}).waitFor();await q.click('[data-plan-index="2"]');assert.match(await q.locator('#projectInfo h2').innerText(),/Balcão/);await no.close();
 assert.deepEqual(errors,[]);console.log('12 tour links, 11 distinct WebGL models, controls, fallback, images and 10 viewport widths passed.');
}finally{await browser.close()}
