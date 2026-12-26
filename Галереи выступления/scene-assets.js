/* One local asset registry: load one scene at a time, retain visited data. */
(()=>{'use strict';
const holds=new Map(), readyImages=new WeakMap(), byURL=new Map(), warmScenes=new Map();
const canonical=s=>new URL(s,document.baseURI).href;
const path=e=>e?.getAttribute('src')||e?.getAttribute('data-course-src')||'';
const portrait=matchMedia('(max-width:680px) and (orientation:portrait)');
function reserve(n,url){const k=canonical(url);if(!holds.has(n))holds.set(n,new Set());holds.get(n).add(k)}
function defer(im,url,n){im.setAttribute('data-course-src',url);im.removeAttribute('src');if(n){if(!holds.has(n))holds.set(n,new Set());holds.get(n).add(im)}return im}
function decoded(im){
 return new Promise((ok,bad)=>{
  if(im.complete&&im.naturalWidth)return ok(im);
  const loaded=()=>{clear();ok(im)},error=()=>{clear();bad(Error('Изображение не загрузилось: '+path(im)))},clear=()=>{im.removeEventListener('load',loaded);im.removeEventListener('error',error)};
  im.addEventListener('load',loaded,{once:true});im.addEventListener('error',error,{once:true});if(im.complete&&im.naturalWidth)loaded();
 }).then(im=>im.decode?im.decode().catch(()=>{if(!im.naturalWidth)throw Error('Не удалось декодировать: '+path(im))}).then(()=>im):im)
}
function load(im,priority='auto'){
 const url=path(im);if(!url)return Promise.resolve(im);
 const old=readyImages.get(im);if(old&&old.key===canonical(url))return old.p;
 const key=canonical(url);im.loading='eager';if('fetchPriority'in im)im.fetchPriority=priority;
 if(!im.getAttribute('src'))im.src=key;
 const p=decoded(im).then(()=>{return im}).catch(e=>{readyImages.delete(im);if(!im.naturalWidth)im.removeAttribute('src');throw e});
 readyImages.set(im,{key,p});if(!byURL.has(key)){byURL.set(key,p);p.catch(()=>{if(byURL.get(key)===p)byURL.delete(key)})}return p
}
function cached(url,priority='auto'){
 const key=canonical(url),existing=byURL.get(key);if(existing)return existing;
 const im=new Image();im.decoding='async';defer(im,key);return load(im,priority)
}
function svgReady(im,priority){
 const url=im.getAttribute('data-course-href');if(!url)return Promise.resolve();
 return cached(url,priority).then(()=>{if(!im.hasAttribute('href'))im.setAttribute('href',canonical(url));})
}
function prepare(n,priority='auto'){
 n=Number(n);if(n===1)return Promise.resolve();
 let previous=warmScenes.get(n);
 if(previous){if(priority==='high'){document.querySelectorAll('#s'+n+' img[data-course-src]').forEach(i=>i.fetchPriority='high')}return previous}
 const sec=document.getElementById('s'+n),jobs=[];
 // A static image stays attached to its scene; data-course-src is only a network gate.
 for(const im of sec.querySelectorAll('img[data-course-src]'))jobs.push(load(im,priority));
 for(const item of holds.get(n)||[])jobs.push(typeof item==='string'?cached(item,priority):load(item,priority));
 for(const im of sec.querySelectorAll('image[data-course-href]'))jobs.push(svgReady(im,priority));
 if(n>1&&!portrait.matches)jobs.push(cached('Комплект для расстановки/Стол и стена.webp',priority));
 previous=Promise.all(jobs).then(()=>n).catch(e=>{warmScenes.delete(n);throw e});warmScenes.set(n,previous);
 return previous
}
let idle=0;
function prefetch(from){
 if(window.courseLoading)return;
 clearTimeout(idle);if(from>=7)return;
 // Fetch only the immediately following scene. Critical cover animation first.
 const tryNext=()=>{if(Number(document.querySelector('main')?.dataset.scene)!==from)return;if(window.courseMotion?.busy(from)){idle=setTimeout(tryNext,350);return}prepare(from+1,'low').catch(()=>{})};idle=setTimeout(tryNext,from===1?3050:(window.courseMotion?.mobile()?1050:650));
}
function init(){if(window.courseLoading)return;const scene=Number(document.querySelector('main')?.dataset.scene)||1;prefetch(scene)}
document.addEventListener('course:scene',e=>prefetch(e.detail.slide));
if(document.readyState==='loading')window.addEventListener('load',init,{once:true});else init();
window.courseAssets={path,canonical,defer,reserve,load,cached,prepare,readyScenes:warmScenes};
})();