import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
import chromium from '@sparticuz/chromium';
import {chromium as pw} from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import {writeFile} from 'node:fs/promises';
const executablePath=await chromium.executablePath(),chrome=await launch({chromePath:executablePath,chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage']});
const base='http://127.0.0.1:4173',report={};
try{
 for(let path of ['/','/projetos/casa-itu']){
  let result=await lighthouse(base+path,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo'],formFactor:'desktop',screenEmulation:{mobile:false,width:1440,height:900,deviceScaleFactor:1,disabled:false},throttling:{rttMs:40,throughputKbps:10240,cpuSlowdownMultiplier:1}});let l=result.lhr;
  report[path]={scores:Object.fromEntries(Object.entries(l.categories).map(([k,v])=>[k,Math.round(v.score*100)])),LCP:l.audits['largest-contentful-paint']?.numericValue,CLS:l.audits['cumulative-layout-shift']?.numericValue,metrics:Object.fromEntries(['first-contentful-paint','speed-index','total-blocking-time','interactive'].map(k=>[k,l.audits[k]?.numericValue]))};
 }
}finally{await chrome.kill()}
const browser=await pw.launch({executablePath,headless:true,args:[...chromium.args,'--no-sandbox']});
try{
 let context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});let page=await context.newPage();
 for(let path of ['/','/projetos/casa-itu','/planta','/briefing','/materiais','/contato','/visitas','/visita/cafe-oliva']){
  await page.goto(base+path);let a=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  report['axe '+path]=a.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}));
 }
}finally{await browser.close()}
await writeFile('audit-results.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
