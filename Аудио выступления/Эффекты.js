/* Approved 25.12 Foley bus. Soundtrack is intentionally separate. */
(()=>{
'use strict';
const cfg=window.courseSfxConfig||{},slots=new Map(),timers=new Set(),log=[],active=new Map();
let unlocked=false,seq=0,transitionTo=null;
const scene=()=>Number(document.querySelector('main')?.dataset.scene)||Number(document.querySelector('main>section:not([hidden])')?.id?.slice(1))||1;
const note=(entry)=>{log.push({at:performance.now(),scene:scene(),...entry});if(log.length>250)log.shift()};
const scopes=(o)=>Array.isArray(o?.scenes)?o.scenes:[scene()];
function openGate(e){if(e.isTrusted)unlocked=true}
for(const type of ['pointerdown','keydown','click'])document.addEventListener(type,openGate,true);
for(const [key,c] of Object.entries(cfg)){
 if(!/^(?:\d{2}-[ABC]|10-C-sync|step-paw-[abc])\.wav$/.test(c.file))continue;
 const a=new Audio();a.preload='none';a.src=new URL('Аудио выступления/Выбранные 25.12/'+encodeURIComponent(c.file),document.baseURI).href;a.volume=c.volume;a.loop=false;
 const slot={a,config:c,plays:0,requests:0,token:0};slots.set(key,slot);
 a.addEventListener('play',()=>{if(!active.has(key))return;slot.plays++;const rec=active.get(key);note({event:'play',key,file:c.file,reason:rec.reason,token:rec.token,volume:a.volume})});
 a.addEventListener('ended',()=>{if(active.has(key)){const rec=active.get(key);active.delete(key);note({event:'end',key,reason:rec.reason,token:rec.token})}});
 a.addEventListener('error',()=>{if(active.has(key)){active.delete(key);note({event:'error',key,file:c.file})}});
}
const soundsByScene={1:['latch','chirp'],2:['cloth','extract','setDown','chirp','step1','step2','step3'],3:['folder','click','zipper','chirp'],4:['bead','album','chirp'],5:['page','tickets','chirp'],6:['spinClick','wheel','pocket','chirp'],7:['reaction','chirp','step1','step2','step3']};
function primeScene(n){for(const k of soundsByScene[n]||[]){const a=slots.get(k)?.a;if(a&&a.preload==='none')a.preload='auto'}}
document.addEventListener('course:transition',e=>primeScene(e.detail?.to));
document.addEventListener('course:scene',e=>{if(e.detail?.slide>1)primeScene(e.detail.slide)});
document.addEventListener('pointerdown',()=>primeScene(1),{once:true,capture:true});
function stop(key,reason='stop'){const slot=slots.get(key),rec=active.get(key);if(!slot||!rec)return;
 active.delete(key);slot.token++;slot.a.pause();try{slot.a.currentTime=0}catch{}note({event:'stop',key,reason,token:rec.token})}
function play(key,o={}){
 if(!unlocked||document.hidden)return false;const slot=slots.get(key);if(!slot)return false;
 const allowed=scopes(o);if(!allowed.includes(scene())||(transitionTo!==null&&!allowed.includes(transitionTo)))return false;
 if(active.has(key))stop(key,'restart');
 // Two simultaneous voices at most. Keep the wheel ticking when possible. No queued stale clicks.
 if(o.quiet&&active.size>=2)return false;while(active.size>=2){let victim=[...active.keys()].find(k=>k.startsWith('step'))||[...active.keys()].find(k=>k!=='wheel')||active.keys().next().value;stop(victim,'voice-limit')}
 const token=++seq;slot.token=token;slot.requests++;slot.a.volume=slot.config.volume;try{slot.a.currentTime=0}catch{}
 active.set(key,{scenes:allowed,reason:o.reason||key,token});note({event:'request',key,file:slot.config.file,reason:o.reason||key,token});
 slot.a.play().catch(err=>{if(slot.token===token&&active.has(key)){active.delete(key);note({event:'blocked',key,reason:String(err?.name||err),token})}});
 return true
}
function later(key,delay,o={}){if(!unlocked)return;const t={key,scenes:scopes(o),id:0};t.id=setTimeout(()=>{timers.delete(t);if(t.scenes.includes(scene()))play(key,{...o,scenes:t.scenes})},delay);timers.add(t)}
function clean(n){for(const [key,r] of active)if(!r.scenes.includes(n))stop(key,'scene-change');for(const t of timers)if(!t.scenes.includes(n)){clearTimeout(t.id);timers.delete(t)}}
document.addEventListener('course:scene',e=>{transitionTo=null;clean(e.detail.slide)});
document.addEventListener('course:transition',e=>{transitionTo=e.detail.to;clean(e.detail.to)});
document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const k of [...active.keys()])stop(k,'hidden');for(const t of timers)clearTimeout(t.id);timers.clear()}});
function stats(key){const s=slots.get(key);return s?{clicks:s.requests,played:s.plays,paused:s.a.paused,time:s.a.currentTime}:null}
let stepIndex=0,lastStepAt=-Infinity;
function stopSteps(reason='footstep-stop'){for(const k of [...active.keys()])if(k.startsWith('step'))stop(k,reason)}
function step(n,reason){if(!unlocked||document.hidden||scene()!==n||performance.now()-lastStepAt<120)return false;
 stopSteps('next-foot-contact');if(active.size>=2)return false;lastStepAt=performance.now();const k='step'+(stepIndex++%3+1);return play(k,{scenes:[n],reason,quiet:true})}
window.courseSfx={play,stop,later,stats,step,stopSteps,get history(){return log.map(x=>({...x}))},get active(){return [...active.keys()]},get selected(){return Object.keys(cfg)},get unlocked(){return unlocked}};
// Generic button/mouse feedback: only interface controls. Physics, folder opening,
// album pages, spin, reaction and bird have their own, exclusive event hooks.
document.addEventListener('click',e=>{
 const x=e.target.closest?.('button,[role="button"],#gViewer figure>img');
 if(!x||x.disabled||x.getAttribute('aria-disabled')==='true')return;
 if(x.matches('.g-folder,.u23-pencil-hit,.rx-item,.trip-spin,.bird-sound-hit,.dec25-bird-label-hit,.album-pass-btn,#pocket6,#coverFlap,.sc24-hit,.g-page-zone,.g-page,.g-pages button'))return;
 if(x.closest('.g-mobile')&&((x.getAttribute('aria-label')||'').startsWith('Открыть папку ')||(x.getAttribute('aria-label')||'').includes('разворот')))return;
 if(x.closest('#deckNav')){const n=scene(),target=x.id==='deckNext'?n+1:x.id==='deckBack'?n-1:Number(x.textContent);if((n===3&&target===4)||(n===4&&target===5)||(n===5&&target===6))return;play('click',{scenes:[n,target],reason:'navigation-button'});return}
 if(x.matches('#gOpenDesk,.g-lid,.g-thumb,.g-grid-back,.g-nav-side,#gViewer header button,#gViewer figure>img,.u23-game-icon,.u23-mobile-game,.u23-cell,.u23-restart,.u23-round,.g-frame,#courseMiniMusic,#toggleTrack,#mobPlay,.g-mobile button,.case-mobile button'))play('click',{reason:'interface-click'})
},true);
})();
