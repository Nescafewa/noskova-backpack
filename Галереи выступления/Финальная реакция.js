/* Финал · Emil choreograph / interrupt-ui: реакция → шаг → хватка → хвост.
   Не создаём новый голос при повторе, только поверхностный визуальный отклик. */
(()=>{
'use strict';
const scene=document.getElementById('s7'), board=scene?.querySelector('.rx-board');
if(!scene||!board||window.BackpackFinale)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const E=(tag,cl)=>{const el=document.createElement(tag);el.className=cl;return el};
const icon=['🔥','❤️','👍'];
const stage=E('div','sf-stage');stage.setAttribute('aria-hidden','true');scene.append(stage);
const thread=document.createElementNS('http://www.w3.org/2000/svg','svg');
thread.setAttribute('class','sf-thread');thread.setAttribute('viewBox','0 0 1600 900');thread.innerHTML='<path fill="none" stroke="#93785c" stroke-width="5" stroke-linecap="round"/><path fill="none" stroke="#fff2da" stroke-width="2.5" stroke-linecap="round"/>';stage.append(thread);
const text=E('span','rx-sr');text.setAttribute('role','status');board.append(text);
const birdRoot='Комплект для расстановки/Шкибик/';
const walk=E('img','sf-walker'),stand=E('img','sf-observer');for(const [im,src] of [[walk,'Шаг влево 1.png'],[stand,'Разворот.png']]){im.alt='';im.draggable=false;im.decoding='async';window.courseAssets.defer(im,birdRoot+src,7);stage.append(im)}
const assets={};for(const [key,name] of Object.entries({left1:'Шаг влево 1.png',left2:'Шаг влево 2.png',right1:'Шаг вправо 1.png',right2:'Шаг вправо 2.png',grab:'Захват нитки.png'})){let im=new Image();window.courseAssets.defer(im,birdRoot+name,7);assets[key]=im}
const pair=[...scene.querySelectorAll(':scope>img')].find(im=>decodeURIComponent(window.courseAssets.path(im)||'').endsWith('/Пара носков.webp'));
const sock=E('img','sf-sock movable-sock'),sockBottom=E('img','sf-sock stationary-sock');
for(const im of [sockBottom,sock]){im.alt='';im.draggable=false;window.courseAssets.defer(im,'Комплект для расстановки/Предметы/Один носок.png',7);stage.insertBefore(im,thread);im.hidden=true}
const moving=E('canvas','sf-return-canvas'),restBird=E('canvas','sf-rest-canvas');moving.width=444;moving.height=276;restBird.width=restBird.height=512;
for(const c of [moving,restBird]){c.hidden=true;stage.append(c)}stage.insertBefore(thread,moving);
if(window.courseMotion.mobile()){moving.width=Math.round(444*.72);moving.height=Math.round(276*.72);restBird.width=restBird.height=Math.round(512*.72)}const mc=moving.getContext('2d'),rc=restBird.getContext('2d');if(moving.width!==444)mc.setTransform(moving.width/444,0,0,moving.height/276,0,0);if(restBird.width!==512)rc.setTransform(restBird.width/512,0,0,restBird.height/512,0,0);
function hasRig(){return typeof H!=='undefined'&&typeof B!=='undefined'&&H.naturalWidth>=960&&B.naturalWidth>=1536}
// Alternate two real gait frames, registering the same beak/foot anchors. Smooth short blend at the strike, no decoding mid-step.
function cleanGrab(im){
 const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0);
 const p=cx.getImageData(0,0,c.width,c.height),a=p.data,orig=new Uint8ClampedArray(a),w=c.width,h=c.height;
 // The source cutout includes broad, low-alpha reddish matte outside the silhouette.
 // Keep solid feather/feet pixels and the 2px antialias edge; clean only external matte.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=(y*w+x)*4,v=orig[i+3];if(v===0||v>=245)continue;let nearby=false;
  for(let dy=-2;dy<=2&&!nearby;dy++)for(let dx=-2;dx<=2;dx++){let xx=x+dx,yy=y+dy;if(xx>=0&&xx<w&&yy>=0&&yy<h&&orig[(yy*w+xx)*4+3]>=245){nearby=true;break}}
  if(!nearby&&(v<40||(orig[i]>orig[i+1]+18&&orig[i]>orig[i+2]+15)))a[i+3]=0;
 }cx.putImageData(p,0,0);return c
}
let grabClean=null;
function drawPose(im,w=444,h=272,x=0,y=0,opacity=1){if(!im?.naturalWidth)return;mc.globalAlpha=opacity;mc.drawImage(im===assets.grab?(grabClean??=cleanGrab(im)):im,x,y,w,h);mc.globalAlpha=1}
function steps(t,weight,dir=-1){if(window.courseMotion.mobile()){fixedPose(dir<0?'left1':'right1');return}const first=assets[dir<0?'left1':'right1'],second=assets[dir<0?'left2':'right2'];mc.clearRect(0,0,444,276);
 const gait=(t/(weight>.8?170:245))%2,idx=Math.floor(gait),u=gait%1,k=smooth((u-.66)/.34);const a=idx?second:first,b=idx?first:second;
 drawPose(a);drawPose(b,444,272,0,0,k);
}
let mobilePose='';function fixedPose(name){if(window.courseMotion.mobile()){if(name==='left2')name='left1';if(name==='right2')name='right1';if(mobilePose===name)return;mobilePose=name;}mc.clearRect(0,0,444,276);const im=assets[name];if(name==='turn'){let w=159;drawPose(im,w,272,(444-w)/2,0)}else if(name==='grab'){drawPose(im,444,206,0,65)}else drawPose(im)}
function turnCrouched(progress){if(window.courseMotion.mobile()){fixedPose('grab');return}mc.clearRect(0,0,444,276);const im=assets.grab,k=smooth(progress),dir=k<.5?1:-1,scale=.73+.27*Math.abs(Math.cos(k*Math.PI));mc.save();mc.translate(222,0);mc.scale(dir*scale,1);drawPose(im,444,206,-222,65);mc.restore()}


