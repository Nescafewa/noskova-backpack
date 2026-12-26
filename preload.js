(()=>{
'use strict';
const cfg=window.COURSE_PRELOAD; // 145 distinct images and effects; music stays manual.
const overlay=document.createElement('section');overlay.id='course-preload';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','preload-title');overlay.innerHTML='<div class="preload-card"><div class="preload-kicker">Интерактивная презентация</div><h1 id="preload-title">Загрузка</h1><p id="preload-copy">Заранее загружаем все слайды, чтобы потом их было легко листать.</p><progress id="preload-progress" max="100" value="0" aria-label="Загрузка презентации"></progress><div class="preload-meta"><b id="preload-count">0%</b><span id="preload-size"></span></div><p id="preload-hint" role="status" aria-live="polite">Подождите немного…</p><button id="preload-retry" type="button" hidden>Попробовать ещё раз</button></div>';document.body.append(overlay);const q=id=>document.getElementById(id),bar=q('preload-progress'),label=q('preload-count'),size=q('preload-size'),hint=q('preload-hint'),retry=q('preload-retry'),title=q('preload-title');
let total=cfg.assets.reduce((n,row)=>n+row[1],0),done=0,count=0;
function update(){const percent=Math.min(100,Math.floor(done/total*100));bar.value=percent;label.textContent=percent+'%';size.textContent=(done/1048576).toFixed(1)+' / '+(total/1048576).toFixed(1)+' МБ';hint.textContent='Загружено '+count+' из '+cfg.assets.length+' файлов'}
function timeout(p,ms){return Promise.race([p,new Promise((_,bad)=>setTimeout(()=>bad(Error('timeout')),ms))])}
let cache=null;
async function installCache(){try{if(!('serviceWorker'in navigator)||!('caches'in window))return;await timeout(navigator.serviceWorker.register('./preload-sw.js?v=27full',{scope:'./'}),3000);await timeout(navigator.serviceWorker.ready,3000);cache=await timeout(caches.open('noskova-preload-27full:'+new URL('./',location.href).href),2500)}catch{}}
async function fetchAsset(name,bytes){
 const href=new URL(name,document.baseURI).href;
 let old=cache?await timeout(cache.match(href),2500).catch(()=>null):null;
 if(!old){const ctl=new AbortController(),clock=setTimeout(()=>ctl.abort(),35000);try{
 const r=await fetch(href,{cache:'force-cache',signal:ctl.signal,credentials:'same-origin'});
 if(!r.ok)throw Error('HTTP '+r.status+' '+name);
 // Cache only fully read responses, never decoded full-size images. Avoid retaining buffers.
 const clone=cache?r.clone():null;const b=await r.arrayBuffer();if(b.byteLength!==bytes){if(clone)clone.body?.cancel().catch(()=>{});throw Error('unexpected size '+name)}
 if(cache){try{await timeout(cache.put(href,clone),5000)}catch{}}
 }finally{clearTimeout(clock)}}
 done+=bytes;count++;update();
}
async function run(){
 update();await installCache();
 let i=0,failed=[];
 const jobs=cfg.assets.slice().sort((a,b)=>a[1]-b[1]);const n=matchMedia('(max-width:680px) and (orientation:portrait)').matches?3:5;
 await Promise.all(Array.from({length:n},async()=>{while(i<jobs.length){const [name,bytes]=jobs[i++];try{await fetchAsset(name,bytes)}catch(e){failed.push(name);}}}));
 if(failed.length){title.textContent='Не всё загрузилось';hint.textContent='Не загрузилось: '+failed.length+' из '+cfg.assets.length+'. Проверьте подключение и повторите попытку.';retry.hidden=false;retry.focus();return}
 label.textContent='100%';bar.value=100;hint.textContent='Готово!';
 // A failed eager request during startup needs a fresh first paint using the now complete cache.
 // Retry stays available; no silent endless reloading.
 document.documentElement.removeAttribute('data-course-loading');window.courseLoading=false;overlay.remove();document.dispatchEvent(new Event('course:loaded'));
}
retry.addEventListener('click',()=>location.reload());
document.addEventListener('keydown',e=>{if(window.courseLoading&&e.target!==retry){e.stopImmediatePropagation();if(e.key==='PageDown'||e.key==='PageUp'||e.key==='Enter'||e.key===' ')e.preventDefault()}},true);
run().catch(()=>{title.textContent='Не удалось загрузить';hint.textContent='Попробуйте ещё раз.';retry.hidden=false});
})();
