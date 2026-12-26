/* Интерактивные сцены: UI UX Pro Max — feedback, context/ARIA, keyboard, touch & reduced motion. */
(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), el=(t,c,txt)=>{const n=document.createElement(t);if(c)n.className=c;if(txt!=null)n.textContent=txt;return n}, ns='http://www.w3.org/2000/svg', svg=(n,a={})=>{let x=document.createElementNS(ns,n);for(const [k,v] of Object.entries(a))x.setAttribute(k,v);return x};
for(const i of [4,5,6,7]) $$('#s'+i+' .g-frame').forEach(n=>n.remove());
const stage4=$('#s4');
for(const e of [...stage4.children]){if(e.tagName==='IMG'||e.classList.contains('inventory-layer')){const y=parseFloat(e.style.top);if(Number.isFinite(y)) e.style.top=(y-82)+'px'}}
const w=svg('svg',{class:'rain-window',viewBox:'0 0 620 400','aria-hidden':'true'});stage4.prepend(w);
w.innerHTML='<defs><linearGradient id="rainSky" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#536e78"/><stop offset="1" stop-color="#c5c9b4"/></linearGradient><linearGradient id="pavement" x2="0" y2="1"><stop stop-color="#758581"/><stop offset="1" stop-color="#a7b1a4"/></linearGradient><clipPath id="streetClip"><rect x="15" y="9" width="590" height="369"/></clipPath><pattern id="rainStreak" width="84" height="54" patternUnits="userSpaceOnUse"><circle cx="15" cy="4" r="2.3" fill="#fff"/><circle cx="55" cy="21" r="1.6" fill="#fff"/><circle cx="33" cy="40" r="1.9" fill="#f5f8ff"/><circle cx="76" cy="49" r="1.4" fill="#fff"/></pattern></defs><rect x="4" y="2" width="612" height="389" rx="3" fill="#775b43"/><g clip-path="url(#streetClip)" id="street"><rect x="12" y="9" width="597" height="371" fill="url(#rainSky)"/><path d="M0 201l94-49 47 25 55-43 72 31 84-61 75 42 63-28 130 78v70H0Z" fill="#c3d1d7"/><path d="M0 217h620v163H0Z" fill="url(#pavement)"/></g>';
const street=w.querySelector('#street'),houseColors=['#728383','#9ca49a','#83918b','#b5afa0','#879593','#a7a69a','#748b86'];
for(let i=0;i<8;i++){let x=8+i*81,y=163+(i*13)%49,width=74+(i%3)*6,base=274+(i%2)*6;street.append(svg('rect',{x,y,width,height:base-y,fill:houseColors[i%7]}),svg('path',{d:'M'+(x-3)+' '+(y+1)+' L'+(x+width*.3)+' '+(y-15)+' L'+(x+width-7)+' '+(y-11)+' L'+(x+width+2)+' '+(y+2)+'Z',fill:'#596b66'}));for(let r=0;r<2;r++)for(let j=0;j<4;j++)street.append(svg('rect',{x:x+8+j*16,y:y+13+r*28,width:8,height:14,rx:1,fill:(j+r+i)%4===0?'#d7c79b':'#586f72'}))}
street.insertAdjacentHTML('beforeend','<path d="M-3 281Q309 270 622 280M0 286Q302 277 620 285" stroke="#60746f" fill="none" stroke-width="2"/><path d="M20 225q147 32 287-5t302-7" fill="none" stroke="#5b7473" stroke-width="1.6"/><path d="M129 288v-69q0-8 10-8h7m310 78v-56q0-8 9-8h4" stroke="#4c6461" stroke-width="4" fill="none"/><path d="M138 214h13m314 14h12" stroke="#e5cea1" stroke-width="4"/>');
for(let i=0;i<27;i++){const x=(i*81+33)%586,y=293+(i*19)%79;street.append(svg('path',{d:'M'+x+' '+y+'q17 -2 '+(19+i%18)+' 0',fill:'none',stroke:i%4?'#c2c9b7':'#d5c8a5','stroke-width':1.2+(i%3)*.5,opacity:.7}))}
street.insertAdjacentHTML('beforeend','<g class="drops far" opacity=".34"><rect x="-50" y="-65" width="750" height="510" fill="url(#rainStreak)"/></g><g class="drops" opacity=".77"><rect x="-58" y="-65" width="735" height="510" fill="url(#rainStreak)"/></g>');
w.insertAdjacentHTML('beforeend','<path d="M10 5v375h600V5M310 3v376" fill="none" stroke="#6b523d" stroke-width="15"/><path d="M18 5v365h583V5m-282 0v365" stroke="#bda685" stroke-width="4" fill="none"/><rect x="-5" y="379" width="630" height="12" rx="2" fill="#c0a480"/><path d="M-5 391h630" stroke="#785f48" stroke-width="6"/>');
Object.assign($('#bird6').style,{width:'525px',height:'645.3px',top:'174px',left:'106px'});
const reduced=matchMedia('(prefers-reduced-motion: reduce)'), mobile=matchMedia('(max-width:680px) and (orientation:portrait)');
const wheelbox=el('div','trip-widget'),copy=el('div','trip-copy'),wheel=el('div','trip-wheel'),title=el('h2','','Куда отправится Ксения?'),spin=el('button','trip-spin','Крутить'),out=el('span','trip-result','Выбери маршрут');spin.type='button';copy.append(el('span','trip-kicker','Билет наудачу'),title,spin,out);wheelbox.append(copy,wheel);$('#s6').append(wheelbox);
const countries=['Италия','Япония','Перу','Норвегия','Грузия','Марокко','Индия','Франция','Чили','Канада'], colors=['#c98e6d','#9aa88d','#e3c58e','#9fafba','#dbb69a','#c0b78a','#a5bac1','#d8a6a1','#d5c494','#9bafa1'];
const face=svg('svg',{viewBox:'0 0 400 400',role:'img','aria-label':'Десять стран: '+countries.join(', ')}),dial=svg('g',{class:'trip-dial'}),polar=(r,a)=>[200+r*Math.cos(a*Math.PI/180),200+r*Math.sin(a*Math.PI/180)].join(' ');
face.append(svg('circle',{cx:200,cy:200,r:199,fill:'#65513b'}),dial);
countries.forEach((c,i)=>{const g=svg('g',{transform:'rotate('+i*36+' 200 200)'});g.append(svg('path',{d:'M200 200L'+polar(190,-108)+'A190 190 0 0 1 '+polar(190,-72)+'Z',fill:colors[i],stroke:'#736449','stroke-width':1.1}));const t=svg('text',{x:200,y:62,'text-anchor':'middle','font-family':'Georgia,serif','font-weight':'bold','font-size':16,fill:'#2e312a'});t.textContent=c;g.append(t);const dot=svg('circle',{cx:200,cy:22,r:2,fill:'#fff2ce'});g.append(dot);dial.append(g)});
face.append(svg('circle',{cx:200,cy:200,r:17,fill:'#d9c895',stroke:'#726043','stroke-width':3}),svg('circle',{cx:196,cy:195,r:4,fill:'#f3e9bc'}));wheel.append(face,el('span','pin'));
const m=el('div','course-mobile-controls');document.body.append(m);const sm=el('button','trip-spin','Крутить'),om=el('span','trip-result');sm.type='button';sm.setAttribute('aria-label','Крутить колесо стран');const sr=el('span','rx-sr');sr.setAttribute('role','status');sr.setAttribute('aria-atomic','true');document.body.append(sr);
let rotating=false,anim=null,timer=0,angle=0,generation=0,bag=[],picked=null;
function randomInt(n){const limit=Math.floor(4294967296/n)*n,a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n}
function takeCountry(){if(!bag.length){bag=Array.from({length:countries.length},(_,i)=>i);for(let i=bag.length-1;i>0;i--){let j=randomInt(i+1);[bag[i],bag[j]]=[bag[j],bag[i]]}}return bag.pop()}
const setSpin=(busy,msg)=>{rotating=busy;for(const b of [spin,sm]){b.setAttribute('aria-disabled',String(busy));b.textContent=busy?'Крутится…':wheelbox.dataset.winner?'Крутить ещё':'Крутить';b.disabled=busy}wideHit.disabled=busy;wideHit.setAttribute('aria-disabled',String(busy));wideHit.setAttribute('aria-label',wheelbox.dataset.winner?'Крутить колесо ещё':'Крутить колесо стран');out.textContent=om.textContent=msg;sr.textContent=msg};
// The portrait scene is laid out on a 1600-unit stage. Rotate one bounded bitmap,
// not a hierarchy of SVG text/paths inside a filtered, scaled ancestor. Keep the
// vector original static; remove all temporary backing memory at the end of the spin.
let wheelFx=null;
function portraitRotor(){
 const rect=face.getBoundingClientRect(),px=Math.max(128,Math.min(1024,Math.ceil(rect.width*Math.min(3,window.devicePixelRatio||1))));
 const cv=document.createElement('canvas');cv.width=cv.height=px;
 const c=cv.getContext('2d');if(!c||typeof Path2D==='undefined')return null;
 c.setTransform(px/400,0,0,px/400,0,0);
 const circ=(x,y,r,fill,line,width)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke()}};
 circ(200,200,199,face.firstElementChild.getAttribute('fill'));
 Array.from(dial.children).forEach((group,i)=>{
  const p=group.querySelector('path'),t=group.querySelector('text'),dot=group.querySelector('circle');c.save();c.translate(200,200);c.rotate(i*2*Math.PI/countries.length);c.translate(-200,-200);
  const a=new Path2D(p.getAttribute('d'));c.fillStyle=p.getAttribute('fill');c.fill(a);c.lineWidth=+p.getAttribute('stroke-width');c.strokeStyle=p.getAttribute('stroke');c.stroke(a);
  c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle=t.getAttribute('fill');c.font=t.getAttribute('font-weight')+' '+t.getAttribute('font-size')+'px '+t.getAttribute('font-family');c.fillText(t.textContent,+t.getAttribute('x'),+t.getAttribute('y'));
  circ(+dot.getAttribute('cx'),+dot.getAttribute('cy'),+dot.getAttribute('r'),dot.getAttribute('fill'));c.restore()
 });
 circ(200,200,17,'#d9c895','#726043',3);circ(196,195,4,'#f3e9bc');
 cv.setAttribute('aria-hidden','true');cv.className='trip-spin-raster';cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;transform-origin:50% 50%';
 const originalFilter=wheel.style.filter,visible=face.style.visibility;
 wheel.insertBefore(cv,face);face.style.visibility='hidden';wheel.style.filter='none';
 wheelFx=()=>{face.style.visibility=visible;wheel.style.filter=originalFilter;cv.remove();cv.width=cv.height=1};
 return cv
}
function clearWheelFx(){if(wheelFx){wheelFx();wheelFx=null}}
function spinNow(){if(rotating)return;window.courseSfx?.play('spinClick',{scenes:[6],reason:'spin-button'});let pick=picked=takeCountry(),old=angle,target=old+360*5+((360-36*pick-old%360+360)%360),token=++generation;setSpin(true,'Выбираем страну…');angle=target;
if(!reduced.matches){window.courseSfx?.play('wheel',{scenes:[6],reason:'wheel-4-second-spin'});let rotor=dial;
 if(mobile.matches){try{rotor=portraitRotor()}catch{clearWheelFx();rotor=null}}
 // A disabled/unavailable animation must not prevent the independent result timer.
 try{if(rotor)anim=rotor.animate([{transform:'rotate('+old+'deg)'},{transform:'rotate('+target+'deg)'}],{duration:4000,easing:'cubic-bezier(.12,.64,.14,1)',fill:'forwards'})}catch{clearWheelFx();anim=null}}
timer=setTimeout(()=>{if(token!==generation)return;window.courseSfx?.stop('wheel','wheel-finished');angle=target%360;dial.style.transform='rotate('+angle+'deg)';anim?.cancel();anim=null;clearWheelFx();wheelbox.dataset.winner=countries[pick];picked=null;setSpin(false,'Пункт назначения: '+countries[pick])},reduced.matches?1:4000)}
const wideHit=el('button','trip-wide-target');wideHit.type='button';
wideHit.setAttribute('aria-label','Крутить колесо стран');wideHit.onclick=e=>{e.stopPropagation();spinNow()};wheel.append(wideHit);
spin.onclick=sm.onclick=spinNow;
function cancelSpin(){if(!rotating)return;window.courseSfx?.stop('wheel','wheel-cancelled');if(picked!==null){bag.push(picked);picked=null}generation++;clearTimeout(timer);anim?.cancel();anim=null;clearWheelFx();dial.style.transform='rotate('+angle+'deg)';setSpin(false,wheelbox.dataset.winner?'Пункт назначения: '+wheelbox.dataset.winner:'Выбери маршрут')}
const rbox=el('div','rx-board'),head=el('div','rx-head'),total=el('span','rx-total'),row=el('div','rx-row'),hint=el('span','rx-help'),keys=['fire','heart','like'],emoji=['🔥','❤️','👍'],names=['Огонь','Красное сердце','Нравится'];head.append(el('b','','Твои реакции'),total);rbox.append(head,row,hint);$('#s7').append(rbox);
const api=null,storageKey='noskova-backpack:audience:v1';let state={total:0,counts:{},mine:[]},mode=api?'pending':'local',pending=new Set(),mobileBtns=[],normalBtns=[],serial=Promise.resolve(),refreshing=false,revision=0;
let localSet=new Set();function loadLocal(){try{let v=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(v))localSet=new Set(v.filter(k=>keys.includes(k)||k==='surprise'))}catch{}return{total:Number(localSet.size>0),counts:Object.fromEntries(keys.map(k=>[k,+localSet.has(k)])),mine:[...localSet]}}
function paint(){total.textContent='Участников: '+state.total;hint.textContent=mode==='online'?'Считаем по браузерам, не по нажатиям.':mode==='pending'?'Подключаем счётчик…':'Реакции сохранены в этом браузере';[normalBtns,mobileBtns].forEach(arr=>arr.forEach((b,i)=>{let k=keys[i],num=Number(state.counts[k])||0;b.lastChild.textContent=num;b.dataset.mine=String(state.mine.includes(k));b.title=names[i]+': '+num+' · Всего участников: '+state.total;b.setAttribute('aria-label',names[i]+': '+num+' участников. Отправить реакцию')}))}
function fly(b,i){if(reduced.matches)return;let q=document.querySelectorAll('.rx-float');if(q.length>=28)q[0].remove();let r=b.getBoundingClientRect(),e=el('span','rx-float',emoji[i]);e.setAttribute('aria-hidden','true');e.style.left=r.left+r.width*.4+'px';e.style.top=r.top+'px';document.body.append(e);let dx=(Math.random()-.5)*74;let a=e.animate([{transform:'translate(-50%,0) scale(.8)',opacity:0},{offset:.12,opacity:1},{transform:'translate(calc(-50% + '+dx+'px), -'+Math.min(135,Math.max(72,r.top*.85))+'px) scale(1.12) rotate('+dx*.25+'deg)',opacity:0}],{duration:820,easing:'cubic-bezier(.21,.65,.45,1)'});a.onfinish=a.oncancel=()=>e.remove()}
let actorID=null;try{actorID=localStorage.getItem(storageKey+':id');if(!/^[0-9a-f-]{36}$/i.test(actorID||'')){actorID=crypto.randomUUID();localStorage.setItem(storageKey+':id',actorID)}}catch{actorID=crypto.randomUUID()}
async function rpc(method,k){const res=await fetch(api,{method,mode:'cors',credentials:'omit',headers:{'X-Participant':actorID,...(method==='POST'?{'Content-Type':'application/json'}:{})},cache:'no-store',signal:AbortSignal.timeout(2200),...(method==='POST'?{body:JSON.stringify({reaction:k})}:{})});if(!res.ok)throw Error('unavailable');const x=await res.json();if(!Array.isArray(x.mine)||!x.counts||!Number.isInteger(x.total))throw Error('invalid');return x}
async function readRemote(){if(!api||refreshing||pending.size||document.hidden||current!==7)return;refreshing=true;let v=revision;try{let x=await rpc('GET');if(v===revision){mode='online';state=x;paint()}}catch{if(mode==='pending'){hint.textContent='Счётчик временно недоступен.'}}finally{refreshing=false}}
function tap(i,b){window.courseSfx?.play('reaction',{scenes:[7],reason:'reaction-emoji'});if(window.BackpackFinale)window.BackpackFinale.trigger(b,i);else fly(b,i);let k=keys[i];if(pending.has(k)||state.mine.includes(k))return;
if(!api){localSet.add(k);try{localStorage.setItem(storageKey,JSON.stringify([...localSet]))}catch{}state=loadLocal();paint();sr.textContent='Учтена реакция: '+names[i];return}
pending.add(k);revision++;serial=serial.then(async()=>{try{state=await rpc('POST',k);mode='online';paint();sr.textContent='Учтена реакция: '+names[i]}catch{hint.textContent='Счётчик недоступен. Нажми ещё раз позже.'}finally{pending.delete(k)}})}
function makeR(i){const b=el('button','rx-item');b.type='button';b.append(el('span','rx-glyph',emoji[i]),el('span','rx-count','0'));b.onclick=()=>tap(i,b);return b}
keys.forEach((k,i)=>{normalBtns.push(makeR(i));mobileBtns.push(makeR(i));row.append(normalBtns[i])});if(!api)state=loadLocal();paint();
let poll=0;function sceneUI(){clearInterval(poll);const dual=mobile.matches&&[6,7].includes(current);m.hidden=!dual;m.replaceChildren();spin.tabIndex=mobile.matches?-1:0;normalBtns.forEach(b=>b.tabIndex=mobile.matches?-1:0);if(dual){if(current===6)m.append(sm,om);else m.append(...mobileBtns)}if(current===7){readRemote();poll=setInterval(readRemote,4500)}else{document.querySelectorAll('.rx-float').forEach(e=>e.remove())}if(current!==6)cancelSpin()}
const prev=show;show=function(n){prev(n);sceneUI()};mobile.addEventListener('change',sceneUI);window.addEventListener('storage',()=>{if(!api){state=loadLocal();paint()}});sceneUI();
})();