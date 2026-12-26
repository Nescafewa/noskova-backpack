
/* Refinements for the local course show. Original art and participant data unchanged. */
(()=>{
'use strict';
const d=document,q=(s,r=d)=>r.querySelector(s),qa=(s,r=d)=>[...r.querySelectorAll(s)],ns='http://www.w3.org/2000/svg',reduce=matchMedia('(prefers-reduced-motion:reduce)'),svg=(tag,attr={})=>{const e=d.createElementNS(ns,tag);for(const [k,v] of Object.entries(attr))e.setAttribute(k,v);return e},el=(tag,cls,txt)=>{let e=d.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const s2=q('#s2'),s3=q('#s3'),s4=q('#s4'),s5=q('#s5');
// Compose physical contents, preserving mutual placement, clipping and animation anchors.
for(const im of qa('#s2>img'))im.classList.add('comp-lift');
for(const im of qa('#s4>img'))im.classList.add('comp-lift');
const albumArt=qa('#s5>img').find(im=>decodeURIComponent(window.courseAssets.path(im)||'').endsWith('/Разворот.webp'));albumArt?.classList.add('comp-lift');
const deskFolder=qa('#s3>img').find(im=>decodeURIComponent(window.courseAssets.path(im)||'').endsWith('/Чёрная папка.png'));deskFolder?.classList.add('comp-lift');


// Only the visible blue pencil case is a physical navigation target here.
const dismiss=()=>{};
const pencil=q('#s2 .sc24-hit');pencil.removeAttribute('title');pencil.setAttribute('aria-label','Вытянуть пенал и открыть ноутбук');
const birdIdle=el('canvas');birdIdle.id='bird2-idle';birdIdle.width=birdIdle.height=512;birdIdle.setAttribute('role','img');birdIdle.setAttribute('aria-label','Шкибик смотрит на курсор');s2.append(birdIdle);
const bc=birdIdle.getContext('2d');let idleFrame=0,yaw=1,pitch=0,tx=1,ty=0,last=0;
function drawIdle(){if(typeof B==='undefined'||!B.complete||!B.naturalWidth||!H.complete||!H.naturalWidth)return false;bc.clearRect(0,0,512,512);bc.drawImage(B,1024,512,512,512,0,0,512,512);bc.save();bc.translate(343+2*yaw,275+2*pitch);bc.rotate(.035*yaw+.025*pitch);bc.drawImage(H,192*Math.round((yaw+1)*2),192*Math.round(pitch+1),192,192,-72,-127,144,135);bc.restore();return true}
function idleTick(now){if(s2.hidden||s2.dataset.busy){idleFrame=0;return}let k=reduce.matches?1:1-Math.exp(-Math.min(80,now-last)/80);last=now;yaw+=(tx-yaw)*k;pitch+=(ty-pitch)*k;if(!drawIdle()||Math.abs(tx-yaw)+Math.abs(ty-pitch)>.003)idleFrame=requestAnimationFrame(idleTick);else idleFrame=0}
function idleStart(){if(window.courseMotion.mobile()){yaw=1;pitch=0;tx=1;ty=0;if(drawIdle())return;}if(!idleFrame){last=performance.now();idleFrame=requestAnimationFrame(idleTick)}}
d.addEventListener('pointermove',e=>{if(window.courseMotion.mobile()||s2.hidden||s2.dataset.busy||e.pointerType==='touch')return;const r=birdIdle.getBoundingClientRect(),dx=e.clientX-r.left-r.width*.68,dy=e.clientY-r.top-r.height*.48,len=Math.max(10,Math.hypot(dx,dy));tx=dx/len;ty=dy/len;idleStart()},{passive:true});
new MutationObserver(()=>{dismiss();if(!s2.hidden&&!s2.dataset.busy)idleStart()}).observe(s2,{attributes:true,attributeFilter:['hidden','data-busy']});idleStart();
d.addEventListener('course:scene',dismiss);
// Folder thumbnails and high-visibility game glyph; keep the existing game logic.
const game=q('#s3 .u23-game-icon'),screen=q('#s3 .g-screen');
if(game&&screen){game.innerHTML='<svg viewBox="0 0 64 44" aria-hidden="true"><rect x="8" y="2" width="48" height="40" rx="10" fill="#f8fbff" stroke="#3975b2" stroke-width="2"/><path d="M25 10v24m14-24v24M16 18h32M16 26h32" stroke="#8db1d6" stroke-width="2"/><path d="m18 10 5 5m0-5-5 5m24 15 5 5m0-5-5 5" stroke="#0066cc" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="22" r="4.5" fill="none" stroke="#b5549e" stroke-width="2.8"/></svg><span>Крестики-нолики</span>';
 const cue=el('span','game-tip');cue.innerHTML='Поиграй <svg viewBox="0 0 38 20" aria-hidden="true"><path d="M2 11c12-6 22-6 33-2M25 3l10 6-10 7" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>';screen.append(cue)}
const gv=q('#gViewer');if(gv){const buttons=qa('figure>button',gv);buttons[0]?.classList.add('g-nav-side','prev');buttons[1]?.classList.add('g-nav-side','next');gv.addEventListener('close',()=>{q('.g-thumbnails',gv)?.replaceChildren()})}
// One anchored, non-modal speech bubble for the actual artwork; no backdrop, no duplicate label.
const names=['Карандаш','Кисточка','Акрил','Игрушка из дерева','Игрушка из глины','Бисер'];
const cards=el('div','case-work-popover');cards.id='caseWork';cards.setAttribute('role','tooltip');cards.hidden=true;
const title=el('h2'),im=el('img','work-image'),desc=el('p');title.id='caseWorkTitle';cards.setAttribute('aria-labelledby',title.id);im.hidden=true;cards.append(title,im,desc);d.body.append(cards);
let opener=null,requestNo=0,mode='hover',pointerKind='mouse',hoverPoint=null,popupFrame=0;const pathName='portfolio/ds-1/Работы из пенала/',preloaded=new Map();
function sourceFor(name){const reducedFile=window.BACKPACK_PENCIL_PREVIEWS?.[name==='Акрил'?'Краска':name];if(reducedFile)return encodeURI(reducedFile);if(name==="Кисточка")return "portfolio/ds-1/%D0%A0%D0%B0%D0%B1%D0%BE%D1%82%D1%8B%20%D0%B4%D0%BB%D1%8F%20%D0%BD%D0%BE%D1%83%D1%82%D0%B1%D1%83%D0%BA%D0%B0/%D0%A2%D0%B2%D0%BE%D1%80%D1%87%D0%B5%D1%81%D1%82%D0%B2%D0%BE/20191113_183102.jpg.webp";const folder=name==='Акрил'?'Краска':name,file=window.PENCIL_WORKS?.[folder];return typeof file==='string'&&file&&!/[\\/:]/.test(file)&&file!=='.'&&file!=='..'?encodeURI(pathName+folder+'/')+encodeURIComponent(file):null}
function prepare(name){let src=sourceFor(name);if(!src)return null;if(!preloaded.has(src)){let photo=new Image();photo.src=src;let ready=photo.decode().then(()=>photo).catch(()=>null);preloaded.set(src,ready)}return {src,ready:preloaded.get(src)}}
function position(){if(cards.hidden||!opener?.isConnected)return;const r=opener.getBoundingClientRect(),w=cards.offsetWidth,h=cards.offsetHeight,anchorX=mode==='hover'&&hoverPoint?hoverPoint.x:r.left+r.width/2,anchorY=mode==='hover'&&hoverPoint?hoverPoint.y:r.top,above=anchorY-h-14>=8,x=Math.max(8,Math.min(innerWidth-w-8,anchorX-w/2)),belowY=mode==='hover'&&hoverPoint?anchorY+14:r.bottom+14,y=above?anchorY-h-14:Math.min(innerHeight-h-8,belowY);cards.style.left=x+'px';cards.style.top=Math.max(8,y)+'px';cards.style.setProperty('--tip-x',Math.max(15,Math.min(w-15,anchorX-x))+'px');cards.classList.toggle('below',!above)}
function trackPointer(e){hoverPoint={x:e.clientX,y:e.clientY};if(!popupFrame)popupFrame=requestAnimationFrame(()=>{popupFrame=0;position()})}
function closeWork(){requestNo++;opener?.removeAttribute('aria-describedby');opener=null;hoverPoint=null;cards.hidden=true;d.body.classList.remove('case-popover-open');}
async function openWork(name,op,kind){if(s4.hidden)return;if(opener===op&&!cards.hidden){mode=kind;return}
 const id=++requestNo;opener?.removeAttribute('aria-describedby');opener=op;mode=kind;title.textContent=name;im.hidden=true;im.removeAttribute('src');desc.hidden=false;desc.textContent='Загрузка…';cards.hidden=false;d.body.classList.add('case-popover-open');op.setAttribute('aria-describedby','caseWork');position();
 let item=prepare(name);
 if(!item){desc.textContent='Пример пока не добавлен.';position();return}
 const ready=await item.ready;if(id!==requestNo||cards.hidden)return;
 if(ready){im.alt='Пример работы: '+name;im.src=item.src;im.hidden=false;desc.hidden=true;position();requestAnimationFrame(position)}else{desc.textContent='Не удалось открыть пример.';position()}
}
function toggleWork(name,b,kind){if(opener===b&&!cards.hidden){closeWork()}else openWork(name,b,kind)}
const zones=qa('#s4 .sc24-items path');
zones.forEach((b,i)=>{const name=names[i];if(!name)return;b.removeAttribute('aria-haspopup');
 b.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch'){trackPointer(e);openWork(name,b,'hover');requestAnimationFrame(()=>{if(opener===b)b.setAttribute('aria-describedby','caseWork')})}});
 b.addEventListener('pointermove',e=>{if(opener===b&&mode==='hover'&&e.pointerType!=='touch')trackPointer(e)},{passive:true});
 b.addEventListener('pointerleave',()=>{if(opener===b&&mode==='hover')closeWork()});
 b.addEventListener('pointerdown',e=>{pointerKind=e.pointerType},true);
 b.addEventListener('focus',()=>{if(pointerKind==='touch')return;openWork(name,b,'keyboard')});
 b.addEventListener('blur',()=>{if(opener===b&&mode==='keyboard')closeWork()});
 b.addEventListener('click',e=>{e.stopImmediatePropagation();if(pointerKind==='touch'||e.detail===0)toggleWork(name,b,'touch');else{trackPointer(e);openWork(name,b,'hover')}},true);
 b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();toggleWork(name,b,'keyboard')}},true)
});
const mobile=el('div','case-mobile');for(const name of names){const b=el('button','',name);b.type='button';b.onclick=()=>toggleWork(name,b,'touch');mobile.append(b)}d.body.append(mobile);
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&!cards.hidden){e.stopPropagation();closeWork()}},true);d.addEventListener('pointerdown',e=>{if(opener&&!e.target.closest('#s4 .sc24-items path,.case-mobile button'))closeWork()},true);
window.addEventListener('resize',position);d.addEventListener('course:scene',()=>{closeWork();if(!s4.hidden)names.forEach(prepare)});
// A small holiday garland that respects motion reduction and responds to pointer hover.
const gar=svg('svg',{class:'garland',viewBox:'0 0 625 78','aria-hidden':'true'});const defs=svg('defs');gar.append(defs);gar.append(svg('path',{d:'M7 5 Q157 52 310 26 T618 5',fill:'none',stroke:'#526144','stroke-width':'3'}));const colors=['#f4c75b','#ef7667','#87bcd9','#b9d68a'];colors.forEach((color,i)=>{const grad=svg('radialGradient',{id:'garland-light-'+i});grad.append(svg('stop',{offset:0,'stop-color':color,'stop-opacity':.9}),svg('stop',{offset:1,'stop-color':color,'stop-opacity':0}));defs.append(grad)});
for(let i=0;i<13;i++){const x=13+i*49,y=5+25*Math.sin(Math.PI*i/12)+7*Math.sin(Math.PI*i/6),g=svg('g',{class:'bulb',transform:'translate('+x+' '+y+')'}),glow=svg('circle',{r:20,fill:'url(#garland-light-'+i%4+')',class:'shine'});glow.style.animationDelay=(-i*.43)+'s';g.append(glow,svg('rect',{x:-2.5,y:0,width:5,height:5,rx:1.5,fill:'#45543b'}),svg('ellipse',{cy:10,rx:4.6,ry:7,fill:colors[i%4],stroke:'#f4eed4','stroke-width':.8}));gar.append(g)}s4.append(gar);
// Existing media controls: the physical play button stays on the wheel; display scrolls continuously.
const pod=q('#pod5'),track=q('#trackName'),play=q('#toggleTrack');
if(pod&&track&&play){const wrap=el('span','pod-title'),runner=el('span','pod-runner'),first=el('span','pod-copy'),second=el('span','pod-copy');runner.setAttribute('aria-hidden','true');runner.append(first,second);track.before(wrap);wrap.append(track,runner);pod.append(play);
 function songText(){const currentText=track.textContent.includes('Black Sabbath')?'Black Sabbath, Black Sabbath':track.textContent;first.textContent=second.textContent=currentText}
 new MutationObserver(songText).observe(track,{childList:true,characterData:true,subtree:true});songText();
 const media=q('#s5 audio');media?.addEventListener('play',()=>{if(track.textContent.includes('Black Sabbath'))track.textContent='Black Sabbath, Black Sabbath'});}