// Decode before the first moving frame; retry a transient local-server or decoder failure.
function ready(im){if(im.complete&&im.naturalWidth)return im.decode().catch(()=>{});return im.decode().catch(()=>{if(im.naturalWidth)return;const url=new URL(window.courseAssets.path(im),document.baseURI);url.searchParams.set('frame-retry',String(Date.now()));im.src=url.href;return im.decode()})}

const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>(n=clamp(n),n*n*(3-2*n));
const APPROACH=1750,GRAB=2240,TURN=2700,END_BIRD=6300,TAIL_END=8475,RETURN_START=TAIL_END+1000;
let ticket=0,raf=0,played=false,entered=false,lastRendered=0,returnOverride=null,t0=0,mouseX=0,mouseY=0,turn=0,nod=0,didExit=false,followX=1000,followY=728,targetX=1000,targetY=728,followDir=-1,followLast=0,wall=false,lastPointer=null,followArmed=false;
let sockExitAt=null,returnVisibleAt=null,sockLeft=0,birdLeft=Infinity,sockOutline=[],birdLeftRatio=0;
// Beak tip in the 351px rendered canvas (registered from the original left/right gait pairs).
const beakAnchors={left:{x:6.2,y:67.2},right:{x:343.7,y:68.2}},beakFor=d=>d===1?beakAnchors.right:beakAnchors.left;
let followWanted=-1,pivotStart=0,pivotFrom=-1,pivotTo=-1,lastTurnAt=-Infinity,pointerStageX=null,pointerStageY=null;
let footPhase='',footCycle=-1,turnStepDone=false;
function stopFoot(reason='bird-not-walking'){if(footPhase){footPhase='';footCycle=-1;window.courseSfx?.stopSteps(reason)}}
function footBeat(t,name,period,visible=true){
 if(reduce.matches||!visible){stopFoot();return}
 const index=Math.floor(t/period);
 if(footPhase!==name){footPhase=name;footCycle=index;return}
 if(index!==footCycle){footCycle=index;window.courseSfx?.step(7,name)}
}
function updateFollowTarget(dir){
 if(pointerStageX===null)return;
 const anchor=beakFor(dir),left=Math.max(visibleLeft()+18,Math.min(visibleRight()-369,pointerStageX-anchor.x)),top=Math.max(430,Math.min(617,pointerStageY-anchor.y));
 targetX=left+175.5;targetY=top+215;
}
function paintFollow(dir,scale=1,walkingNow=false,t=0){if(window.courseMotion.mobile()){window.courseMotion.hide(restBird,true);window.courseMotion.hide(stand,true);window.courseMotion.hide(moving,false);window.courseMotion.style(moving,'opacity','1')}else{restBird.hidden=true;stand.hidden=true;moving.hidden=false;moving.style.opacity='1'}if(walkingNow)steps(t,.65,dir);else fixedPose(dir===1?'right2':'left2');
 moving.style.transform='translate3d('+(followX-175.5)+'px,'+(followY-215)+'px,0)'+(scale===1?'':' scaleX('+scale+')');
}

