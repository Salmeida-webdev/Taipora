import {chromium as pw} from 'playwright';
import chromium from '@sparticuz/chromium';
import assert from 'node:assert/strict';
const browser=await pw.launch({executablePath:await chromium.executablePath(),headless:true,args:[...chromium.args,'--no-sandbox']});
const page=await browser.newPage({viewport:{width:1440,height:900}}),base='http://127.0.0.1:4173',errors=[];
page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto(base);assert.equal(await page.locator('[data-chapter]').count(),7);
 await page.click('[data-hero-next]');assert.match(await page.locator('#heroCaption').innerText(),/Casa Pátio/);
 await page.click('[data-hero-prev]');await page.click('[data-home-light="3"]');assert.match(await page.locator('.light-stage img').getAttribute('src'),/light-3/);
 await page.goto(base+'/transformacoes');assert.equal(await page.locator('[data-comparison]').count(),6);
 await page.locator('[data-side-by-side]').first().click();assert.equal(await page.locator('.side-by-side').count(),1);
 await page.goto(base+'/ambientes');await page.selectOption('#spaceProject','casa-patio');assert.equal(await page.locator('#roomGrid .project-card:visible').count(),7);
 await page.goto(base+'/projetos');await page.selectOption('#projectRoom','cozinha');assert.ok(new URL(page.url()).searchParams.has('projectRoom'));
 await page.goto(base+'/projetos/casa-patio');assert.ok((await page.locator('a[href="/visita/casa-patio?room=0"]').count())>0);
 await page.goto(base+'/experiencia');await page.selectOption('[data-surface="floor"]','1');await page.locator('canvas').waitFor();
 await page.locator('[data-save-surface="floor"]').click();await page.goto(base+'/favoritos');assert.match(await page.locator('#savedGrid').innerText(),/Piso.*Madeira/);
 await page.goto(base+'/experiencia');await page.click('#resetSurfaces');assert.equal(await page.locator('[data-surface="floor"]').inputValue(),'0');
 await page.goto(base+'/materiais/ceramica');assert.match(await page.locator('h1').innerText(),/Cerâmica/);
 await page.goto(base+'/escritorio');assert.match(await page.locator('body').innerText(),/Princípios de trabalho/);
 await page.goto(base+'/servicos/1');assert.match(await page.locator('body').innerText(),/Entregáveis demonstrativos/);
 assert.deepEqual(errors,[]);console.log('Scope checks passed: chapters, comparisons, spatial directory, filters, project links, surface settings, local persistence and institutional pages.');
}finally{await browser.close()}