// The same soundtrack is controlled from other scenes after its first manual start.
// No new audio object, autoplay, position reset or persistence across reload.
const shared=q('#s5 audio'),mini=el('button','course-mini-music');
mini.id='courseMiniMusic';mini.type='button';mini.hidden=true;d.body.append(mini);
let musicStarted=false;
const musicIcon=()=>shared.paused?'<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.3 16 10l-9 5.7z" fill="currentColor"/></svg>':'<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="4.5" width="3" height="11" rx=".8" fill="currentColor"/><rect x="11" y="4.5" width="3" height="11" rx=".8" fill="currentColor"/></svg>';
function alignMusic(){if(mini.hidden)return;let stage=q('main').getBoundingClientRect(),bar=q('#deckNav').getBoundingClientRect(),gap=Math.max(10,stage.width*70/1600);mini.style.right=Math.max(10,innerWidth-stage.right+gap)+'px';mini.style.top=(bar.top+(bar.height-mini.offsetHeight)/2)+'px'}
function syncMusic(){mini.hidden=!musicStarted||current===5;mini.innerHTML=musicIcon();const label=shared.paused?'Продолжить музыку':'Поставить музыку на паузу';mini.setAttribute('aria-label',label);mini.title=label;requestAnimationFrame(alignMusic)}
shared.addEventListener('play',()=>{musicStarted=true;syncMusic()});shared.addEventListener('pause',syncMusic);shared.addEventListener('ended',syncMusic);
mini.addEventListener('click',e=>{e.stopPropagation();if(!musicStarted)return;if(shared.paused)shared.play().catch(()=>{});else shared.pause()});
d.addEventListener('course:scene',syncMusic);window.addEventListener('resize',()=>requestAnimationFrame(alignMusic));syncMusic();
// One chirp audio, click-only. Invisible, accurately bounded buttons above real visible bird art.
if(window.courseSfx){
 function chirpOnce(e){e?.stopPropagation();window.courseSfx.play('chirp',{scenes:[current],reason:'bird-click'})}
 window.courseChirp={get clicks(){return window.courseSfx.stats('chirp')?.clicks||0},get played(){return window.courseSfx.stats('chirp')?.played||0},get paused(){return window.courseSfx.stats('chirp')?.paused??true},get time(){return window.courseSfx.stats('chirp')?.time||0}};
 const hits=new Map(),visible=e=>e&&!e.hidden&&getComputedStyle(e).display!=='none'&&getComputedStyle(e).visibility!=='hidden'&&e.getBoundingClientRect().width>0;
 for(const n of [1,2,3,5,6,7]){const scene=q('#s'+n),bt=el('button','bird-sound-hit');bt.type='button';bt.setAttribute('aria-label','Чириканье Шкибика');bt.hidden=true;bt.addEventListener('click',chirpOnce);scene.append(bt);hits.set(n,bt)}
 const bird4=q('#s4 .dec25-bird-label-hit');if(bird4){bird4.setAttribute('aria-label','Чириканье Шкибика');bird4.addEventListener('click',chirpOnce)}
 let raf=0,last=0;
 function rectFor(n){
  const scene=q('#s'+n),root=q('main').getBoundingClientRect(),scale=root.width/1600,mobile=window.courseMobile?.active,limitH=mobile?root.height/scale:900;
  if(n===1&&window.courseArrival?.cover==='observing'){if(!mobile)return [970,38,255,158];const r=window.courseMobile.coverRect();if(!r)return null;const k=r.width/1600/scale;return [(r.left-root.left)/scale+970*k,(r.top-root.top)/scale+38*k,255*k,158*k]}
  if(n===2&&scene.dataset.busy)return null;
  const target=n===1?q('#s1 .arrival-flight'):n===2?q('#bird2-idle'):n===3?q('#bird3-follow'):n===5?q('#bird5-follow'):n===6?q('#s6 #bird6'):n===7?(q('#s7 .sf-return-canvas:not([hidden])')||(mobile&&scene.dataset.finale==='armed'?q('#s7 .end-bird'):null)):null;
  if(!visible(target)||!scale)return null;
  const r=target.getBoundingClientRect(),rx=(r.left-root.left)/scale,ry=(r.top-root.top)/scale,rw=r.width/scale,rh=r.height/scale;
  const crop=n===1?[.13,.20,.70,.62]:[2,3,5].includes(n)?[.12,.30,.75,.47]:n===6?[.07,.05,.68,.88]:[.03,.03,.94,.94];
  let left=rx+rw*crop[0],top=ry+rh*crop[1],w=rw*crop[2],h=rh*crop[3];
  if(n===3&&!mobile)h=Math.min(h,632-top);
  if(mobile){const target=44/scale;if(w<target){left-=(target-w)/2;w=target}if(h<target){top-=target-h;h=target}}let x=Math.max(0,left),y=Math.max(0,top);w=Math.min(left+w,1600)-x;h=Math.min(top+h,limitH)-y;
  return w>=35&&h>=35?[x,y,w,h]:null
 }
 let timer=0,followUntil=0;
 function update(now){raf=0;timer=0;if(document.hidden)return;const n=current,m=window.courseMotion.mobile();if(m||now-last>55){last=now;
  for(const [id,bt] of hits){if(id!==n){if(!m||!bt.hidden)bt.hidden=true;continue}let box=rectFor(id);if(!m||bt.hidden!==!box)bt.hidden=!box;if(box){let o={left:box[0]+'px',top:box[1]+'px',width:box[2]+'px',height:box[3]+'px'};if(m){for(const [k,v] of Object.entries(o))window.courseMotion.style(bt,k,v)}else Object.assign(bt.style,o)}}
 }if(m){const moving=n===1&&window.courseArrival?.cover!=='observing'||n===2&&!!s2.dataset.busy||n===7&&!['armed','watching','idle'].includes(q('#s7').dataset.finale)||n===7&&now<followUntil;if(moving)timer=setTimeout(()=>update(performance.now()),100)}else raf=requestAnimationFrame(update)}
 function wake(){if(!document.hidden){if(window.courseMotion.mobile()){if(!timer)timer=setTimeout(()=>update(performance.now()),0)}else if(!raf)raf=requestAnimationFrame(update)}}
 d.addEventListener('course:scene',wake);window.addEventListener('resize',wake);window.visualViewport?.addEventListener('resize',wake);d.addEventListener('pointermove',()=>{if(window.courseMotion.mobile()&&current===7){followUntil=performance.now()+700;wake()}},{passive:true});new MutationObserver(wake).observe(q('#s7'),{attributes:true,attributeFilter:['data-finale']});new MutationObserver(wake).observe(s2,{attributes:true,attributeFilter:['data-busy']});
 d.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);clearTimeout(timer);raf=250*0;timer=0}else wake()});wake()
}
})();