function opaqueOutline(im){const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const cx=c.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0);const a=cx.getImageData(0,0,c.width,c.height).data,points=[];for(let y=0;y<c.height;y++){for(let x=0;x<c.width;x++)if(a[(y*c.width+x)*4+3]>=8){points.push([x/c.width,y/c.height]);break}}return points}
function prepareBounds(){if(window.courseMotion.mobile()){sockOutline=[[0.004137931034482759,0.6707692307692308],[0.005517241379310344,0.6430769230769231],[0.006896551724137931,0.6215384615384615],[0.008275862068965517,0.6092307692307692],[0.012413793103448275,0.5784615384615385],[0.013793103448275862,0.5692307692307692],[0.016551724137931035,0.5538461538461539],[0.020689655172413793,0.5323076923076923],[0.022068965517241378,0.5261538461538462],[0.03586206896551724,0.4676923076923077],[0.05103448275862069,0.4307692307692308],[0.07724137931034483,0.3723076923076923],[0.0993103448275862,0.3353846153846154],[0.10896551724137932,0.32],[0.11310344827586206,0.31384615384615383],[0.12689655172413794,0.29846153846153844],[0.13655172413793104,0.28923076923076924],[0.14344827586206896,0.28307692307692306],[0.16413793103448276,0.2676923076923077],[0.17517241379310344,0.26153846153846155],[0.1889655172413793,0.2553846153846154],[0.19724137931034483,0.2523076923076923],[0.88,0.009230769230769232],[0.16551724137931034,0.9876923076923076],[0.15172413793103448,0.9846153846153847],[0.14206896551724138,0.9815384615384616],[0.13379310344827586,0.9784615384615385],[0.12689655172413794,0.9753846153846154],[0.12137931034482759,0.9723076923076923],[0.10758620689655173,0.963076923076923],[0.10344827586206896,0.96],[0.09241379310344827,0.9507692307692308],[0.07310344827586207,0.9292307692307692],[0.06344827586206897,0.916923076923077],[0.05931034482758621,0.9107692307692308],[0.04827586206896552,0.8923076923076924],[0.028965517241379312,0.8492307692307692],[0.023448275862068966,0.8338461538461538],[0.009655172413793104,0.7846153846153846],[0.005517241379310344,0.7446153846153846],[0.004137931034482759,0.7292307692307692]];birdLeftRatio=0.0045045045045045045;return}sockOutline=opaqueOutline(sock);const pts=opaqueOutline(assets.left1);birdLeftRatio=Math.min(...pts.map(q=>q[0]))}
function visibleSockLeft(x,deg){const w=355,h=w*sock.naturalHeight/sock.naturalWidth,ox=w*.85,oy=h*.30,r=deg*Math.PI/180,c=Math.cos(r),sn=Math.sin(r);if(!sockOutline.length)return x;
 if(window.courseMotion.mobile()){let min=Infinity;for(const p of sockOutline)min=Math.min(min,ox+(p[0]*w-ox)*c-(p[1]*h-oy)*sn);return x+min}return x+Math.min(...sockOutline.map(p=>ox+(p[0]*w-ox)*c-(p[1]*h-oy)*sn))}

