(()=>{
'use strict';
const d=window.BACKPACK_GALLERIES;if(!d)return;
const $=s=>document.querySelector(s), make=(tag,cls,txt)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
const button=(cls,txt,desc,fn)=>{let b=make('button',cls,txt);b.type='button';b.title=desc;b.setAttribute('aria-label',desc);b.addEventListener('click',fn);return b};
const pic=(cls,src,alt)=>{let i=make('img',cls);i.alt=alt;i.draggable=false;if(cls==='g-print'){i.loading='lazy';i.decoding='async'}i.src=source(src);return i};
const source=p=>p.split('/').map(encodeURIComponent).join('/');
const findProp=(sel,name)=>[...$(sel).querySelectorAll(':scope > img')].find(i=>decodeURIComponent(window.courseAssets.path(i)).endsWith('/'+name));
const bookFiles=[3,0,1,2,4,5].map(i=>(matchMedia('(max-width:680px) and (orientation:portrait)').matches?window.BACKPACK_DRAWING_PREVIEWS?.[i]:null)||d.drawings[i]);window.courseAssets.reserve(5,source(bookFiles[0]));
const main=$('main'),s3=$('#s3'),s5=$('#s5'),groups=Object.entries(d.folders);
const overlay=make('dialog','g-view');overlay.id='gViewer';overlay.setAttribute('aria-labelledby','gTitle');
const h=make('header'),head=make('div'),kicker=make('p','g-kicker'),h2=make('h2','g-title');h2.id='gTitle';head.append(kicker,h2);
const x=button('','Закрыть','Закрыть просмотр',()=>overlay.close());h.append(head,x);
const fig=make('figure'),image=make('img'),thumbs=make('div','g-thumbnails'),err=make('span','g-status','Не удалось открыть этот файл');err.hidden=true;fig.append(image,err,thumbs);
const foot=make('footer'),back=button('','←','Предыдущее изображение',()=>select(pos-1)),forward=button('','→','Следующее изображение',()=>select(pos+1)),ordinal=make('span');ordinal.setAttribute('aria-live','polite');const gridBack=button('g-grid-back','К папке','Перейти к миниатюрам',()=>grid());foot.append(gridBack,ordinal);fig.append(back,forward);overlay.append(h,fig,foot);document.body.append(overlay);
let files=[],pos=0,focusBack=null,subset='',origin='',mode='image';
image.onerror=()=>{err.hidden=false};image.onload=()=>{err.hidden=true};
function grid(){mode='grid';overlay.classList.add('g-grid-mode');image.hidden=true;back.hidden=forward.hidden=gridBack.hidden=true;thumbs.hidden=false;thumbs.replaceChildren();ordinal.textContent=files.length+' работ';files.forEach((file,i)=>{const b=button('g-thumb','','Открыть работу '+(i+1),()=>{select(i);(forward.disabled?back:forward).focus({preventScroll:true})});const im=pic('',window.BACKPACK_THUMBS?.[file]||file,'Работа '+(i+1));im.loading='lazy';b.append(im,make('span','',String(i+1).padStart(2,'0')));thumbs.append(b)});thumbs.firstElementChild?.focus({preventScroll:true})}
function select(i){if(!files.length)return;mode='image';overlay.classList.remove('g-grid-mode');image.hidden=false;back.hidden=forward.hidden=false;gridBack.hidden=!overlay.classList.contains('is-desk');thumbs.hidden=true;pos=Math.max(0,Math.min(files.length-1,i));err.hidden=true;image.alt=subset+' · '+(pos+1)+' из '+files.length;image.src=source(files[pos]);ordinal.textContent=(pos+1)+' / '+files.length;back.disabled=pos===0;forward.disabled=pos===files.length-1;
if(origin==='book')spreadAt(pos===5?3:Math.ceil(pos/2),false);}
function openGallery(category,title,arr,i=0,opener=document.activeElement,kind=''){if(!arr.length)return;files=arr;focusBack=opener;origin=kind;overlay.classList.toggle('is-book',kind==='book');overlay.classList.toggle('is-desk',category==='Рабочий стол');subset=title;kicker.textContent=category;h2.textContent=title;if(!overlay.open)overlay.showModal();if(category==='Рабочий стол'){window.courseSfx?.play('folder',{scenes:[3],reason:'folder-open'});grid()}else{select(i);x.focus({preventScroll:true})}}
image.addEventListener('click',e=>{if(origin==='book'&&overlay.open)overlay.close();else if(mode==='image'){let r=image.getBoundingClientRect();select(pos+(e.clientX<r.left+r.width/2?-1:1))}});overlay.addEventListener('close',()=>{thumbs.replaceChildren();image.removeAttribute('src');err.hidden=true;if(focusBack?.isConnected)focusBack.focus({preventScroll:true})});
overlay.addEventListener('click',e=>{if(e.target===overlay){const b=overlay.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)overlay.close()}});
overlay.addEventListener('keydown',e=>{if(mode==='image'&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();select(pos+(e.key==='ArrowRight'?1:-1))}else if(mode==='image'&&(e.key==='Home'||e.key==='End')){e.preventDefault();select(e.key==='Home'?0:files.length-1)}});
const mobile=make('div','g-mobile');document.body.append(mobile);
const mobileMQ=matchMedia('(max-width:680px) and (orientation:portrait)');
function drawMobile(){mobile.replaceChildren();mobile.hidden=!mobileMQ.matches||![3,5].includes(current);if(mobile.hidden)return;
if(current===3){if(desk.dataset.open!=="true")mobile.append(button('','Открыть ноутбук','Открыть рабочий стол ноутбука',()=>setDesk(true)));else for(const [name,arr] of groups){let b=button('',name,'Открыть папку '+name,()=>openGallery('Рабочий стол',name,arr,0,b));mobile.append(b)}if(desk.dataset.open==='true')mobile.append(button('','Закрыть ноутбук','Закрыть ноутбук',()=>setDesk(false)))}
if(current===5){mobile.append(button('','‹ Разворот','Предыдущий разворот',()=>spreadAt(spread-1)),button('','Разворот ›','Следующий разворот',()=>spreadAt(spread+1)))}}
const closed=findProp('#s3','Ноутбук закрыт.png');Object.assign(closed.style,{left:'110px',top:'594px',width:'905px'});const oc=button('g-prop','','Открыть ноутбук',()=>setDesk(true));oc.id='gOpenDesk';Object.assign(oc.style,{left:closed.style.left,top:closed.style.top,width:closed.style.width,height:'246px'});oc.append(make('span','g-opennote','Открыть ноутбук ↗'));s3.append(oc);
const desk=make('div','g-desk');desk.id='gDesk';desk.hidden=true;
{const im=make('img','g-device');im.alt='';im.draggable=false;window.courseAssets.defer(im,'Комплект для расстановки/Предметы/Ноутбук открыт.png',3);desk.append(im)}
const screen=make('div','g-screen');screen.append(make('header','','Ноутбук Ксении'),make('div','g-type','Рабочий стол'));const folders=make('div','g-folders');screen.append(folders,make('footer','','Открой папку, чтобы полистать работы'));
const folderIcon='<svg viewBox="0 0 66 48" aria-hidden="true"><path fill="#c59153" d="M3 10a4 4 0 0 1 4-4h17l7 6h26a4 4 0 0 1 4 4v23H3z"/><path fill="#f3d8a5" d="M7 14h50v21H7z"/><path fill="#e6b677" stroke="#b48650" d="M3 17h60l-3 23a4 4 0 0 1-4 3H10a4 4 0 0 1-4-3z"/></svg>';
for(const [name,arr] of groups){let b=button('g-folder','','Папка '+name+' · '+arr.length+' работ',()=>openGallery('Рабочий стол',name,arr,0,b));b.insertAdjacentHTML('afterbegin',folderIcon);b.append(make('span','',name));folders.append(b)}
desk.append(screen,button('g-lid','Закрыть ноутбук','Вернуться к закрытому ноутбуку',()=>setDesk(false)));s3.append(desk);
closed.classList.add('g-closed-art');desk.hidden=false;desk.dataset.open='false';s3.dataset.lid='closed';
const hinge=make('div','g-hinge'),lidArt=desk.querySelector('.g-device').cloneNode();lidArt.alt='';hinge.append(lidArt,screen);desk.querySelector('.g-lid').before(hinge);desk.inert=true;
function setDesk(isOpen){
 desk.dataset.open=String(isOpen);s3.dataset.lid=isOpen?'open':'closed';desk.inert=!isOpen;oc.hidden=isOpen;oc.setAttribute('aria-expanded',String(isOpen));oc.setAttribute('aria-controls','gDesk');
 drawMobile();if(isOpen)(mobileMQ.matches&&!window.courseMobile?.active?mobile.querySelector('button'):folders.querySelector('button'))?.focus({preventScroll:true});else (mobileMQ.matches&&!window.courseMobile?.active?mobile.querySelector('button'):oc)?.focus({preventScroll:true})
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current===3&&!overlay.open&&desk.dataset.open==='true'&&!e.defaultPrevented){e.preventDefault();setDesk(false)}});
// Use the existing original frame art and original gallery for every wall.
for(const n of [5,6]){
 const target=$('#s'+n),sourceFrames=[...$('#s2').querySelectorAll(':scope > img')].filter(el=>decodeURIComponent(window.courseAssets.path(el)).endsWith('/Рамка полароида.png'));
 target.prepend(...sourceFrames.map(el=>el.cloneNode()));
}
for(const n of [2,3,4,5,6,7]){const section=$('#s'+n);const frames=[...section.querySelectorAll(':scope > img')].filter(i=>decodeURIComponent(window.courseAssets.path(i)).endsWith('/Рамка полароида.png'));
frames.forEach((rim,i)=>{if(!d.polaroids[i])return;let b=button('g-frame','','Рассмотреть полароид '+(i+1),e=>{e.stopPropagation();openGallery('Снимки на стене','Полароиды',d.polaroids,i,b)});b.style.cssText=rim.style.cssText;if(i===0)b.style.top=(parseFloat(b.style.top)-27)+'px';if(i===1){b.style.top=(parseFloat(b.style.top)-43)+'px';b.style.left=(parseFloat(b.style.left)+25)+'px'}rim.removeAttribute('style');rim.removeAttribute('id');rim.className='g-rim';rim.alt='';rim.replaceWith(b);const print=make('img','g-print');print.alt='Полароид '+(i+1);print.draggable=false;b.dataset.photoIndex=String(i);window.courseAssets.defer(print,source(window.BACKPACK_POLAROID_PREVIEWS?.[i]||d.polaroids[i]));b.append(print,rim)})}
const spreadNode=make('div','g-spread');spreadNode.id='gSpread';const pages=[];
for(let i=0;i<2;i++){const b=button('g-page','',i?'Следующий разворот':'Предыдущий разворот',()=>spreadAt(spread+(i?1:-1)));let im=make('img');b.append(im);pages.push(b);spreadNode.append(b)}
const pageCtrl=make('div','g-pages'),prev=button('','‹','Предыдущий разворот',()=>spreadAt(spread-1)),next=button('','›','Следующий разворот',()=>spreadAt(spread+1)),spreadCount=make('span','g-spread-count');spreadCount.setAttribute('aria-live','polite');pageCtrl.append(prev,spreadCount,next);spreadNode.append(pageCtrl);s5.insertBefore(spreadNode,$('#pod5'));
const intro=make('article','album-intro');intro.innerHTML='<span>Иллюстрации · личная серия</span><h2>Мои работы<br>по песне<br><i>Black Sabbath</i></h2><p>Эта серия началась с песни «Black Sabbath» одноимённой группы.</p><small>На плеере можно открыть аудиофайл, поставить его на паузу и убавить громкость.</small>';spreadNode.append(intro);
const areas=[button('g-page-zone left','','Предыдущий разворот',()=>spreadAt(spread-1)),button('g-page-zone right','','Следующий разворот',()=>spreadAt(spread+1))];spreadNode.append(...areas);
let spread=0;
const bookIndex=(sheet,side)=>[[null,0],[1,2],[3,4],[5,null]][sheet][side];
const warm=[];function getSheet(i){if(!warm[i]){const im=new Image();im.src=source(bookFiles[i]);warm[i]=im}return warm[i]}
let leaf=null,epoch=0;
function spreadAt(at,animate=true){
 const to=Math.max(0,Math.min(3,at)),last=spread,dir=Math.sign(to-last),token=++epoch;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const apply=()=>{
  if(token!==epoch)return;
  for(const el of [...pages,intro])el.getAnimations().forEach(a=>a.cancel());
  const W=spreadNode.offsetWidth||1215,H=spreadNode.offsetHeight||702;
  const sceneCopy=()=>[...pages,intro].filter(e=>!e.hidden).map(el=>{
    const clone=el.cloneNode(true);clone.removeAttribute('id');clone.tabIndex=-1;
    const top=H*.09,left=W*.123,width=W*.699,height=H*.742;
    Object.assign(clone.style,{position:'absolute',left:100*(el.offsetLeft-left)/width+'%',top:100*(el.offsetTop-top)/height+'%',width:100*el.offsetWidth/width+'%',height:100*el.offsetHeight/height+'%',right:'auto',transform:'none',pointerEvents:'none'});
    return clone;
  });
  const prior=leaf, rewind=!!(prior&&animate&&dir&&!reduce&&prior._other===to&&prior._anims);
  if(prior&&!rewind){prior._anims?.forEach(a=>a.cancel());prior.remove();leaf=null}
  const old=animate&&dir&&!reduce&&!rewind?sceneCopy():null;
  if(animate&&dir&&current===5)window.courseSfx?.play('page',{scenes:[5],reason:'leaf-turn'});spread=to;spreadNode.classList.toggle('panorama',to===3);intro.hidden=to!==0;
  pages.forEach((p,i)=>{const idx=bookIndex(to,i);p.hidden=idx===null;if(idx!==null){p.firstChild.src=source(bookFiles[idx]);p.firstChild.alt=idx===0?'Тень с черепом':idx===5?'Панорамная иллюстрация':('Иллюстрация '+(idx+1));p.setAttribute('aria-label',i?'Следующий разворот':'Предыдущий разворот')}});
  spreadCount.textContent=(to+1)+' / 4';prev.disabled=to===0;next.disabled=to===3;areas[0].disabled=to===0;areas[1].disabled=to===3;pages[0].tabIndex=-1;pages[1].tabIndex=-1;
  s5.dataset.albumEnd=String(to===3);s5.dispatchEvent(new CustomEvent('course:album-spread',{bubbles:true,detail:{spread:to}}));
  if(rewind){
   prior._other=last;prior._anims.forEach(a=>a.reverse());return;
  }
  if(old){
   const fresh=sceneCopy(),shell=make('div','bb-frame');
   shell.setAttribute('aria-hidden','true');shell.inert=true;
   const split=(parent,art,side)=>{
    const window=make('div','bb-copy');window.style.left=side?'-100%':'0';
    // The fixed and folding leaves sample the same original paper, not a cream substitute.
    const paper=make('img','bb-original-paper');paper.alt='';paper.draggable=false;paper.src='Комплект для расстановки/Предметы/Разворот.webp';Object.assign(paper.style,{position:'absolute',left:'-17.59657%',top:'-12.12938%',width:'143.06152%',height:'134.77089%',maxWidth:'none',objectFit:'fill',pointerEvents:'none'});window.append(paper);
    art.forEach(el=>window.append(el.cloneNode(true)));parent.append(window);
   };
   const fixed=(side,art)=>{const h=make('div','bb-half '+(side?'bb-right':'bb-left'));h.style.background='transparent';split(h,art,side);shell.append(h)};
   const fromSide=dir>0?1:0,toSide=1-fromSide;
   fixed(toSide,old);fixed(fromSide,fresh);
   const shadow=make('div','bb-spine-shadow');Object.assign(shadow.style,dir>0?{left:'37%'}:{left:'50%',transform:'scaleX(-1)'});shell.append(shadow);
   const sheet=make('div','bb-leaf '+(fromSide?'bb-right':'bb-left'));
   sheet.style.transformOrigin=fromSide?'left center':'right center';
   const front=make('div','bb-leaf-face bb-leaf-front'),backface=make('div','bb-leaf-face bb-leaf-back');
   split(front,old,fromSide);split(backface,fresh,toSide);
   const gloss=make('div','bb-paper-shadow');front.append(gloss);const reverseGloss=gloss.cloneNode();backface.append(reverseGloss);
   sheet.append(front,backface);shell.append(sheet);spreadNode.append(shell);leaf=shell;
   const opts={duration:to===3||last===3?810:700,easing:'cubic-bezier(.39,.1,.21,1)',fill:'both'};
   // The leaf remains anchored at the spine: the far edge sweeps a full semicircle,
   // using the old recto and the new verso. Direction changes reuse the same timeline.
   const turn=sheet.animate([0,24,88,147,180].map((n,i)=>({offset:[0,.21,.50,.77,1][i],transform:'perspective(2200px) rotateY('+(-dir*n)+'deg)'})),opts);
   const shade=[{opacity:0},{opacity:.7,offset:.49},{opacity:0}];
   const line=shadow.animate(shade,opts), gleam=gloss.animate(shade,opts),backGleam=reverseGloss.animate(shade,opts);
   shell._anims=[turn,line,gleam,backGleam];shell._other=last;
   turn.onfinish=()=>{if(leaf===shell){leaf=null;shell.remove()}};
  }
 };
 const needed=[bookIndex(to,0),bookIndex(to,1)].filter(x=>x!==null).map(getSheet);
 if(!mobileMQ.matches||!animate||!dir||needed.every(im=>im.complete&&im.naturalWidth))apply();else Promise.all(needed.map(im=>im.decode().catch(()=>{}))).then(apply)
}
let bookReady=false;
document.addEventListener('course:scene',e=>{if(e.detail.slide!==5||mobileMQ.matches)return; const nextSpread=Math.min(3,spread+1);for(const i of [bookIndex(nextSpread,0),bookIndex(nextSpread,1)])if(i!==null)getSheet(i)});drawMobile();mobileMQ.addEventListener('change',drawMobile);
const beforeShow=show;show=function(n){if(overlay.open)overlay.close();if(leaf){leaf.remove();leaf=null}beforeShow(n);if(n===5&&!bookReady){bookReady=true;spreadAt(0,false)}drawMobile()};
})();