/* Desktop toy and printed portraits for the unified local presentation. */
(() => {
'use strict';
if (document.getElementById('u23-game')) return;
const scene=document.getElementById('s3'),desk=document.getElementById('gDesk'),gallery=document.getElementById('gViewer'),data=window.BACKPACK_GALLERIES;
if(!scene||!desk||!gallery||!data) return;
const el=(tag,cls,txt)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(txt!=null)x.textContent=txt;return x;};
const btn=(cls,txt,label,fn)=>{const b=el('button',cls,txt);b.type='button';b.setAttribute('aria-label',label);b.title=label;b.addEventListener('click',fn);return b;};
function sheet(id,label){const d=el('dialog','u23-sheet');d.id=id;d.setAttribute('aria-label',label);document.body.append(d);
d.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();d.close();}});
d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();}});return d;}
const photo=sheet('u23-polaroid','Полароид'),photoBody=el('figure','u23-print'),photoImg=el('img'),cap=el('figcaption'),pfoot=el('div','u23-photo-controls');
const captions=['Это я','Это Шкибик','Это мы вместе'];let pi=0,pOpener,gameOpener;
const pclose=btn('u23-round','×','Закрыть полароид',()=>photo.close());
const pp=btn('u23-round','‹','Предыдущий полароид',()=>photoAt(pi-1)),pn=btn('u23-round','›','Следующий полароид',()=>photoAt(pi+1));
const count=el('span','u23-counter');
function photoAt(i){pi=Math.max(0,Math.min(captions.length-1,i));photoImg.src=data.polaroids[pi].split('/').map(encodeURIComponent).join('/');photoImg.alt=cap.textContent=captions[pi];pp.disabled=pi===0;pn.disabled=pi===2;count.textContent=(pi+1)+' / 3';}
photoBody.append(photoImg,cap);cap.setAttribute('aria-live','polite');pfoot.append(pp,count,pn);photo.append(photoBody,pclose,pfoot);
photo.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();photoAt(pi+(e.key==='ArrowRight'?1:-1));}});
photo.addEventListener('close',()=>{if(pOpener?.isConnected)pOpener.focus({preventScroll:true})});
document.querySelectorAll('section:not(#s7) .g-frame').forEach(b=>{const i=data.polaroids.findIndex(f=>f===decodeURIComponent(b.querySelector('.g-print')?.getAttribute('src')||''));if(i<0)return;
b.setAttribute('aria-label','Рассмотреть полароид: '+captions[i]);const wall=el('span','u23-wall-caption',captions[i]);wall.setAttribute('aria-hidden','true');b.append(wall);
b.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();pOpener=b;photoAt(i);if(!photo.open)photo.showModal();pclose.focus({preventScroll:true})},true)});
const game=sheet('u23-game','Крестики-нолики с компьютером'),gameHeader=el('header'),appTag=el('small','u23-app','МИНИ-ИГРА  /  НОУТБУК'),gt=el('h2','','Крестики-нолики'),status=el('p','u23-game-status'),board=el('div','u23-grid'),gclose=btn('u23-round','×','Закрыть игру',()=>game.close()),restart=btn('u23-restart','Новая партия','Начать новую партию',reset);
status.setAttribute('role','status');status.setAttribute('aria-atomic','true');board.setAttribute('role','group');board.setAttribute('aria-label','Игровое поле: три на три');gt.id='u23-game-title';game.setAttribute('aria-labelledby',gt.id);gameHeader.append(appTag,gt,gclose);game.append(gameHeader,status,board,restart);
let marks=Array(9).fill(''),over=false,cpuTimer=0,thinking=false,relaxed=false,missUsed=false;
const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]], cells=[];
const win=a=>wins.find(line=>a[line[0]]&&a[line[0]]===a[line[1]]&&a[line[1]]===a[line[2]]);
function solve(a,p,depth=0){const w=win(a);if(w)return a[w[0]]==='O'?10-depth:depth-10;
const moves=[4,0,2,6,8,1,3,5,7].filter(i=>!a[i]);if(!moves.length)return 0;
return (p==='O'?Math.max:Math.min)(...moves.map(i=>{const b=a.slice();b[i]=p;return solve(b,p==='O'?'X':'O',depth+1);}));}
function paint(){const w=win(marks);over=!!w||marks.every(Boolean);
cells.forEach((c,i)=>{c.textContent=marks[i]==='O'?'О':marks[i]==='X'?'×':'';c.dataset.mark=marks[i];c.classList.toggle('u23-win',!!w?.includes(i));c.setAttribute('aria-disabled',String(over||thinking||!!marks[i]));c.setAttribute('aria-label',('Строка '+(1+Math.floor(i/3))+', столбец '+(1+i%3)+': ')+(marks[i]==='O'?'нолик':marks[i]==='X'?'крестик':'свободно'));});
status.textContent=w?(marks[w[0]]==='X'?'Победа!':'Компьютер выиграл.'):(over?'Ничья!':thinking?'Ход компьютера…':'Твой ход. Ты играешь крестиками.');}
function cpu(){thinking=false;if(!game.open)return;let options=[];for(const i of [4,0,2,6,8,1,3,5,7])if(!marks[i]){const a=marks.slice();a[i]='O';const score=solve(a,'X');const immediateLoss=a.some((v,j)=>{if(v)return false;let t=a.slice();t[j]='X';return !!win(t)});options.push({i,score,immediateLoss})}
 if(!options.length){paint();return}const best=Math.max(...options.map(x=>x.score));let pool=options.filter(x=>x.score===best);
 if(relaxed&&!missUsed&&best<10){const candidates=options.filter(x=>x.score<best&&!x.immediateLoss);if(candidates.length){const closest=Math.max(...candidates.map(x=>x.score));pool=candidates.filter(x=>x.score===closest);missUsed=true}}
 const chosen=pool[Math.floor(Math.random()*pool.length)].i;marks[chosen]='O';paint();}

