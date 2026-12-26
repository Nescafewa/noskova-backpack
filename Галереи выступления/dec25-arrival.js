/* Frontend sprite rig: immutable source frames, fixed joint and one silhouette per actor.
 * The complete credited source bird is composited in the browser; no generated art or edits to files.
 * Only the wings or the ankles bend. No body swaps / source assignments during a walk.
 */
(()=>{
'use strict';
const d=document, s1=d.querySelector('#s1'),s2=d.querySelector('#s2'), old=d.querySelector('#coverCanvas'),flap=d.querySelector('#coverFlap');
if(!old||!s2||s1.dataset.arrival)return;s1.dataset.arrival='1';
const ctx=old.getContext('2d'),reduce=matchMedia('(prefers-reduced-motion:reduce)'),ns='http://www.w3.org/2000/svg', S=(name,a={})=>{const e=d.createElementNS(ns,name);for(const [k,v] of Object.entries(a))e.setAttribute(k,v);return e},url1='layers/ds-1/01/Исходник посадки.webp',url2='Комплект для расстановки/Шкибик/Шаг вправо 1.png';
const unit=(x)=>Math.max(0,Math.min(1,x)),smooth=(x)=>{x=unit(x);return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t,source=n=>{const i=new Image;i.decoding='async';i.src=n;return i},complete=source(url1),walk=window.courseAssets.defer(new Image(),url2,2);
function gpu(i,mode){
 const el=d.createElement('canvas');const ratio=window.courseMotion.mobile()?.72:1;el.width=Math.round((mode?446:420)*ratio);el.height=Math.round((mode?267:420)*ratio);
 const gl=el.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl)return null;
 const sh=(t,src)=>{const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
 const pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,`precision highp float;
 attribute vec2 a; varying mediump vec2 v; uniform float ft;uniform float step;uniform mediump float kind;
 void main(){v=a;vec2 p=a;
 if(kind<.5){
 // An unbroken connected mesh. Vertices at the wing roots and around the face are stationary.
 float root=mix(.505,.31,smoothstep(.54,.65,p.x));
 float tip=smoothstep(0.,.29,root-p.y);
 float side=smoothstep(.31,.62,p.x)*2.-1.;
 p.x += tip*side*.074*ft; p.y += tip*.145*ft;
 }else{
 // Step amplitude fades continuously from ankle to body, no hard slices or separate feet.
 float ankle=smoothstep(.72,.96,a.y);float leg=mix(-1.,1.,smoothstep(.67,.73,a.x));
 p.x+=leg*.032*ankle*step;p.y-=max(0.,leg*step)*.027*ankle;
 }gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}`));
 gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying mediump vec2 v;uniform sampler2D tex;uniform mediump float kind;
 void main(){vec2 uv=kind<.5?v*vec2(1./3.,.5):v;vec4 c=texture2D(tex,uv);
 if(kind<.5){float spill=c.g-max(c.r,c.b);float a=1.-smoothstep(.15,.65,spill);c.g=mix(c.g,min(c.g,max(c.r,c.b)+.03),smoothstep(.08,.4,spill));c=vec4(c.rgb*a,a);}
 else c=vec4(c.rgb*c.a,c.a);
 gl_FragColor=c;}`));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;
 gl.useProgram(pr);const n=28,pts=[],ix=[];for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)pts.push(x/n,y/n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=y*(n+1)+x;ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}
 let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(pts),gl.STATIC_DRAW);let loc=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 buf=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
 let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);
 gl.uniform1f(gl.getUniformLocation(pr,'kind'),mode);const f=gl.getUniformLocation(pr,'ft'),st=gl.getUniformLocation(pr,'step');
 return {el,paint(t=0){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(f,mode?0:t);gl.uniform1f(st,mode?t:0);gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_SHORT,0)}}}
function fallbackBird(){
 const el=S('svg',{viewBox:'0 0 512 512','aria-hidden':'true'}),defs=S('defs'),f=S('filter',{id:'arrival-key','color-interpolation-filters':'sRGB',x:'0%',y:'0%',width:'300%',height:'200%'});f.append(S('feColorMatrix',{type:'matrix',values:'1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  2 -4 2 1 0'}));defs.append(f);el.append(defs);const im=S('image',{width:'1536',height:'1024',href:url1,filter:'url(#arrival-key)'});el.append(im);return {el,paint(t=0){im.setAttribute('transform','translate(275 216) rotate('+(-2.3*t)+') translate(-275 -216)')}}}
let bird,walker=null,raf=0,flightId=0,headId=0,started=0,yaw=1,pitch=0,tx=1,ty=0,landed=false,coverActive=false,trackingT=0;
function haveAtlases(){return typeof H!=='undefined'&&typeof B!=='undefined'&&H.complete&&H.naturalWidth&&B.complete&&B.naturalWidth}
function rest(alpha=1){ctx.clearRect(0,0,1672,941);if(!haveAtlases())return;ctx.save();ctx.globalAlpha=alpha;ctx.translate(995,-36);ctx.scale(310/512,310/512);ctx.drawImage(B,1024,512,512,512,0,0,512,512);
 ctx.translate(343+2*yaw,275+2*pitch);ctx.rotate(.035*yaw+.025*pitch);ctx.drawImage(H,192*Math.round((yaw+1)*2),192*Math.round(pitch+1),192,192,-72,-127,144,135);ctx.restore();
 ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle='#372319';ctx.font='italic 40px Georgia';ctx.fillText('Шкибик',1300,125);ctx.restore()}
function aim(now){if(!landed||s1.hidden)return;const k=1-Math.exp(-Math.min(80,Math.max(0,now-trackingT))/65);trackingT=now;yaw+=(tx-yaw)*k;pitch+=(ty-pitch)*k;rest();if(Math.abs(tx-yaw)+Math.abs(ty-pitch)>.003)headId=requestAnimationFrame(aim);else headId=0}
const landingTiles=[],blendCanvas=d.createElement('canvas'),blendCtx=blendCanvas.getContext('2d'),restCanvas=d.createElement('canvas'),restCtx=restCanvas.getContext('2d');blendCanvas.width=blendCanvas.height=512;let renderRatio=0;function buffers(){const ratio=window.courseMotion.mobile()?.72:1;if(ratio===renderRatio)return;renderRatio=ratio;old.width=restCanvas.width=Math.round(1672*ratio);old.height=restCanvas.height=Math.round(941*ratio);if(ratio<1){old.style.width='1600px';old.style.height='900px'}else{old.style.removeProperty('width');old.style.removeProperty('height')}ctx.setTransform(old.width/1672,0,0,old.height/941,0,0);restCtx.setTransform(old.width/1672,0,0,old.height/941,0,0)}buffers();matchMedia('(max-width:680px) and (orientation:portrait)').addEventListener('change',()=>{buffers();if(!s1.hidden)arrival()});
function prepareLanding(){for(const [index,shiftX,shiftY] of [[2,-24,8],[3,-33,0],[4,-6,0],[5,0,0]]){const canvas=d.createElement('canvas');canvas.width=canvas.height=512;const c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(complete,index%3*512,Math.floor(index/3)*512,512,512,0,0,512,512);const pix=c.getImageData(0,0,512,512),a=pix.data;for(let i=0;i<a.length;i+=4){const spill=a[i+1]-Math.max(a[i],a[i+2]),alpha=1-smooth((spill-38)/126);a[i+3]*=alpha;if(spill>20)a[i+1]=Math.min(a[i+1],Math.max(a[i],a[i+2])+8)}c.putImageData(pix,0,0);landingTiles.push({canvas,shiftX,shiftY})}}
function paintLanding(ctx,t,x,y){const ms=Math.max(0,t),idx=ms<100?0:ms<335?1:2,k=ms<100?smooth(ms/100):ms<220?0:ms<335?smooth((ms-220)/115):ms<430?0:smooth((ms-430)/130),first=landingTiles[idx],second=landingTiles[idx+1];if(!first||!second)return false;
 blendCtx.clearRect(0,0,512,512);blendCtx.globalCompositeOperation='source-over';blendCtx.globalAlpha=1-k;blendCtx.drawImage(first.canvas,first.shiftX,first.shiftY);blendCtx.globalCompositeOperation='lighter';blendCtx.globalAlpha=k;blendCtx.drawImage(second.canvas,second.shiftX,second.shiftY);blendCtx.globalCompositeOperation='source-over';blendCtx.globalAlpha=1;
 ctx.save();ctx.translate(x,y);ctx.scale(310/512,310/512);ctx.drawImage(blendCanvas,0,0);ctx.restore();return true}
let mobileStage=-1;
function mobileCover(now){
 const t=reduce.matches?2500:Math.max(0,now-started),p=unit(t/1650),e=1-(1-p)*(1-p),xy=mix(-330,995,e),y=-100+64*e-60*Math.sin(p*Math.PI);
 if(t<1660){const pose=t<820?0:1;if(mobileStage!==pose){bird.paint(pose);mobileStage=pose}bird.el.hidden=false;bird.el.style.display="";bird.el.style.opacity="1";bird.el.style.transform="translate3d("+(xy*1600/1672)+"px,"+(y*900/941)+"px,0)";}
 else if(mobileStage<2){mobileStage=2;bird.el.hidden=true;bird.el.style.display="none";ctx.clearRect(0,0,1672,941);paintLanding(ctx,560,995,-36)}
 if(t>=2490){if(haveAtlases()){yaw=1;pitch=0;rest();}landed=true;mobileStage=3;return}
 raf=requestAnimationFrame(coverStep)
}
function mobileFlight(){const el=d.createElement("canvas"),c=el.getContext("2d",{willReadFrequently:true});el.width=el.height=368;let frames=[];for(let i=0;i<2;i++){c.clearRect(0,0,368,368);c.drawImage(complete,i*512,0,512,512,0,0,368,368);const img=c.getImageData(0,0,368,368);let a=img.data;for(let j=0;j<a.length;j+=4){const spill=a[j+1]-Math.max(a[j],a[j+2]);a[j+3]*=1-smooth((spill-38)/126);if(spill>20)a[j+1]=Math.min(a[j+1],Math.max(a[j],a[j+2])+8)}frames.push(img)}return {el,paint(i=0){c.putImageData(frames[i?1:0],0,0)}}}
function coverStep(now){
 if(window.courseLoading)return;if(window.courseMotion.mobile()){if(!s1.hidden&&bird)mobileCover(now);return}
 if(s1.hidden||!bird)return;if(!window.courseMotion.frame("s1-cover",now)){raf=requestAnimationFrame(coverStep);return}const t=reduce.matches?2500:Math.max(0,now-started),p=unit(t/1650),e=1-(1-p)*(1-p),xy=mix(-330,995,e),y=-100+64*e-60*Math.sin(p*Math.PI);
 const landing=smooth((t-1390)/270),settle=Math.max(0,t-1660),restMix=haveAtlases()?smooth((t-2335)/155):0;
 if(!window.courseMotion.mobile()||landing<1)bird.paint((.5-.5*Math.cos(t*2*Math.PI/350))*(1-smooth((p-.76)/.24)));bird.el.hidden=false;bird.el.style.display='';bird.el.style.transform='translate3d('+(xy*1600/1672)+'px,'+(y*900/941)+'px,0)';bird.el.style.opacity=String(1-landing);
 ctx.clearRect(0,0,1672,941);if(landing>0){ctx.save();ctx.globalAlpha=landing;paintLanding(ctx,settle,xy,y);ctx.restore()}
 if(restMix>0){
 // Keep the final complete source silhouette until the head-tracking atlas is ready.
 if(restMix>=1)rest();else{restCtx.clearRect(0,0,1672,941);restCtx.drawImage(old,0,0,1672,941);rest(restMix);ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=1-restMix;ctx.drawImage(restCanvas,0,0,1672,941);ctx.restore()}
 }
 if(t>=2490&&restMix>=1){landed=true;bird.el.hidden=true;bird.el.style.display='none';trackingT=performance.now();headId=requestAnimationFrame(aim);return}
 if(!s1.hidden)raf=requestAnimationFrame(coverStep)}

function arrival(){window.courseMotion.reset("s1-cover");cancelAnimationFrame(raf);cancelAnimationFrame(headId);headId=0;mobileStage=-1;landed=false;tx=yaw=1;ty=pitch=0;ctx.clearRect(0,0,1672,941);started=performance.now();if(bird&&!s1.hidden)coverStep(started)}
function coverChanged(){if(window.courseLoading)return;if(s1.hidden){cancelAnimationFrame(raf);cancelAnimationFrame(headId);headId=0;coverActive=false;return}if(!coverActive){coverActive=true;arrival()}}
new MutationObserver(coverChanged).observe(s1,{attributes:true,attributeFilter:['hidden']});d.addEventListener('course:loaded',()=>{coverActive=false;coverChanged()});
window.addEventListener('pointermove',e=>{if(window.courseMotion.mobile()||!landed||s1.hidden||e.pointerType==='touch')return;const b=old.getBoundingClientRect(),dx=(e.clientX-b.left)*1672/b.width-1210,dy=(e.clientY-b.top)*941/b.height-80,den=Math.max(11,Math.hypot(dx,dy));tx=dx/den;ty=dy/den;if(!headId){trackingT=performance.now();headId=requestAnimationFrame(aim)}},{passive:true});
d.documentElement.addEventListener('pointerleave',()=>{if(window.courseMotion.mobile())return;tx=ty=0;if(landed&&!headId&&!s1.hidden){trackingT=performance.now();headId=requestAnimationFrame(aim)}});
complete.decode().catch(()=>{}).then(()=>{try{prepareLanding();bird=window.courseMotion.mobile()?mobileFlight():gpu(complete,0)}catch{}if(!bird)bird=fallbackBird();bird.el.classList.add('arrival-flight');bird.el.setAttribute('aria-hidden','true');s1.insertBefore(bird.el,flap);coverChanged()});
let fxTime=-Infinity;
flap.removeAttribute('title');flap.setAttribute('aria-label','Открыть рюкзак за жёлтую застёжку');flap.addEventListener('click',()=>{if(performance.now()-fxTime<450)return;fxTime=performance.now();window.courseSfx?.play('latch',{scenes:[1,2],reason:'cover-latch'});window.courseSfx?.later('cloth',125,{scenes:[1,2],reason:'bag-cloth-opening'})},true);
const arrow=S('svg',{class:'arrival-arrow',viewBox:'0 0 72 63','aria-hidden':'true'});arrow.append(S('path',{d:'M9 6 C36 2 54 22 45 52 M36 41 L44 54 L57 46'}));s2.append(arrow);
const oldBird=s2.querySelector('#sparrow2'),pouch=s2.querySelector('#pouch'),trigger=s2.querySelector('.sc24-hit');let walking=false,moveId=0;
function stable(x,y,angle=0,step=0,scale=1){if(!walker)return;if(!window.courseMotion.mobile())walker.paint(step);const el=walker.el;el.style.transform='translate3d('+(x-392.2)+'px,'+(y-61.9)+'px,0) rotate('+angle+'deg) scale('+scale+')';}
function resetPull(){cancelAnimationFrame(moveId);window.courseSfx?.stopSteps('pull-stopped');walking=false;delete s2.dataset.busy;delete s2.dataset.sc24Phase;pouch.style.transform='';if(walker){stable(425,590,0,0,.76);walker.el.hidden=true;oldBird.style.visibility='hidden'}}
(new Promise(resolve=>{const start=e=>{if(Number(e?.detail?.to||e?.detail?.slide||0)===2){document.removeEventListener("course:transition",start);document.removeEventListener("course:scene",start);resolve()}};document.addEventListener("course:transition",start);document.addEventListener("course:scene",start)})).then(()=>window.courseAssets.load(walk)).then(()=>{if(window.courseMotion.mobile()){walker={el:walk,paint(){}}}else try{walker=gpu(walk,1)}catch{}if(!walker){walker={el:walk,paint(){}}}walker.el.className='arrival-walker';walker.el.setAttribute('aria-hidden','true');s2.insertBefore(walker.el,trigger);resetPull()}).catch(()=>{});
function walkPull(){if(walking||s2.hidden)return;if(!walker){window.courseAssets.load(walk).then(()=>setTimeout(walkPull,35)).catch(()=>window.show(3));return}if(reduce.matches){s2.dataset.sc24Phase='finished';window.courseSfx?.play('extract',{scenes:[2,3],reason:'pull-pencil-case'});window.show(3);return}walking=true;walker.el.hidden=false;s2.dataset.busy='1';let extractionPlayed=false,contact=-1;const st=performance.now(),gripX=parseFloat(pouch.style.left)+4*parseFloat(pouch.style.width)/780+2,gripY=parseFloat(pouch.style.top)+103*parseFloat(pouch.style.width)/780;
 function step(now){if(s2.hidden){resetPull();return}const t=now-st,progress=smooth(t/1450),pull=smooth((t-1520)/1480),phase=t/395*2*Math.PI,walkingEase=smooth(t/175)*(1-smooth((t-1200)/250)),backEase=smooth((t-1540)/220)*(1-smooth((t-2770)/230)),stride=Math.sin(phase)*(walkingEase-backEase*.68),bend=smooth((t-1120)/390);
 const foot=Math.floor(t/(395/2)),walkingNow=walkingEase>.22||backEase>.22;
 if(walkingNow){if(foot!==contact){if(contact>=0)window.courseSfx?.step(2,t<1470?'approach-step':'pull-step');contact=foot}}else{if(contact>=0)window.courseSfx?.stopSteps('pull-paused');contact=-1}
 s2.dataset.sc24Phase=t<1470?'walk':'pull';if(!extractionPlayed&&t>=1520){extractionPlayed=true;window.courseSfx?.play('extract',{scenes:[2,3],reason:'pull-pencil-case'})}const dx=-139*pull;
 stable(mix(425,gripX,progress)+dx,mix(590,gripY,progress)-(window.courseMotion.mobile()?0:Math.pow(Math.sin(phase/2),2)*4.1*walkingEase),window.courseMotion.mobile()?0:-1.35*stride-4.5*bend+Math.sin(phase*.48)*1.35*backEase,stride,mix(.76,1,progress));
 pouch.style.transform='translate3d('+dx+'px,0,0)';if(t<3200)moveId=requestAnimationFrame(step);else{window.courseSfx?.stopSteps('pull-finished');s2.dataset.sc24Phase='finished';window.show(3)}}
 step(st)}
trigger.onclick=e=>{e.stopPropagation();walkPull()};s2.onclick=null;
const swapped=new MutationObserver(()=>{if(s2.hidden){resetPull()}else if(walker){stable(425,590,0,0,.76);oldBird.style.visibility='hidden';walker.el.hidden=true}});swapped.observe(s2,{attributes:true,attributeFilter:['hidden']});
window.courseScene24=Object.freeze({...window.courseScene24,pull:walkPull,reset2:resetPull,get phase2(){return s2.dataset.sc24Phase||'idle'}});
reduce.addEventListener('change',()=>{if(!s1.hidden)arrival();if(reduce.matches&&walking){resetPull();window.show(3)}});
window.courseArrival={get cover(){return landed?'observing':'arriving'},get wholeFlight(){return bird?.el.tagName},get walker(){return walker?.el.tagName}};
})();
