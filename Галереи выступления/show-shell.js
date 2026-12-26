/* One document for all seven scenes. Emil: transition belongs to the boundary, not each object. */
(() => {
 'use strict';
 const root=document.querySelector('main'), nav=document.getElementById('deckNav'), out=document.querySelector('#deckCount'), curtain=document.querySelector('#sceneCurtain'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const before=show, next=document.querySelector('#deckNext'), back=document.querySelector('#deckBack');
 let mask=null, ticket=0, requested=current, flag=false, unlocked=false;
 const jumps=document.createElement('div');jumps.className='deck-jumps';jumps.hidden=true;jumps.setAttribute('role','group');jumps.setAttribute('aria-label','Перейти к любому экрану завершённой презентации');nav.append(jumps);
 const jumpButtons=Array.from({length:7},(_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;b.setAttribute('aria-label','Перейти к экрану '+(i+1));b.onclick=()=>{if(unlocked)show(i+1)};jumps.append(b);return b});
 function alignNav(){const r=root.getBoundingClientRect(),heading=document.querySelector('#s'+requested+' h1');let x=heading?heading.getBoundingClientRect().left:r.left+r.width*(92/1600);nav.style.setProperty('--deck-left',Math.max(10,x)+'px');nav.style.setProperty('--deck-bottom',Math.max(12,innerHeight-r.bottom+r.height*.045)+'px')}
 window.addEventListener('resize',()=>requestAnimationFrame(alignNav));
 const bounds=v=>Math.max(1,Math.min(7,Number(v)||1));
 function update(n){requested=n;root.dataset.scene=String(n);out.textContent=n+' / 7';out.setAttribute('aria-label','Экран '+n+' из семи');next.disabled=n===7;back.disabled=n===1;if(n===7)unlocked=true;jumps.hidden=!unlocked;for(const [i,b] of jumpButtons.entries()){if(i+1===n)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}alignNav();
   try{history.replaceState(null,'','#'+n)}catch{}
   document.dispatchEvent(new CustomEvent('course:scene',{detail:{slide:n}}));
 }
 function commit(n){const from=current,wasPull=from===2&&document.querySelector('#s2')?.dataset.sc24Phase==='finished';before(n);if(from!==n){const h=document.querySelector('#s'+n+' h1')||document.querySelector('#s'+n);if(h){h.tabIndex=-1;h.focus({preventScroll:true})}}update(n);if(wasPull&&n===3)window.courseSfx?.play('setDown',{scenes:[2,3],reason:'objects-on-table'});}
 async function playMask(to,t){let start=Number.parseFloat(getComputedStyle(curtain).opacity)||0;curtain.style.opacity=String(start);if(mask){mask.cancel();mask=null}
   if(reduce.matches||!t){curtain.style.opacity=String(to);return}
   const a=curtain.animate([{opacity:start},{opacity:to}],{duration:t,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});mask=a;
   try{await a.finished;if(mask===a){curtain.style.opacity=String(to);a.cancel();mask=null}}catch{}
 }
 show=async function(n){
   if(window.courseLoading)return;n=bounds(n);if(n===current&&!flag){before(n);update(n);return}
   if(n===requested&&flag)return;
   const key=++ticket;requested=n;flag=true;
   if(n!==current){try{const prepared=window.courseAssets.prepare(n,'high');if(n===5&&!matchMedia('(max-width:680px) and (orientation:portrait)').matches){/* Never lock the desktop album controls behind a full scene download. */await Promise.race([prepared.catch(()=>{}),new Promise(resolve=>setTimeout(resolve,260))])}else await prepared}catch(error){if(key===ticket){flag=false;requested=current;console.warn('Сцена ещё не загрузилась; повторите переход.',error);await playMask(0,0)}return}if(key!==ticket)return}
   document.dispatchEvent(new CustomEvent('course:transition',{detail:{from:current,to:n}}));
   if(current===3&&n===4)window.courseSfx?.play('zipper',{scenes:[3,4],reason:'open-pencil-case'});
   if(current===4&&n===5)window.courseSfx?.play('album',{scenes:[4,5],reason:'open-album'});
   if(current===5&&n===6)window.courseSfx?.play('tickets',{scenes:[5,6],reason:'take-tickets'});
   const time=reduce.matches?0:500;
   if(n!==current){await playMask(1,time);if(key!==ticket)return;commit(n);}
   if(key!==ticket)return;await playMask(0,time);if(key===ticket){flag=false;curtain.style.opacity='0'}
 };
 window.courseGo=n=>show(n);
 back.onclick=()=>show(bounds(requested-1));next.onclick=()=>show(bounds(requested+1));
 window.addEventListener('hashchange',()=>{const n=Number(location.hash.slice(1));if(n>=1&&n<=7&&n!==requested)show(n)});
 window.addEventListener('keydown',e=>{
   if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.repeat||document.querySelector('dialog[open]')||e.target.closest?.('input,select,textarea,[contenteditable="true"],[role="slider"],[role="grid"],#gView:not([hidden])'))return;
   if(e.key==='PageDown'||e.key==='PageUp'){e.preventDefault();show(bounds(requested+(e.key==='PageDown'?1:-1)))}
 });
 update(current);
})();