(()=>{
'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),ns='http://www.w3.org/2000/svg',prefix='Комплект для расстановки/',props=prefix+'Предметы/',birds=prefix+'Шкибик/',url=s=>s.split('/').map(encodeURIComponent).join('/'), rm=matchMedia('(prefers-reduced-motion:reduce)'), bySrc=(n,name)=>[...$('#s'+n).children].find(e=>e.tagName==='IMG'&&decodeURIComponent(window.courseAssets.path(e)).endsWith('/'+name)),assign=(el,obj)=>Object.assign(el.style,obj);
const svg=(tag,attrs={})=>{let el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el};
for(const n of [2,3,4,5,6,7]){$$('#s'+n+' .g-frame').forEach((b,i)=>assign(b,{left:(n===5?[905,1100,1360]:[880,1112,1360])[i]+'px',top:(n===5?[82,51,90]:[92,77,90])[i]+'px',width:[178,181,170][i]+'px'}))}
for(const n of [2,5]){const im=bySrc(n,'Паспорт с билетами.png');window.courseAssets.defer(im,url(props+'Паспорт с билетами — копия.png'),n);im.alt='Паспорт с билетами';assign(im,{left:n===2?'768px':'85px',top:n===2?'605px':'453px',width:n===2?'183px':'138px',height:'auto',transform:'none'})}
// Draw the passport inside the opening: the photographed rim passes in front.
const bag5=bySrc(5,'Рюкзак под носки.webp'),pass5=bySrc(5,'Паспорт с билетами — копия.png');bag5.id='bag5-open';window.courseAssets.defer(bag5,url(props+'Рюкзак открыт боком.webp'),5);bag5.alt='Открытый рюкзак';assign(bag5,{left:'22px',top:'488px',width:'435px'});
assign(pass5,{left:'86px',top:'628px',width:'107px',transform:'none',transformOrigin:'50% 50%'});
const rim5=bag5.cloneNode();rim5.removeAttribute('id');rim5.alt='';rim5.setAttribute('aria-hidden','true');const bagMask=svg('svg',{width:0,height:0,'aria-hidden':'true'});bagMask.style.cssText='position:absolute;pointer-events:none';
const hole=svg('clipPath',{id:'bag5-front-rim',clipPathUnits:'objectBoundingBox'});hole.append(svg('path',{d:'M0 0H1V1H0Z M.296 .156 C.357 .144 .390 .195 .398 .289 C.407 .405 .390 .583 .376 .718 C.363 .816 .344 .891 .306 .906 C.250 .923 .167 .911 .124 .869 C.109 .853 .121 .792 .140 .704 C.159 .594 .184 .468 .211 .359 C.240 .247 .266 .178 .296 .156Z','clip-rule':'evenodd','fill-rule':'evenodd'}));bagMask.append(hole);$('#s5').prepend(bagMask);
rim5.style.clipPath='url(#bag5-front-rim)';rim5.style.pointerEvents='none';pass5.after(rim5);
assign(bySrc(5,'Разворот.webp'),{left:'193px',top:'194px',width:'1215px'});

// Cover just the painted symbols on their blue headers. Original artwork stays on disk.
const oldBird=$('#bird6'),ticket=svg('svg',{id:'bird6',class:'tickets-art',viewBox:'0 0 419 515',role:'img','aria-label':'Шкибик держит два авиабилета'});ticket.style.cssText=oldBird.style.cssText;ticket.style.height='768.2px';
ticket.innerHTML='<defs><linearGradient id="airA" x1="0" y1=".2" x2="1" y2=".8" gradientUnits="objectBoundingBox"><stop stop-color="#388abc"/><stop offset="1" stop-color="#347eb2"/></linearGradient><path id="jetMark" d="M0-18c1.8 0 2.5 2.8 2.5 5.5v6.8L15.5 3v3L2.4 1.8l-.5 9 4.2 4.1v2l-6.1-1.8-6.1 1.8v-2l4.2-4.1-.5-9L-15.5 6V3l13-8.7v-6.8C-2.5-15.2-1.8-18 0-18Z"/></defs>';
ticket.append(svg('image',{'data-course-href':window.courseAssets.path(oldBird),x:0,y:0,width:419,height:515}));
ticket.append(svg('path',{d:'M299 140 L340 146 L345 168 L337 177 L296 167Z',fill:'url(#airA)'}),svg('path',{d:'M361 136 L407 143 L404 174 L356 166Z',fill:'url(#airA)'}));
for(const [x,y] of [[320,157],[381,153]])ticket.append(svg('use',{href:'#jetMark',fill:'#fffaf0',transform:'translate('+x+' '+y+') rotate(68) scale(.85)'}));
oldBird.replaceWith(ticket);
// Comic marks converge on the pocket seam, not the surrounding compositions.
const comic=svg('svg',{viewBox:'0 0 250 120',class:'motion-vibes','aria-hidden':'true'});
for(const points of ['15,31 53,46 18,27','32,11 62,34 36,10','67,4 83,27 71,4','101,0 107,22 106,1','144,0 131,23 140,1','189,4 162,29 184,5','225,19 184,41 224,15','246,42 203,51 245,38','247,72 204,66 247,76','231,101 199,81 233,105','18,96 52,79 15,99','2,62 43,60 0,66'])comic.append(svg('polygon',{points,fill:'#3d2a23'}));$('#pack6').append(comic);
const inertInventory=bySrc(4,'Открытый пенал с вещами.webp');
for(const [name,area] of [['карандаш','polygon(11% 41%,78% 41%,78% 48%,12% 49%)'],['кисть','polygon(9% 49%,72% 48%,75% 55%,13% 58%)'],['ластик','polygon(10% 64%,35% 64%,35% 83%,10% 83%)'],['фигурка тигра','polygon(38% 58%,55% 56%,57% 85%,38% 86%)'],['светлая фигурка','polygon(56% 60%,68% 62%,70% 83%,57% 84%)'],['оранжевая бусина','polygon(69% 59%,79% 59%,83% 72%,73% 78%,68% 72%)'],['синие бусины','polygon(77% 74%,91% 69%,93% 85%,73% 86%)']]){
 const hit=document.createElement('span');hit.className='inventory-layer';hit.title=name;hit.setAttribute('aria-label',name);hit.tabIndex=0;let img=inertInventory.cloneNode();img.removeAttribute('style');img.removeAttribute('id');img.alt='';hit.append(img);assign(hit,{left:inertInventory.style.left,top:inertInventory.style.top,width:'770px',height:(770*444/605)+'px'});hit.style.setProperty('--area',area);inertInventory.after(hit)}
const bird4=$('#sparrow4'),bead=$('#bead');assign(bead,{left:'1150px',top:'798px',width:'41px'});assign(bird4,{transformOrigin:'50% 85%'});
let actions=[],timers=[],raf=0;const after=(fn,t)=>timers.push(setTimeout(fn,t));
const play=(el,kf,opts)=>{const a=el.animate(kf,opts);actions.push(a);return a};
const bounce=()=>{play(bird4,[{rotate:'0deg'},{rotate:'-4.5deg',offset:.4},{rotate:'-2deg',offset:.58},{rotate:'0deg'}],{duration:370,easing:'ease-in-out'});after(()=>play(bead,[{transform:'none'},{transform:'translateX(-4px) rotate(-12deg)'},{transform:'translateX(1px) rotate(3deg)'},{transform:'none'}],{duration:260,easing:'ease-out'}),128)};
function beadScene(){if(window.courseScene24||rm.matches)return;
 play(bead,[{transform:'translateX(-348px) rotate(-740deg)'},{transform:'none'}],{duration:1100,easing:'cubic-bezier(.22,1,.36,1)'});
 function pulse(){if(current!==4||rm.matches)return;bounce();after(pulse,3000)} after(pulse,1180)}
const fin=$('#s7'),endBird=bySrc(7,'Шаг вправо 1.png'),thread=fin.querySelector('svg');endBird.className='end-bird';thread.classList.add('thread-art');thread.style.zIndex='0';endBird.after(thread);thread.before(endBird);
const lines=Array.from(thread.querySelectorAll('path'));
const gait=['Шаг влево 1.png','Шаг влево 2.png','Захват нитки.png','Разворот.png','Шаг вправо 1.png','Шаг вправо 2.png'];gait.forEach(n=>window.courseAssets.reserve(7,url(birds+n)));
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>x*x*(3-2*x);let lastPose='';
function renderFin(ms){
 ms=Math.max(0,ms);
 let approach=clamp(ms/1940),turn=clamp((ms-1940)/550),ret=clamp((ms-2490)/3650),tail=clamp((ms-9140)/1580);
 const phase=approach<1?'approach':turn<1?'grab':ret<1?'leave':tail<1?'after':'done';
 fin.dataset.phase=phase;
 let tipX=1710-(1710-554)*ease(approach),walk=phase==='approach'||phase==='leave',sway=walk?Math.sin(ms*.018)*3:0;
 let pose=phase==='approach'?Math.floor(ms/150)%2:phase==='grab'?2:4+Math.floor(ms/185)%2;
 let file=url(birds+gait[pose]);if(lastPose!==file){endBird.src=file;lastPose=file}
 const wide=phase==='grab'?405:385;
 let by=548,anch=.045; 
 if(phase==='grab'){by=548+5*Math.sin(Math.PI*turn);anch=.088}
 if(phase==='leave'||phase==='after'||phase==='done'){tipX=554+1520*ease(ret);anch=.965}
 let bh=phase==='grab'?wide*209/452:wide*.605,tipRelY=phase==='grab'?.79:.29;
 endBird.style.width=wide+'px';endBird.style.transform='translate3d('+(tipX-anch*wide)+'px,'+(by-tipRelY*bh+sway)+'px,0)';endBird.style.visibility=ret===1?'hidden':'visible';
 let x0=463+1710*ease(tail),x1=phase==='approach'||phase==='grab'?554:tipX;
 let slack=30+70*(1-ret);x1=Math.max(x0+25,x1);
 const dx=x1-x0,path='M'+x0+' 540 C'+(x0+dx*.24)+' '+(550+slack)+' '+(x0+dx*.62)+' '+(560+slack)+' '+x1+' '+(by+sway);
 for(const l of lines)l.setAttribute('d',path);thread.style.opacity=tail>=1?'0':'1';
}
function ending(){window.BackpackFinale?.enter()}
function clean(){cancelAnimationFrame(raf);timers.forEach(clearTimeout);timers=[];actions.forEach(a=>a.cancel());actions=[]}
const previous=show;show=function(n){clean();previous(n);if(n===4)beadScene();if(n===7)ending()};
rm.addEventListener('change',()=>{if([4,7].includes(current))show(current)});
if(current===4)beadScene();if(current===7)ending();
})();