function setPhase(phase){if(scene.dataset.finale!==phase)scene.dataset.finale=phase}
function stop(){ticket++;cancelAnimationFrame(raf);raf=0;played=false;entered=false;returnOverride=null;didExit=false;sockExitAt=returnVisibleAt=null;sockLeft=0;birdLeft=Infinity;turn=nod=mouseX=mouseY=0;lastPointer=null;followArmed=false;followWanted=followDir=-1;pivotStart=0;lastTurnAt=-Infinity;pointerStageX=pointerStageY=null;turnStepDone=false;stopFoot('scene-reset');stage.hidden=true;walk.hidden=stand.hidden=moving.hidden=restBird.hidden=true;sock.hidden=sockBottom.hidden=true;if(pair)pair.style.visibility='';thread.style.opacity='0';board.classList.remove('sf-sent');text.textContent='';setPhase('idle');document.querySelectorAll('.sf-bubble').forEach(b=>b.remove())}
function enter(){stop();entered=true;setPhase('armed')}
const observe=new MutationObserver(()=>{if(scene.hidden){if(entered)stop()}else if(!entered)enter()});observe.observe(scene,{attributes:true,attributeFilter:['hidden']});
function spatial(e){const mobile=window.courseMobile?.active;if(scene.hidden||(!mobile&&e.pointerType==='touch')||!e.isTrusted||(mobile&&e.target.closest?.('button,a,input,dialog')))return;const r=mobile?(window.courseMobile.motionRect()||scene.getBoundingClientRect()):scene.getBoundingClientRect(),x=(e.clientX-r.left)*1600/r.width,y=(e.clientY-r.top)*900/r.height,prev=lastPointer;lastPointer=[e.clientX,e.clientY];if(scene.dataset.finale!=='watching')return;
 if(prev&&Math.hypot(e.clientX-prev[0],e.clientY-prev[1])<2)return;
 pointerStageX=x;pointerStageY=y;
 // A generous deadband around the body prevents rapidly alternating direction
 // as the pointer travels near the torso. Direction is chosen only by actual mouse movement.
 if(x>followX+38)followWanted=1;else if(x<followX-38)followWanted=-1;
 updateFollowTarget(followDir);followArmed=true;
 if(!raf){followLast=performance.now();raf=requestAnimationFrame(follow)}}
function follow(now){raf=0;if(!window.courseMotion.frame('s7-follow',now)){raf=requestAnimationFrame(follow);return}if(!entered||scene.hidden||scene.dataset.finale!=='watching'||!followArmed){stopFoot();return}
 const dt=Math.min(65,Math.max(0,now-(followLast||now)));followLast=now;
 if(reduce.matches){followDir=followWanted;updateFollowTarget(followDir);followX=targetX;followY=targetY;paintFollow(followDir);followArmed=false;stopFoot();return}
 // Turn around the body's centre before translating. A short one-piece pivot
 // keeps the body's position fixed rather than teleporting it to the opposite beak anchor.
 if(window.courseMotion.mobile()&&followWanted!==followDir){followDir=followWanted;updateFollowTarget(followDir)}else if(!pivotStart&&followWanted!==followDir&&now-lastTurnAt>=180){pivotStart=now;pivotFrom=followDir;pivotTo=followWanted;stopFoot('bird-pivot')}
 if(pivotStart){const u=clamp((now-pivotStart)/145),scale=1-.16*Math.sin(Math.PI*u);followDir=u<.5?pivotFrom:pivotTo;paintFollow(followDir,scale);if(u<1){raf=requestAnimationFrame(follow);return}pivotStart=0;lastTurnAt=now;updateFollowTarget(followDir)}
 const dx=targetX-followX,dy=targetY-followY,dist=Math.hypot(dx,dy),distance=Math.min(dist,dt*.28,dist*(1-Math.exp(-dt/300)));
 if(dist>3&&dt<=0){raf=requestAnimationFrame(follow);return}
 if(dist>3&&distance>0){
  followX+=dx/dist*distance;followY+=dy/dist*distance;paintFollow(followDir,1,true,now);footBeat(now,'cursor-follow-step',245,distance>.25);raf=requestAnimationFrame(follow)
 }else{followX=targetX;followY=targetY;paintFollow(followDir);stopFoot();if(followWanted!==followDir){raf=requestAnimationFrame(follow);return}followArmed=false}}
