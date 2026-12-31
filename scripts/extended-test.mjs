import {chromium as pw} from 'playwright';
import chromium from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const browser=await pw.launch({executablePath:await chromium.executablePath(),headless:true,args:[...chromium.args,'--no-sandbox']});
const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});
const page=await context.newPage(),base='http://127.0.0.1:4173',errors=[];
page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(base+'/projetos/casa-itu');await page.locator('[data-gallery="0"]').click();await page.keyboard.press('ArrowRight');assert.equal(await page.locator('#galleryCount').innerText(),'2 / 6');await page.keyboard.press('Escape');
 await page.locator('[data-save^="photo:"]').first().click();await page.locator('[data-save="project:casa-itu"]').click();
 await page.goto(base+'/favoritos');page.once('dialog',d=>d.accept('Referências'));await page.click('#newCollection');await page.click('[data-collection="0"]');assert.equal(await page.locator('#savedGrid .project-card').count(),2);
 page.once('dialog',d=>d.accept('Luz natural'));await page.click('[data-note="0"]');await page.click('[data-down="0"]');assert.match(await page.locator('#savedGrid').innerText(),/Luz natural/);
 await page.click('[data-use-collection]');await page.locator('#wizard').waitFor();assert.match(await page.evaluate(()=>localStorage.getItem('taipora:draft')),/photo:/);
 await page.goto(base+'/experiencia?room=cozinha');await page.locator('[data-detail="d8"]').click();assert.match(await page.locator('#tourInfo').innerText(),/Ilha de cozinha/);
 await page.selectOption('#finishMode','1');await page.selectOption('#lightMode','3');await page.locator('#makeCompare').click();await page.locator('.compare-frame img').first().waitFor();assert.equal(await page.locator('.compare-frame img').count(),2);await page.click('#compareLayout');
 await page.screenshot({path:'/tmp/taipora-tour-mobile.png',fullPage:false});
 await page.goto(base+'/planta');await page.click('[data-plan-room="suite"]');assert.match(await page.locator('#planInfo').innerText(),/Suíte/);
 await page.goto(base+'/inspiracoes');await page.fill('#articleSearch','ventilação');assert.ok(await page.locator('.project-card:visible').count()>=1);
 await page.goto(base+'/materiais');await page.selectOption('#materialFilter','Madeira');assert.equal(await page.locator('.project-card:visible').count(),7);
 await page.goto(base+'/briefing');await page.locator('input[name=type]').first().check();await page.locator('#wizard [type=submit]').click();await page.fill('[name=country]','Brasil');await page.reload();assert.equal(await page.locator('[name=country]').inputValue(),'Brasil');
 await page.click('#language');assert.equal(await page.locator('[name=country]').inputValue(),'Brasil');assert.equal(await page.locator('html').getAttribute('lang'),'en');
 const noGL=await browser.newContext({viewport:{width:360,height:800}});await noGL.addInitScript(()=>{let old=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return /webgl/i.test(type)?null:old.call(this,type,...args)}});let fallback=await noGL.newPage();await fallback.goto(base+'/experiencia');await fallback.click('#startTour');await fallback.locator('#canvasHost img').waitFor();await fallback.locator('[data-fallback="cozinha"]').click();assert.match(await fallback.locator('#tourInfo').innerText(),/Cozinha/);await fallback.goto(base+'/planta');await fallback.click('[data-plan-room="cozinha"]');await noGL.close();
 assert.deepEqual(errors,[]);console.log('Gallery, collection notes and ordering, brief transfer, 3D details, comparisons, filters, language, autosave and no-WebGL passed.');
}finally{await browser.close()}
