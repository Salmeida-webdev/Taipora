import {chromium as pw} from 'playwright';
import chromium from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const browser=await pw.launch({executablePath:await chromium.executablePath(),headless:true,args:[...chromium.args,'--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:900}});let errors=[];page.on('pageerror',e=>errors.push(e.message));
const base='http://127.0.0.1:4173';
try{
 await page.goto(base);await page.locator('.cinema-frame.active img').evaluate(i=>i.decode());await page.screenshot({path:'/tmp/taipora-desktop-final.png'});
 await page.click('#menuOpen');assert.equal(await page.locator('#menuDialog').evaluate(d=>d.open),true);await page.click('#motionToggle');await page.keyboard.press('Escape');
 await page.goto(base+'/projetos');await page.selectOption('#category','Apartamento');assert.equal(await page.locator('.project-card:visible').count(),3);await page.click('#clearFilters');await page.locator('[data-save]').first().click();
 await page.goto(base+'/favoritos');assert.equal(await page.locator('#savedGrid .project-card').count(),1);
 await page.goto(base+'/planta');await page.click('[data-plan-room=cozinha]');assert.match(await page.locator('#planInfo').innerText(),/Cozinha/);await page.click('#zoomIn');
 await page.goto(base+'/experiencia');await page.click('#startTour');await page.locator('canvas').waitFor();await page.selectOption('#lightMode','3');await page.selectOption('#finishMode','1');await page.click('#makeCompare');await page.locator('.compare-frame').waitFor();assert.equal(await page.locator('.compare-frame').count(),1);
 await page.goto(base+'/briefing');await page.locator('input[name=type]').first().check();await page.locator('#wizard button[type=submit]').click();
 await page.fill('[name=country]','Brasil');await page.fill('[name=state]','PB');await page.fill('[name=city]','João Pessoa');await page.locator('#wizard button[type=submit]').click();
 for(let i=0;i<7;i++)await page.locator('#wizard button[type=submit]').click();
 await page.fill('[name=name]','Pessoa Teste');await page.fill('[name=email]','teste@example.test');await page.fill('[name=phone]','83999999999');await page.locator('#wizard button[type=submit]').click();
 const downloadPromise=page.waitForEvent('download');await page.click('#pdfReview');const dl=await downloadPromise;assert.equal(dl.suggestedFilename(),'Taipora-Briefing.pdf');
 await page.check('[name=consent]');await page.locator('#wizard button[type=submit]').click();await page.getByText('Briefing concluído.').waitFor();
 for(let width of [320,360,390,412,768,1024,1366,1440,1920,2560]){
  await page.setViewportSize({width,height:850});
  for(let path of ['/','/projetos','/projetos/casa-itu','/ambientes','/planta','/plantas','/experiencia','/materiais','/materiais/travertino','/briefing','/contato','/escritorio','/equipe','/equipe/1','/servicos','/servicos/1','/processo','/inspiracoes','/inspiracoes/luz']){
   await page.goto(base+path);let dims=await page.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);assert.ok(dims[0]<=dims[1]+1,path+' overflow '+dims);
  }
 }
 await page.setViewportSize({width:390,height:844});await page.goto(base);await page.locator('.cinema-frame.active img').evaluate(i=>i.decode());await page.screenshot({path:'/tmp/taipora-mobile-final.png'});
 await page.goto(base+'/projetos?lang=en');assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.deepEqual(errors,[]);
 console.log('Browser checks passed: navigation, favorites, plan, WebGL, PDF, inquiry, language and responsive widths.');
}finally{await browser.close()}