document.addEventListener('pointermove',spatial,{passive:true});document.addEventListener('pointerdown',e=>{if(window.courseMobile?.active&&e.pointerType==='touch')spatial(e)},{passive:true});
let mobileBounds=null;const bounds=()=>mobileBounds??=(window.courseMobile?.motionBounds()||{left:0,right:1600});const visibleRight=()=>window.courseMobile?.active?bounds().right:1600,visibleLeft=()=>window.courseMobile?.active?bounds().left:0;for(const e of ['resize','orientationchange'])window.addEventListener(e,()=>{mobileBounds=null});window.visualViewport?.addEventListener('resize',()=>{mobileBounds=null});document.addEventListener('course:scene',()=>{mobileBounds=null});
function observerX(){if(window.courseMobile?.active)return Math.min(1110,visibleRight()-250);const r=scene.getBoundingClientRect(),fire=board.querySelector('.rx-item')?.getBoundingClientRect();return r.width&&fire?.width?Math.max(635,Math.min(1360,((fire.x+fire.width*.5-r.x)/r.width)*1600-71)):1000}
function observer(ms,start){
 const elapsed=Math.max(0,ms-start),r=reduce.matches?1:clamp(elapsed/2140),curve=1-Math.pow(1-r,1.45),base=observerX()+70,foot=728;
 // Begin with the first visible pixel of the left-facing figure just inside the stage.
 const from=visibleRight()+175.5-birdLeftRatio*351-1,track=base+(from-base)*(1-curve);
 birdLeft=track-175.5+birdLeftRatio*351;if(birdLeft<visibleRight()&&returnVisibleAt===null)returnVisibleAt=ms;

 if(window.courseMotion.mobile()){for(const q of [walk,stand,restBird])window.courseMotion.hide(q,true);window.courseMotion.hide(moving,r>=1)}else{walk.hidden=true;moving.hidden=r>=1;stand.hidden=true;restBird.hidden=true}
 if(r<1){const weight=1-smooth((r-.82)/.18);steps(elapsed,weight,-1);moving.style.opacity='1';moving.style.transform='translate3d('+(track-175.5)+'px,'+(foot-215)+'px,0)';footBeat(elapsed,'return-step',weight>.8?170:245,r<.96&&birdLeft<visibleRight())}
 else{stopFoot();followX=targetX=base;followY=targetY=foot;followDir=followWanted=-1;pivotStart=0;lastTurnAt=-Infinity;pointerStageX=pointerStageY=null;followArmed=false;restBird.hidden=stand.hidden=true;moving.hidden=false;moving.style.opacity='1';fixedPose('left2');moving.style.transform='translate3d('+(base-175.5)+'px,'+(foot-215)+'px,0)'}
 setPhase(r>=1?'watching':'returning');return r<1
}
function render(ms){lastRendered=ms;if(window.courseMotion.mobile()){for(const q of [walk,stand,restBird])window.courseMotion.hide(q,true)}else walk.hidden=stand.hidden=restBird.hidden=true;
 const approach=smooth(ms/APPROACH),dep=clamp((ms-TURN)/(END_BIRD-TURN)),out=ms>=END_BIRD;
 const pick=ms>=APPROACH&&ms<GRAB,turning=ms>=GRAB&&ms<TURN;
 const sx=261+((ms>=TURN)?1540*smooth((ms-TURN)/(TAIL_END-TURN)):0),sy=460+155*smooth((ms-TURN)/530);
 if(ms>=APPROACH+170){
  if(pair&&(!window.courseMotion.mobile()||pair.style.visibility!=='hidden'))pair.style.visibility='hidden';if(window.courseMotion.mobile())window.courseMotion.hide(sockBottom,false);else sockBottom.hidden=false;const angle=Math.sin(ms*.017)*1.3*dep;
  sockLeft=visibleSockLeft(sx,angle);
  // Track the real opaque left edge, not the animation's nominal duration.
  if(sockExitAt===null&&sockLeft>=visibleRight())sockExitAt=reduce.matches?TAIL_END:ms;
  if(window.courseMotion.mobile())window.courseMotion.hide(sock,sockExitAt!==null);else sock.hidden=sockExitAt!==null;
  sock.style.transform='translate3d('+sx+'px,'+sy+'px,0) rotate('+angle+'deg)';sockBottom.style.transform='translate3d(261px,505px,0)';
 }
 if(!out){
  if(window.courseMotion.mobile())window.courseMotion.hide(moving,false);else moving.hidden=false;if(!window.courseMotion.mobile()||moving.style.opacity!=='1')moving.style.opacity='1';let bodyX,bodyY,beakX,beakY;
  if(ms<APPROACH){bodyX=visibleRight()+60-(visibleRight()+60-548)*approach;bodyY=505+39*approach;steps(ms,.68,-1);moving.style.transform='translate3d('+(bodyX-8)+'px,'+(bodyY-64-(window.courseMotion.mobile()?0:3*Math.abs(Math.sin(ms*.035))))+'px,0)';footBeat(ms,'final-approach-step',245,bodyX-8<visibleRight()&&approach<.98);}
  else if(pick){stopFoot('sock-grip');bodyX=548;bodyY=542;fixedPose('grab');moving.style.transform='translate3d('+(bodyX-10)+'px,'+(bodyY-176)+'px,0)';}
  else if(turning){const t=smooth((ms-GRAB)/(TURN-GRAB));bodyX=548+5*t;bodyY=542+110*t;turnCrouched(t);moving.style.transform='translate3d('+(bodyX-10)+'px,'+(bodyY-176)+'px,0)';if(t>=.5&&!turnStepDone){turnStepDone=true;window.courseSfx?.step(7,'sock-turn-step')}}
  else{bodyX=900+1120*dep;bodyY=543;steps(ms,1,1);moving.style.transform='translate3d('+(bodyX-342)+'px,'+(bodyY-65-(window.courseMotion.mobile()?0:3*Math.abs(Math.sin(ms*.035))))+'px,0)';footBeat(ms,'sock-carry-step',170,bodyX-342<visibleRight());}
  beakX=ms<GRAB?558:ms<TURN?bodyX+12+329*smooth((ms-GRAB)/(TURN-GRAB)):bodyX+2;beakY=pick?555:turning?bodyY+13:bodyY-22;
  thread.style.opacity=String(smooth((ms-APPROACH-170)/150));if(ms>=APPROACH+170)drawThread(sx+322,sy+65,beakX,beakY,Math.max(5,28*(1-dep)));
  setPhase(ms<TURN?(turning?'turning':pick?'picking':'approaching'):'carrying');return true
 }
 if(window.courseMotion.mobile())window.courseMotion.hide(moving,true);else moving.hidden=true;didExit=true;thread.style.opacity=sockExitAt===null?'1':'0';if(sockExitAt===null)drawThread(sx+322,sy+65,2020+280*clamp((ms-END_BIRD)/(TAIL_END-END_BIRD)),542,12);
 const ret=reduce.matches?RETURN_START:(sockExitAt===null?Infinity:sockExitAt+1000);
 if(ms>=ret){thread.style.opacity='0';return observer(ms,ret)}
 stopFoot('bird-left-stage');setPhase(sockExitAt===null?'thread-leaving':'wait-return');return true
}
function drawThread(x0,y0,x1,y1,slack){const dx=x1-x0,d='M'+x0.toFixed(1)+' '+y0.toFixed(1)+' C'+(x0+.20*dx).toFixed(1)+' '+(y0+slack).toFixed(1)+' '+(x0+.56*dx).toFixed(1)+' '+(y1+slack*1.24).toFixed(1)+' '+x1.toFixed(1)+' '+y1.toFixed(1);for(const path of thread.children)path.setAttribute('d',d)}
function start(){if(played||!entered||scene.hidden)return;mobilePose='';mobileBounds=null;window.courseMotion.reset("s7-main");played=true;const token=++ticket;board.classList.add('sf-sent');setPhase('loading');Promise.all([walk,stand,sock,sockBottom,...Object.values(assets)].map(ready)).then(()=>{if(token!==ticket||scene.hidden)return;prepareBounds();if(window.courseMotion.mobile()&&!grabClean)grabClean=cleanGrab(assets.grab);stage.hidden=false;t0=performance.now();if(reduce.matches){render(RETURN_START);return}
const tick=now=>{raf=0;if(token!==ticket||scene.hidden)return;if(!window.courseMotion.frame('s7-main',now)){raf=requestAnimationFrame(tick);return}if(render(now-t0))raf=requestAnimationFrame(tick);else{text.textContent='Шкибик вернулся и смотрит на курсор.'}};raf=requestAnimationFrame(tick)}).catch(()=>{if(token!==ticket)return;played=false;stage.hidden=true;setPhase('armed');text.textContent='Не удалось загрузить персонажа. Нажми на реакцию ещё раз.'})}
// Clicking after exit is an explicit shortcut, not a new reaction or duplicate vote.
// Return always starts 1000 ms after the sock has cleared the stage.

