/* Монтаж предметных сцен. Все зарегистрированные координаты относятся к артборду 1600×900.
   Наведение повторяет контуры на оригинале 605×444; фото не растеризуются заново. */
(()=>{
'use strict';
if(window.courseScene24)return;
const d=document,s2=d.getElementById('s2'),s4=d.getElementById('s4');if(!s2||!s4)return;
const by=(s,q)=>s.querySelector(q),all=(s,q)=>Array.from(s.querySelectorAll(q)),
 mq=matchMedia('(prefers-reduced-motion:reduce)'),clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},lerp=(a,b,t)=>a+(b-a)*t,
 svg=(tag,attrs)=>{const n=d.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs||{}))n.setAttribute(k,v);return n},
 img=(s,name)=>all(s,':scope>img').find(i=>decodeURIComponent(window.courseAssets.path(i)).replace(/\.(png|webp)$/i,'').endsWith('/'+name)),
 birdPath='Комплект для расстановки/Шкибик/',dest=n=>window.show(n),
 iconBtn=(parent,title,fn)=>{const x=d.createElement('button');x.type='button';x.className='sc24-hit';x.title=title;x.setAttribute('aria-label',title);x.onclick=e=>{e.stopPropagation();fn()};parent.append(x);return x};
function rig(section,config){
 const g=d.createElement('div');g.className='sc24-rig';g.setAttribute('aria-hidden','true');section.append(g);
 const poses=config.map(([name,w,ax,ay,flip])=>{let im=new Image();im.className='sc24-pose';im.alt='';im.draggable=false;im.width=w;window.courseAssets.defer(im,birdPath+name+'.png',Number(section.id.slice(1)));g.append(im);return {im,w,ax,ay,flip:flip===true}});
 return {g,draw(x,y,weights,angle=0){poses.forEach(({im,w,ax,ay,flip},i)=>{const val=weights[i]||0;if(!window.courseMotion.mobile()||im.style.opacity!==String(val))im.style.opacity=String(val);if(val<=0)return;const sx=flip?-1:1;const transform='translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg) scaleX('+sx+') translate('+(-ax*w)+'px,'+(-ay*w)+'px)';if(!window.courseMotion.mobile()||im.style.transform!==transform)im.style.transform=transform;})}}
}
const bag=by(s2,'#bag2'),rim=all(s2,':scope>img').find(x=>x!==bag&&window.courseAssets.path(x)===window.courseAssets.path(bag)),
 pouch=by(s2,'#pouch'),bird2=by(s2,'#sparrow2');