function human(i){if(over||thinking||marks[i])return;marks[i]='X';paint();if(over)return;thinking=true;paint();cpuTimer=setTimeout(cpu,310);}
function reset(){clearTimeout(cpuTimer);marks=Array(9).fill('');thinking=over=false;relaxed=Math.random()<.2;missUsed=false;game.dataset.strategy=relaxed?'relaxed':'optimal';paint();}
for(let i=0;i<9;i++){const c=btn('u23-cell','','Клетка '+(i+1),()=>human(i));c.addEventListener('keydown',e=>{const delta={ArrowRight:1,ArrowLeft:-1,ArrowDown:3,ArrowUp:-3}[e.key];if(delta){e.preventDefault();cells[(i+delta+9)%9].focus()}});cells.push(c);board.append(c)}
const gameIcon='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M9 2v20m6-20v20M2 9h20M2 15h20M3 3l4 4m0-4L3 7"/><circle cx="18.5" cy="18.7" r="2.15"/></svg>';
function openGame(op){gameOpener=op;game.showModal();reset();cells[0].focus({preventScroll:true})}
function launcher(cls){let b=btn(cls,'','Открыть игру «Крестики-нолики»',()=>openGame(b));b.innerHTML=gameIcon+'<span>Крестики-нолики</span>';return b;}
desk.querySelector('.g-screen').append(launcher('u23-game-icon'));
game.addEventListener('close',()=>{clearTimeout(cpuTimer);if(gameOpener?.isConnected)gameOpener.focus({preventScroll:true})});
const mobile=document.querySelector('.g-mobile');
function mobileButton(){if(!scene.hidden&&!mobile.hidden&&desk.dataset.open==='true'&&!mobile.querySelector('.u23-mobile-game'))mobile.append(launcher('u23-mobile-game'));}
if(mobile){new MutationObserver(mobileButton).observe(mobile,{childList:true});mobileButton();}
const names=Object.keys(data.folders),seen=new Set(),stageViewerTitle=document.getElementById('gTitle'),pouch=[...scene.querySelectorAll(':scope > img')].find(i=>decodeURIComponent(i.getAttribute('src')).endsWith('/Пенал с петлёй.png'));
if(!pouch)return;
const hotspot=btn('u23-pencil-hit','','Открыть пенал и перейти к экрану 4',()=>{if(typeof show==='function')show(4)});hotspot.id='u23-pencil-hit';
Object.assign(hotspot.style,{left:pouch.style.left,top:pouch.style.top,width:pouch.style.width});pouch.classList.add('u23-pencil-art');pouch.after(hotspot);