function bubble(b,i){
let active=document.querySelectorAll('.sf-bubble');if(active.length>=24)active[0].remove();
const rect=b.getBoundingClientRect(), size=Math.max(85,Math.min(225,rect.width*.96)),e=E('span','sf-bubble');e.textContent=icon[i];e.setAttribute('aria-hidden','true');Object.assign(e.style,{left:(rect.left+rect.width/2)+'px',top:(rect.top+rect.height*.42)+'px',fontSize:size+'px'});document.body.append(e);
const drift=(Math.random()-.5)*Math.min(rect.width*1.5,114),rise=Math.max(65,Math.min(rect.top+size,200));
const frames=reduce.matches?[{opacity:.85,transform:'translate(-50%,-50%)'},{opacity:0,transform:'translate(-50%,-50%)'}]:[{opacity:.2,transform:'translate(-50%,-35%) scale(.72)'},{offset:.19,opacity:1,transform:'translate(-50%,-60%) scale(1.38)'},{offset:.47,opacity:.98,transform:'translate(calc(-50% + '+(drift*.36)+'px),calc(-65% - '+(rise*.26)+'px)) scale(1.12)'},{opacity:0,transform:'translate(calc(-50% + '+drift+'px),calc(-60% - '+rise+'px)) scale(.86)'}];
const anim=e.animate(frames,{duration:reduce.matches?190:1160,easing:'cubic-bezier(.23,.65,.34,1)'});anim.onfinish=anim.oncancel=()=>e.remove()
}
function trigger(b,i){if(!entered&&!scene.hidden)enter();bubble(b,i);start()}
window.BackpackFinale={trigger,enter:()=>{if(!entered)enter()},get phase(){return scene.dataset.finale},get elapsed(){return lastRendered},get sockExitAt(){return sockExitAt},get returnVisibleAt(){return returnVisibleAt},get sockLeft(){return sockLeft},get birdLeft(){return birdLeft},get beak(){const a=beakFor(followDir);return {x:followX-175.5+a.x,y:followY-215+a.y,targetX:targetX-175.5+a.x,targetY:targetY-215+a.y,dir:followDir,following:followArmed,pivoting:!!pivotStart}}};
reduce.addEventListener('change',()=>{if(entered&&played&&reduce.matches){ticket++;cancelAnimationFrame(raf);raf=0;stage.hidden=false;render(RETURN_START)}});
if(!scene.hidden)enter();else stop();
})();