const defs=svg('svg',{width:0,height:0,'aria-hidden':'true'});defs.style.cssText='position:absolute;pointer-events:none';
const clip=svg('clipPath',{id:'sc24-bag-edge',clipPathUnits:'objectBoundingBox'});
clip.append(svg('path',{d:'M .19 0 H 1 V 1 H 0 V .878 C .07 .91 .205 .925 .245 .898 C .281 .873 .296 .783 .308 .682 C .33 .505 .33 .34 .309 .245 C .291 .151 .255 .107 .211 .109 C .171 .111 .143 .142 .122 .182 L .11 .13 Z'}));defs.append(clip);s2.prepend(defs);if(rim){rim.style.clipPath='url(#sc24-bag-edge)';rim.style.pointerEvents='none'}
const pullRig=rig(s2,[['Шкибик на пенале',400,.985,.185],['Шаг вправо 1',399,.983,.155],['Шаг вправо 2',399,.983,.155],...[[561,57,566],[561,57.5,566],[561,57.5,566],[562,57,567]].map(([x,y,w],i)=>['Тянет пенал '+(i+1),400,x/w,y/w])]);pullRig.g.hidden=true;
const pug=parseFloat(pouch.style.left),ptop=parseFloat(pouch.style.top),pw=parseFloat(pouch.style.width),startX=parseFloat(bird2.style.left)+394,startY=parseFloat(bird2.style.top)+74,gripX=pug+4*pw/780+2,gripY=ptop+103*pw/780;
let ar=0,br=0,brWait=0,beadDone=false,busy=false;
function reset2(){cancelAnimationFrame(ar);busy=false;delete s2.dataset.sc24Phase;delete s2.dataset.busy;pullRig.g.hidden=true;bird2.style.visibility='';pouch.style.transform=''}
function pull(){
 if(s2.hidden)return;if(busy)return;
 if(mq.matches){dest(3);return}
 busy=true;s2.dataset.busy='1';s2.dataset.sc24Phase='walk';bird2.style.visibility='hidden';pullRig.g.hidden=false;const start=performance.now();
 function draw(now){
   if(s2.hidden){reset2();return}
   const t=now-start,w=ease(t/1220),take=ease((t-870)/490),pul=ease((t-1250)/1730),walkAlpha=ease(t/280)*(1-take),restAlpha=(1-ease(t/280))*(1-take),step=.5+.5*Math.cos(t*.018),delta=-139*pul;
   let wings=[restAlpha,walkAlpha*step,walkAlpha*(1-step),0,0,0,0],fraction=Math.max(0,t-1240)/265,idx=Math.floor(fraction)%4,next=(idx+1)%4,between=ease(fraction%1);
   wings[3+idx]+=take*(1-between);wings[3+next]+=take*between;
   const bob=-2.4*Math.pow(Math.sin(t*.013),2)*w*(1-take),x=lerp(startX,gripX,w)+delta,y=lerp(startY,gripY,w)+bob;
   pullRig.draw(x,y,wings);pouch.style.transform='translate3d('+delta+'px,0,0)';
   if(t>=1250)s2.dataset.sc24Phase='pull';
   if(t<3120)ar=requestAnimationFrame(draw);else{s2.dataset.sc24Phase='finished';dest(3)}
 }draw(start)
}
iconBtn(s2,'Вытянуть пенал и открыть ноутбук',pull);
s2.onclick=e=>{if(!e.target.closest('button,a,[role="button"],input,.g-frame,.g-dialog,dialog'))pull()};
/* По одному контуру на каждый видимый предмет: никаких прямоугольных плашек и прыжков. */
const product=img(s4,'Открытый пенал с вещами'),items=svg('svg',{viewBox:'0 0 605 444',class:'sc24-items',role:'group','aria-label':'Предметы в пенале'});
if(product){Object.assign(items.style,{left:product.style.left,top:product.style.top,width:product.style.width,height:(parseFloat(product.style.width)*444/605)+'px'});product.after(items)}
all(s4,'.inventory-layer').forEach(n=>n.remove());
const masks=[
 ['Карандаш','M90 201 Q99 197 110 195 L141 190 Q143 189 150 190 L452 190 Q457 189 461 191 L471 191 Q478 191 478 200 Q479 209 474 214 L459 215 L148 215 Q140 215 134 213 L107 209 L91 204 Z'],
 ['Кисточка','M69 237 Q84 226 104 223 Q121 219 135 226 L216 226 Q221 223 236 224 L489 226 Q501 226 500 236 Q501 247 491 248 L226 249 L212 248 L136 248 Q101 259 69 240 Z'],
 ['Тюбик','M52 291 Q52 285 58 285 L87 285 Q90 288 92 293 L98 278 Q102 275 112 275 L161 270 Q182 269 197 262 L210 263 Q214 263 212 275 L209 362 Q209 370 202 369 L162 360 L104 355 Q96 355 93 346 L89 338 L86 343 L56 343 Q50 341 51 335 Z'],
 ['Тигр','M247 273 Q240 258 249 249 Q256 240 269 250 Q292 240 311 249 Q320 239 332 246 Q343 254 333 272 Q344 289 334 306 Q330 313 321 318 Q334 322 334 337 Q345 345 338 358 Q345 370 334 377 L303 378 Q296 377 294 372 Q287 378 280 377 L247 378 Q236 379 236 369 Q228 356 237 348 Q233 337 242 330 Q248 325 255 318 Q245 314 248 304 Q239 290 247 273Z'],
 ['Улитка','M365 278 Q364 270 366 267 Q360 262 364 256 Q367 251 373 255 Q378 258 374 264 L377 275 L390 275 L395 264 Q391 259 396 255 Q403 251 405 258 Q407 263 400 267 L398 278 Q404 281 406 287 Q414 261 435 259 Q460 255 474 275 Q485 294 474 313 Q467 325 452 331 L470 330 Q476 330 476 335 Q467 338 462 343 Q456 346 451 349 Q427 346 419 351 Q412 354 411 358 Q386 361 374 352 Q365 347 366 335 Q369 318 365 306 Q361 292 365 278Z'],
 ['Бусинка сверху','M476 331 Q473 318 483 311 Q492 305 503 308 Q517 309 520 321 Q524 334 512 345 Q508 348 500 349 Q493 336 481 335 Z'],
 ['Бусинка посередине','M457 356 Q456 344 468 338 Q481 332 492 339 Q506 349 500 362 Q499 368 491 371 L462 376 Q461 368 457 356Z'],
 ['Бусинка снизу','M411 377 Q408 363 418 355 Q427 347 438 349 Q455 350 457 364 L458 377 Q434 379 411 377Z']
];
const help=d.createElement('span');help.className='dec25-item-label';help.setAttribute('role','tooltip');help.id='dec25-case-label';help.hidden=true;d.body.append(help);
let shown=null,hideId;
function dismiss(){clearTimeout(hideId);if(shown)shown.removeAttribute('aria-describedby');shown=null;help.hidden=true}
function reveal(el,text,pointer){clearTimeout(hideId);if(shown&&shown!==el)shown.removeAttribute('aria-describedby');shown=el;help.hidden=false;help.textContent=text;el.setAttribute('aria-describedby',help.id);
 const r=el.getBoundingClientRect(),w=help.offsetWidth,h=help.offsetHeight,sw=d.documentElement.clientWidth,sh=d.documentElement.clientHeight;
 const near=pointer&&pointer.pointerType==='mouse',x=near?pointer.clientX:(r.left+r.right)/2,y=near?pointer.clientY:r.top;
 help.style.left=Math.min(Math.max(6,x-w/2),Math.max(6,sw-w-6))+'px';help.style.top=Math.min(Math.max(6,y-h-10),Math.max(6,sh-h-6))+'px'}
