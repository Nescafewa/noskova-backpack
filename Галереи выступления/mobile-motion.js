/* Mobile-only pacing. Motion still uses elapsed time; no sequence is skipped. */
(()=>{'use strict';const portrait=matchMedia('(max-width:680px) and (orientation:portrait)'),states=new Map();
const mobile=()=>portrait.matches;
function frame(key,now){
 if(!mobile())return true;let s=states.get(key);
 if(!s||now-s.cb>180){s={cb:now,paint:-1e9,bad:0,low:0};states.set(key,s)}
 const dt=now-s.cb;s.cb=now;
 if(dt>24&&dt<180)s.bad=Math.min(8,s.bad+1);else if(dt<20)s.bad=Math.max(0,s.bad-.25);
 if(s.bad>=3)s.low=now+1400;
 if(now<s.low&&now-s.paint<28)return false;
 s.paint=now;return true
}
const style=(el,k,v)=>{if(el.style[k]!==v)el.style[k]=v},hide=(el,v)=>{if(el.hidden!==v)el.hidden=v};
function busy(n){
 if(!mobile())return false;
 const s=document.getElementById('s'+n);if(!s||s.hidden)return false;
 if(n===1)return window.courseArrival?.cover!=='observing';
 if(n===2)return !!s.dataset.busy;
 if(n===4)return s.dataset.m3Quiet!=='1';
 if(n===5)return s.querySelector('#gSpread')?.getAnimations({subtree:true}).some(a=>a.playState==='running'&&a.effect?.getTiming()?.iterations!==Infinity);
 if(n===6)return !!s.querySelector('.trip-spin:disabled');
 return false
}
window.courseMotion={mobile,frame,style,hide,busy,reset:k=>states.delete(k)};
})();