const rays=document.createElementNS('http://www.w3.org/2000/svg','svg');rays.setAttribute('viewBox','0 0 452 150');rays.setAttribute('class','u23-rays');rays.setAttribute('aria-hidden','true');
rays.innerHTML='<g fill="#fff7cb" stroke="#803f31" stroke-width="1.8" stroke-linejoin="round"><path d="M34 42 3 33l5 9 25 4zM41 29 14 5l3 12 22 16zM58 22 44 0l-1 10 11 14zM405 35l27-25-5 14-19 15zM414 46l34-14-4 10-28 8zM413 59l31 1-6 6-25-3z"/></g>';hotspot.append(rays);
function scanned(){if(!gallery.open||!gallery.classList.contains('is-desk')||!names.includes(stageViewerTitle.textContent))return;
seen.add(stageViewerTitle.textContent);scene.dataset.foldersSeen=String(seen.size);if(seen.size>=1){scene.classList.add('u23-all-folders');resetAim();}}
// Preserve normal head-follow, but use the existing gaze routine to aim at the case while the cue is active.
function resetAim(){if(scene.hidden||!scene.classList.contains('u23-all-folders')||document.querySelector('dialog[open]'))return;
const c=pouch.getBoundingClientRect();if(c.width)document.dispatchEvent(new PointerEvent('pointermove',{clientX:c.left+c.width*.35,clientY:c.top+c.height*.75,pointerType:'mouse'}));}
document.addEventListener('pointermove',e=>{if(e.isTrusted&&!scene.hidden&&scene.classList.contains('u23-all-folders')&&!document.querySelector('dialog[open]')){if(!resetAim.frame)resetAim.frame=requestAnimationFrame(()=>{resetAim.frame=0;resetAim()})}},{passive:true});
new MutationObserver(scanned).observe(gallery,{attributes:true,attributeFilter:['open','class']});gallery.addEventListener('close',resetAim);
new MutationObserver(()=>{if(scene.hidden&&game.open)game.close();if(!scene.hidden)resetAim()}).observe(scene,{attributes:true,attributeFilter:['hidden']});

// Emil: start from the folder that was actually opened; no layout tween, no lockout.
let deskOrigin=null,deskOpenMotion=null;
document.addEventListener('click',e=>{
 const op=e.target.closest?.('.g-folder,.g-mobile button');
 if(!op||!(op.matches('.g-folder')||op.getAttribute('aria-label')?.startsWith('Открыть папку')))return;
 const r=op.getBoundingClientRect();deskOrigin=[r.left+r.width/2,r.top+r.height/2];
},true);
new MutationObserver(()=>{
 if(deskOpenMotion){deskOpenMotion.cancel();deskOpenMotion=null}
 if(!gallery.open||!gallery.classList.contains('is-desk')||!deskOrigin||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const [x,y]=deskOrigin,r=gallery.getBoundingClientRect();
 const px=Math.max(0,Math.min(r.width,x-r.left)),py=Math.max(0,Math.min(r.height,y-r.top));
 deskOpenMotion=gallery.animate([{transformOrigin:px+'px '+py+'px',transform:'scale(.82)',opacity:.56},
 {transformOrigin:px+'px '+py+'px',transform:'scale(1)',opacity:1}],{duration:270,easing:'cubic-bezier(.18,.72,.2,1)'});
}).observe(gallery,{attributes:true,attributeFilter:['open']});
})();