function label(el,text){el.setAttribute('aria-label',text);el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen')reveal(el,text,e)});
 el.addEventListener('pointerleave',()=>{if(shown===el&&(!el.matches(':focus-visible')))dismiss()});
 el.addEventListener('focus',()=>reveal(el,text));el.addEventListener('blur',()=>{if(shown===el)dismiss()});
 el.addEventListener('click',e=>{e.stopPropagation();reveal(el,text);if(matchMedia('(pointer:coarse)').matches){hideId=setTimeout(dismiss,2500)}});
 el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal(el,text)}else if(e.key==='Escape'){dismiss();e.stopPropagation()}})}
d.addEventListener('pointerdown',e=>{if(shown&&e.target!==shown)dismiss()},true);window.addEventListener('resize',dismiss);
const names=['Карандаш','Кисточка','Акрил','Игрушка из дерева','Игрушка из глины','Бисер','Бисер','Бисер'];
const merged=masks.slice(0,5).concat([['Бисер',masks.slice(5).map(x=>x[1]).join(' ')]]);for(const [[,path],idx] of merged.map((entry,i)=>[entry,i])){
 const n=svg('path',{d:path,tabindex:'0',role:'button'});items.append(n);label(n,names[idx]);
 const mark=()=>{n.classList.add('touch');setTimeout(()=>n.classList.remove('touch'),400)};n.addEventListener('click',mark);n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')mark()})}
const bead=by(s4,'#bead'),old4=by(s4,'#sparrow4'),dot=bead.cloneNode(false);dot.removeAttribute('id');dot.className='sc24-b';dot.setAttribute('aria-hidden','true');bead.after(dot);bead.style.visibility='hidden';old4.style.visibility='hidden';
const fourth=rig(s4,[['Шкибик смотрит на бусину',395,.85,.51,true],['Шаг влево 1',368,.02,.18],['Шаг влево 2',368,.02,.18]]);
const start4=[parseFloat(old4.style.left)+395*(1-.85),parseFloat(old4.style.top)+395*.51];const end4=[982,691];
const birdHelp=d.createElement('button');birdHelp.type='button';birdHelp.className='dec25-bird-label-hit';s4.append(birdHelp);birdHelp.setAttribute('aria-label','Чириканье Шкибика');
const peck=svg('svg',{viewBox:'0 0 47 39',class:'sc24-peck','aria-hidden':'true'});peck.innerHTML='<path d="m6 18 9 6 M17 7l5 11m8-13 0 12" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" fill="none"/>';s4.append(peck);
iconBtn(s4,'Открыть папку с работами',()=>dest(5));
const folder4=img(s4,'Чёрная папка');if(folder4)folder4.classList.add('dec25-folder-art');
peck.setAttribute('viewBox','0 0 160 120');peck.innerHTML='<g fill="#fff1bd" stroke="#863e2c" stroke-width="2.1" stroke-linejoin="round"><path d="m48 38-14-22 2 12-8-3 17 16zM29 59 7 48l9 10-6 1 19 5zM105 37l11-23-1 11 9-4-15 19zM126 52l25-12-10 11 7-1-21 7z"/></g>';
function fourthTime(t){
 const duration=3000, roll=clamp(t/duration), u=1-Math.pow(1-roll,1.45);
 const beadW=parseFloat(dot.style.width)||41, left=parseFloat(dot.style.left), targetX=start4[0]-beadW*.64;
 const dx=-348+(targetX-left+348)*u;
 // At this height the photographed rim crosses x≈1065. Ballistic drop and a tiny rebound.
 const edge=1064, firstX=left-348+beadW*.5, distance=targetX+beadW*.5-firstX;
 const edgeT=duration*(1-Math.pow(1-clamp((edge-firstX)/distance),1/1.45)), elapsed=t-edgeT;
 const high=21, gravity=clamp(elapsed/160), rebound=clamp((elapsed-160)/175);
 let stepY=-high+high*gravity*gravity;
 if(elapsed>160&&elapsed<335)stepY-=4*4*4*rebound*(1-rebound);
 if(!window.courseMotion.mobile()||!beadDone){dot.style.transform='translate3d('+dx+'px,'+stepY+'px,0) rotate('+(-740*(1-u))+'deg)';dot.dataset.duration='3000';dot.dataset.edgeMs=edgeT.toFixed(3);dot.dataset.contactMs=(edgeT+160).toFixed(3);if(t>=duration)beadDone=true}
 if(t>=edgeT+160&&!dot.dataset.contactAt){dot.dataset.contactAt=String(performance.now());dot.dataset.audioAtContact=String(window.courseSfx?.stats('bead')?.time??0)}
 const q=Math.max(0,t-3130)%3100, pecking=t>=3130&&!mq.matches&&q<590?Math.pow(Math.sin(Math.PI*q/590),2):0;
 const a=-12*pecking,r=a*Math.PI/180,footX=101,footY=35;
 const x=start4[0]+footX*(1-Math.cos(r))+footY*Math.sin(r);
 const y=start4[1]+footY*(1-Math.cos(r))-footX*Math.sin(r);
 fourth.draw(x,y,[1,0,0],a);
 const move='translate3d('+x+'px,'+y+'px,0) rotate('+a+'deg) translate('+(-395*.15)+'px,'+(-395*.51)+'px)';if(!window.courseMotion.mobile()||birdHelp.style.transform!==move)birdHelp.style.transform=move;
 const phase=t<duration?'roll':t<3380?'watch':'peck';if(!window.courseMotion.mobile()||s4.dataset.sc24Phase!==phase)s4.dataset.sc24Phase=phase;
}
function stop4(){cancelAnimationFrame(br);clearTimeout(brWait);br=brWait=0;delete s4.dataset.m3Quiet}
function enter4(withSound=true){stop4();beadDone=false;window.courseMotion.reset('s4-peck');delete dot.dataset.contactAt;delete dot.dataset.audioAtContact;if(mq.matches){fourthTime(4820);s4.dataset.m3Quiet='1';return}if(withSound)window.courseSfx?.play('bead',{scenes:[4],reason:'bead-roll-start'});const st=performance.now();
 function tick(now){if(s4.hidden)return;const t=now-st;
 if(window.courseMotion.mobile()&&t>3720){const q=(t-3130)%3100;if(q>=590){fourthTime(t);s4.dataset.m3Quiet='1';br=0;brWait=setTimeout(()=>{brWait=0;br=requestAnimationFrame(tick)},Math.max(1,3100-q));return}}
 if(s4.dataset.m3Quiet)delete s4.dataset.m3Quiet;
 if(window.courseMotion.frame('s4-peck',now))fourthTime(t);br=requestAnimationFrame(tick)
 }tick(st)}

let was2=!s2.hidden,was4=!s4.hidden;
function changed(){if(was2&&s2.hidden)reset2();if(!was4&&!s4.hidden)enter4();if(was4&&s4.hidden){dismiss();stop4();delete s4.dataset.sc24Phase}was2=!s2.hidden;was4=!s4.hidden}
const mo=new MutationObserver(changed);for(const s of [s2,s4])mo.observe(s,{attributes:true,attributeFilter:['hidden']});
if(was4)enter4();mq.addEventListener('change',()=>{if(!s2.hidden&&busy){reset2();if(mq.matches)dest(3)}if(!s4.hidden)enter4(false)});
window.courseScene24=Object.freeze({pull,reset2,advance4:()=>dest(5),get phase2(){return s2.dataset.sc24Phase||'idle'},get phase4(){return s4.dataset.sc24Phase||'idle'}});
})();