/* Portrait-only composition. Existing nodes, animation timelines and state are retained.
 * The 1600×900 local coordinate planes are reparented only while the narrow portrait
 * media query matches. Leaving portrait restores exact original siblings and styles. */
(()=>{'use strict';
const D=document, root=D.querySelector('main'), mq=matchMedia('(max-width:680px) and (orientation:portrait)');
const q=(s,r=D)=>r.querySelector(s),qa=(s,r=D)=>[...r.querySelectorAll(s)],scene=n=>q('#s'+n);
let enabled=false,request=0,H=3400;const bookmarks=new Map(),planes=new Map();
const coverTitle=D.createElement('h1');coverTitle.className='mobile-cover-title';coverTitle.textContent='Что у Ксении Носковой в рюкзаке?';coverTitle.hidden=true;
const coverArt=D.createElement('div');coverArt.className='mobile-cover-art';coverArt.setAttribute('aria-hidden','true');
function plane(n,key,z){
 const id=n+'-'+key;
 if(!planes.has(id)){let b=D.createElement('div');b.className='mobile-plane mobile-'+key;b.style.zIndex=z;b.dataset.group=key;scene(n).append(b);planes.set(id,b)}
 return planes.get(id);
}
function add(b,items){
 for(const node of items.filter(Boolean)){
   if(node.parentNode===b)continue;
   if(bookmarks.has(node))continue;
   const mark=D.createComment('mobile-place');node.before(mark);bookmarks.set(node,mark);b.append(node);
 }
}
function at(b,s,x,y){b.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+s+')'}
function srcEnds(n,name){return qa('#s'+n+' img').find(i=>decodeURIComponent(window.courseAssets.path(i)||'').replace(/\.(png|webp)$/i,'').endsWith('/'+name))}
function direct(n,filter){return [...scene(n).children].filter(filter)}
function directImages(n){return direct(n,n=>n.tagName==='IMG')}

// Coordinates from Ksenia's saved 390 x 844 mobile artboard, revision 1.
// No access to the editor at runtime. Every wrapper is removed on leaving portrait.
const approved={"1:bag":[3.5,367,344,296.5,24.2,388.99,344,296.5,0],"1:bird":[117.5,323,176.5,60,116.59,323.39,249.52,84.82,0],"1:cue":[136,446.5,81.5,33,159.28,452.97,81.5,33,0],"1:nav":[11.5,781.5,141,51,11.5,781.5,141,51,0],"1:title":[22.91,43.84,346.61,116.27,22.91,43.84,319.45,148.61,0,{"text":"Что у Ксении Носковой в рюкзаке?","fontSize":43,"lineHeight":38.76,"letterSpacing":-0.61,"font":"Georgia, serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(29, 29, 31)"}],"2:photo1":[21.5,231.5,102.5,111,37.66,193.64,126.51,137,0],"2:photo2":[149,219,98,107.5,229.09,179.67,130.21,142.83,0],"2:photo3":[272.5,232.5,99.5,108.5,141.75,332.77,126.83,138.31,0],"2:bag-back":[266.68,500,280.5,153,225.57,515.49,345.03,188.2,0],"2:laptop":[190.5,587.5,196,55,159.74,626.77,196,55,0],"2:folder":[194,569,190.5,45,181.24,612.6,190.5,45,0],"2:passport":[224.5,565,60,39,195.7,602.2,60,39,0],"2:pencil":[188,532.5,188,48.5,135.94,567.99,219.01,56.5,0],"2:bag-rim":[282.68,500,264.5,153,242.28,518.78,320.09,185.15,0],"2:bird":[8.64,547,99.5,65,-25.14,585.95,116.2,75.91,0],"2:cue":[173.5,518.5,66.5,26.5,115.28,554.68,66.5,26.5,0],"2:nav":[11.5,781.5,141,51,11.5,781.5,141,51,0],"2:title":[22.91,43.84,346.61,97.02,22.91,43.84,356.61,144.35,0,{"text":"Как обычно,у меня\nочень много всего\nс собой...","fontSize":37,"lineHeight":32.34,"letterSpacing":-0.97,"font":"\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(29, 29, 31)"}],"3:laptop":[13.5,283.5,369.5,278,8.05,387.15,379.17,285.27,0],"3:bird":[295.5,250,74.5,51,263.91,650.44,110.41,75.58,0],"3:folder":[170.5,626,202,48.5,181.91,730.36,202,48.5,0],"3:pencil":[179,599.5,164,42.5,190.69,710.88,164,42.5,0],"3:nav":[11.5,781.5,141,51,11.5,781.5,141,51,0],"3:title":[22.91,43.84,346.61,69.37,22.91,43.84,339.34,123.92,0,{"text":"Разнорабочий\nв мире компьютеров","fontSize":37,"lineHeight":34.69,"letterSpacing":-1.04,"font":"\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(29, 29, 31)"}],"4:window":[58.5,186.5,273,177,23.52,167.32,343.11,222.45,0],"4:garland":[61,340.5,261,29,32.79,363.07,321.93,35.77,0],"4:folder":[-16.03,518.5,291.5,69,18.95,585.08,363.01,85.92,0],"4:case":[-0.2,422,217.5,160,68.62,434.41,262.99,193.46,0],"4:bead":[285,553.5,13.5,13.5,210.53,743.05,21.4,21.4,0],"4:bird":[276,490.5,112,71,213.15,655.4,168.71,106.95,0],"4:cue":[219.5,524.5,53.5,22,305.25,621.54,53.5,22,0],"4:nav":[11.5,781.5,141,51,11.5,781.5,141,51,0],"4:title":[22.91,43.84,346.61,63.63,22.91,43.84,350,115.53,0,{"text":"За этим пеналом\nя могу просидеть\nчасами","fontSize":37,"lineHeight":31.82,"letterSpacing":-0.95,"font":"\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(29, 29, 31)"}],"5:album":[6,224,376,231,13.27,403.22,374.32,229.96,0],"5:bag-back":[5.5,511,197,113.5,106.34,622.59,213.36,122.93,0],"5:passport":[32.5,573,55,38.5,150.64,676.41,69.67,48.77,0],"5:bag-rim":[5.5,511.5,197,113,109.98,625.15,208.09,119.36,0],"5:player":[257.58,494.5,137.5,151,35.02,178,181.38,199.18,0],"5:bird":[308,204,49,32.5,271.64,356.73,79.15,52.5,0],"5:music-controls":[198,771.5,192,72.5,174.36,154.23,192,72.5,0],"5:nav":[11.5,781.5,141,51,11.5,781.5,141,51,0],"5:title":[22.91,43.84,346.61,65.72,22.91,43.84,355.7,117.54,0,{"text":"С одной песни началась целая серия","fontSize":37,"lineHeight":32.86,"letterSpacing":-0.98,"font":"\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(29, 29, 31)"}],"6:bag":[195.52,532.5,189,103.5,158.81,647.05,215.46,118,-10],"6:bird":[27.5,477.5,148.5,200.5,29.31,398.4,190.92,257.77,0],"6:destination":[10,225.5,170.5,186,15.46,133.67,159.59,174.1,0],"6:wheel":[182.5,216.5,193,195.5,159.77,224.1,223.19,226.08,0],"6:nav":[11.5,781.5,141,51,11.5,781.5,141,51,0],"6:title":[22.91,43.84,346.61,74.59,22.91,43.84,351.15,128.23,0,{"text":"Билеты в счастливое будущее","fontSize":36,"lineHeight":37.3,"letterSpacing":-1.12,"font":"\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(29, 29, 31)"}],"7:bag":[26,488.5,145,118,15.09,491.23,201.97,164.37,0],"7:socks":[64.5,528.5,102,54.5,64.5,563.05,102,54.5,0],"7:bird":[189,539,116.5,70,260.82,575.37,116.5,70,0],"7:fire":[15,242.5,120.5,98,9.54,276.14,120.5,98,0],"7:heart":[134.5,242.5,120.5,98,131.77,274.32,120.5,98,0],"7:like":[254,242.5,120.5,98,253.09,274.32,120.5,98,0],"7:nav":[11.5,745.5,333,87,11.5,745.5,333,87,0],"7:title":[22.91,43.84,346.61,67.22,22.91,43.84,346.61,67.22,0,{"text":"И это тоже с собой всегда есть...","fontSize":37,"lineHeight":33.91,"letterSpacing":-1.01,"font":"\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(29, 29, 31)"}],"7:subtitle":[22.91,115.06,346.61,24.66,24.73,125.06,346.61,24.66,0,{"text":"Я же Ксения Носкова)","fontSize":25,"lineHeight":24.67,"letterSpacing":-0.6,"font":"\"Segoe UI Variable\", \"Segoe UI\", system-ui, sans-serif","weight":"700","fontStyle":"normal","textAlign":"start","color":"rgb(54, 57, 64)"}]},refW=390,refH=844,U=1600/refW;
const entries=new Map(),held=new Map(),clones=[],mobileTexts=[],oldTitles=[],cleanups=[];
const meta=(n,id)=>approved[n+':'+id];
function affine(n,id,k=0){
 const l=meta(n,id);if(!l)return new DOMMatrix();
 let [x,y,w,h,X,Y,W,Hg,theta]=l;const r=H/U,ratio=r/refH;
 if(n===5&&id==='album'){const shrink=Math.min(1,r*.305/216);X+=W*(1-shrink)/2;W*=shrink;Hg*=shrink;Y=350}
 if(n===5&&id==='bird')Y-=54;
 if(n===5&&id==='player'){X=58;Y=164;W=125;Hg=199.18*W/181.38}
 const scale=W/w;
 return new DOMMatrix().translate(U*(X+W/2),U*(Y*ratio+Hg/2)).rotate(theta).scale(scale,Hg/h).translate(-U*(x+w/2),-U*(y+k*(r-refH)+h/2));
}
const fmt=m=>'matrix('+[m.a,m.b,m.c,m.d,m.e,m.f].map(x=>x.toFixed(8)).join(',')+')';
function register(n,id,parent,list,k,z,other=''){
 if(!parent||!list.length||list.some(x=>!x))return;
 let key=n+':'+id+':'+other, item=entries.get(key);
 if(!item){
  const wrap=D.createElement('div');wrap.className='m26-unit '+(parent.dataset.group?'mobile-'+parent.dataset.group:'')+' '+other;wrap.dataset.register=key;wrap.style.zIndex=z;
  parent.append(wrap);
  for(const e of list){const mark=D.createComment('return registered artwork');e.before(mark);held.set(e,mark);wrap.append(e)}
  item={wrap,parent,n,id,k};entries.set(key,item)
 }
 return item
}
const regFind=(n,id,tag='')=>entries.get(n+':'+id+':'+tag)?.wrap;
function transform(item,d){
 const p=item.parent,pm=p.dataset.group?new DOMMatrix(p.style.transform):new DOMMatrix();
 item.wrap.style.transform=fmt(pm.inverse().multiply(d).multiply(pm))
}
function pcss(e,k,v){e.style.setProperty(k,v,'important')}
function coord25(n,id,v,prop){let l=meta(n,id);return l?.[v]??prop}
function makeText(n,key,old){
 let rec=meta(n,key)?.[9];if(!old||!rec)return;
 const e=D.createElement(key==='title'?'h1':'p');e.className='m26-text';e.textContent=rec.text;scene(n).append(e);mobileTexts.push(e);oldTitles.push([old,old.getAttribute('aria-hidden')]);old.setAttribute('aria-hidden','true');old.classList.add('m26-old-text');
 const V=meta(n,key);for(const [k,v] of Object.entries({left:(V[4]*U)+'px',top:'calc(var(--portrait-height) * '+(V[5]/844)+')',width:V[6]*U+'px',right:'auto',margin:'0',position:'absolute','font-size':rec.fontSize*U+'px','line-height':rec.lineHeight*U+'px','letter-spacing':rec.letterSpacing*U+'px','font-family':rec.font,'font-weight':rec.weight,'font-style':rec.fontStyle,'white-space':'pre-wrap','text-align':rec.textAlign,color:rec.color,'pointer-events':'none','z-index':'8'}))pcss(e,k,v);
}
let augReady=false,regFrame=0,patchClock=0,wasPull=false,baselineBead=null;
function applyApproved(){
 if(!enabled)return;
 if(!augReady){
  for(let n=1;n<=7;n++)makeText(n,'title',q('#s'+n+' h1:not(.m26-text)'));
  makeText(7,'subtitle',q('#s7 .final-beat'));
  augReady=true;
 }
 const gp=(n,name)=>planes.get(n+'-'+name);
 function create(n,id,p,resolve,k,z,tag=''){
  let prev=entries.get(n+':'+id+':'+tag);if(prev)return prev;
  return register(n,id,p,resolve().filter(x=>!!x),k,z,tag)
 }
 // New bag sprite: bottom-right transparent original, with its own registered clasp hit target.
 const c=gp(1,'cover');
 if(c&&c.contains(q('#coverFlap'))){
  create(1,'bird',c,()=>[q('#coverCanvas'),q('#s1 .arrival-flight')],.445,3);
  create(1,'cue',c,()=>[q('#s1 .mac-sense')],.445,4);
  if(!q('#s1 .m26-bag')){
   const bag=D.createElement('div');bag.className='m26-bag';const va=meta(1,'bag'),hw=va[6]*463/568;
   bag.style.cssText='left:'+va[4]*U+'px;top:calc(var(--portrait-height)*'+va[5]/844+' + '+Math.max(0,va[7]-hw)*U/2+'px);width:'+va[6]*U+'px;height:'+hw*U+'px';
   const patch=D.createElement('div');patch.className='m26-clasp';bag.append(patch);scene(1).append(bag);clones.push(bag);
   const flap=q('#coverFlap'),mark=D.createComment('return latch');flap.before(mark);held.set(flap,mark);bag.append(flap);
  }
 }
 // Wall prints: use the actual focusable gallery buttons on both scenes.
 for(const n of [2,3]){
  const arr=qa(':scope>.g-frame',scene(n));
  if(arr.length===3)arr.forEach((f,i)=>{const ph=register(n,'photo'+(i+1),scene(n),[f],i===1?.263:.280,1,'m26-photo p'+(i+1));if(ph){ph.donor=2}})
 }
 const b2=gp(2,'openbag');
 if(b2?.contains(q('#s2 .arrival-walker'))&&!regFind(2,'pencil')){
  let imgs=qa(':scope>img',b2);register(2,'bag-back',b2,[q('#bag2')],.575,0);
  register(2,'laptop',b2,[imgs[1]],.575,1);register(2,'folder',b2,[imgs[2]],.575,2);register(2,'passport',b2,[imgs[3]],.575,3);
  register(2,'pencil',b2,[q('#pouch'),q('#s2 .sc24-hit')],.575,4);register(2,'bag-rim',b2,[imgs[5]],.575,5);
  register(2,'bird',b2,[q('#bird2-idle')],.575,6);register(2,'cue',b2,[q('#s2 .mac-sense')],.575,7);
  register(2,'bird',b2,[q('#s2 .arrival-walker'),q('#s2 .mac-pull-rig')].filter(Boolean),.575,8,'m26-walker');
 }
 const b3=gp(3,'laptop-bird'),l3=gp(3,'laptop'),p3=gp(3,'laptop-case');
 create(3,'laptop',l3,()=>[q('#gDesk'),q('#gOpenDesk'),q('#s3 .g-closed-art')],.335,1);
 create(3,'bird',b3,()=>[q('#bird3-follow')],.260,2);
 create(3,'folder',p3,()=>[srcEnds(3,'Чёрная папка')],.711,1);create(3,'pencil',p3,()=>[q('#s3 .u23-pencil-art'),q('#u23-pencil-hit')],.711,2);
 const win=gp(4,'winter'),p4=gp(4,'pencil');
 const windowUnit=create(4,'window',win,()=>[q('#s4 .rain-window')],.222,1);create(4,'garland',win,()=>[q('#s4 .garland')],.222,2);
 if(windowUnit&&!q('.m3-composite-snow',windowUnit.wrap)){
  const glass=q('#s4 .rain-window'),style=getComputedStyle(glass),snow=D.createElement('div');snow.className='m3-composite-snow';snow.setAttribute('aria-hidden','true');
  Object.assign(snow.style,{left:style.left||'929px',top:style.top||'-181px',width:style.width||'616px',height:style.height||'401px'});
  for(let pane=0;pane<2;pane++){const crop=D.createElement('div');crop.className='m3-snow-pane';for(const cls of ['m3-snow-far','m3-snow-near']){const layer=D.createElement('i');layer.className=cls;crop.append(layer)}snow.append(crop)}
  windowUnit.wrap.append(snow);clones.push(snow)
 }
 create(4,'folder',p4,()=>[q('#s4 .dec25-folder-art'),q('#s4 .sc24-hit')],.5,1);
 create(4,'case',p4,()=>[srcEnds(4,'Открытый пенал с вещами'),q('#s4 .sc24-items')],.5,2);
 create(4,'bird',p4,()=>[q('#s4 .sc24-rig'),q('#s4 .dec25-bird-label-hit')],.5,3);
 create(4,'bead',p4,()=>[q('#s4 .sc24-b')],.5,4);create(4,'cue',p4,()=>[q('#s4 .sc24-peck')],.5,5);
 const a5=gp(5,'album'),p5=gp(5,'passport'),music5=gp(5,'player'),b5=gp(5,'album-bird');
 create(5,'album',a5,()=>[srcEnds(5,'Разворот'),q('#gSpread')],.265,1);
 create(5,'bag-back',p5,()=>[q('#s5 .mobile-passport>img:not(.album-pass-art):not([style*="clip-path"])')],.605,0);
 create(5,'passport',p5,()=>[q('#s5 .album-pass-art'),q('#s5 .album-pass-btn')],.605,2);
 create(5,'bag-rim',p5,()=>[q('#s5 .mobile-passport>img[style*="clip-path"]')],.605,3);
 create(5,'player',music5,()=>[q('#pod5')],.574,1);create(5,'bird',b5,()=>[q('#bird5-follow')],.218,1);
 create(6,'bag',gp(6,'tripbag'),()=>[q('#pack6')],.620,1);
 const birdUnit=create(6,'bird',gp(6,'tickets'),()=>[q('#bird6')],.565,1);
 if(birdUnit&&!q('.m3-ticket-layer',birdUnit.wrap)){
  const art=q('#bird6'),pair=q('.ticket-pair',art),lip=art?.lastElementChild,defs=q('defs',art);
  if(pair&&lip&&lip.tagName.toLowerCase()==='image'&&defs){
   lip.classList.add('m3-original-lip');art.classList.add('m3-ticket-split');
   const overlay=(node,name)=>{
    const outer=art.cloneNode(false);outer.removeAttribute('id');outer.setAttribute('class',name);outer.setAttribute('aria-hidden','true');outer.style.pointerEvents='none';const geometry=getComputedStyle(art);for(const k of ['left','top','width','height'])outer.style[k]=geometry[k];
    const own=defs.cloneNode(true),copy=node.cloneNode(true),ids=[...own.querySelectorAll('[id]')].map(e=>[e.id,e.id+'-'+name]);
    for(const [a,b] of ids){const n=[...own.querySelectorAll('[id]')].find(x=>x.id===a);if(n)n.id=b;for(const item of [copy,...copy.querySelectorAll('*'),...own.querySelectorAll('*')])for(const attr of [...item.attributes]){
      let v=attr.value;if(v.includes('url(#'+a+')'))v=v.split('url(#'+a+')').join('url(#'+b+')');if(v==='#'+a)v='#'+b;if(v!==attr.value)item.setAttribute(attr.name,v)
    }}
    copy.classList.remove('ticket-pair','m3-original-lip');outer.append(own,copy);birdUnit.wrap.append(outer);clones.push(outer)
   };overlay(pair,'m3-ticket-layer');overlay(lip,'m3-ticket-lip')
  }
 }
 const p7=gp(7,'finale');if(!regFind(7,'bag')&&p7){
  const imgs=qa(':scope>img:not(.end-bird)',p7);
  if(imgs.length>=2){
   register(7,'bag',p7,[imgs[0]],.57,0);register(7,'socks',p7,[imgs[1],q('#s7 .thread-art'),q('#s7 .sf-stage')].filter(Boolean),.57,1,'m26-sockstage');
   register(7,'bird',p7,[q('#s7 .end-bird')],.57,2);
  }
 }
 for(const item of entries.values())transform(item,affine(item.donor||item.n,item.id,item.k));
 // Reflow the same real wheel nodes without disturbing spin state or timer.
 const widget=q('#s6 .trip-widget');
 if(widget){
  for(const [id,sel] of [['destination','.trip-copy'],['wheel','.trip-wheel']]){
   let e=q(sel,widget);if(!e)continue;const st=e.style;
   // Relatively positioned flex children retain their baseline. Compose the editor's
   // affine on the outside of the existing slight rotation using a full-width carrier.
   let key='m26-trip-'+id,wrap=q(':scope>.'+key,widget);if(!wrap){wrap=D.createElement('div');wrap.className='m26-trip '+key;let mark=D.createComment('return trip');e.before(mark);held.set(e,mark);e.before(wrap);wrap.append(e);clones.push(wrap)}
   const base=meta(6,id),d=affine(6,id,.265),originX=(id==='destination'?80:80+1440-750),originY=H*.265+370;
   const geom=new DOMMatrix().translate(originX,originY);wrap.style.transform=fmt(geom.inverse().multiply(d).multiply(geom));
  }
  // Delegate the visible circular face to the same real spin button.
  const dial=q('.trip-wheel',widget),spin=q('.trip-spin',widget);
  if(dial&&spin&&!q('.m26-spin-target',dial)){
   const hit=D.createElement('button');hit.type='button';hit.className='m26-spin-target';
   hit.setAttribute('aria-label','Крутить колесо');
   hit.addEventListener('click',e=>{e.stopPropagation();if(!spin.disabled)spin.click()});
   const mirror=()=>{hit.disabled=spin.disabled;hit.setAttribute('aria-label',widget.dataset.winner?'Крутить колесо ещё':'Крутить колесо')};
   mirror();const ob=new MutationObserver(mirror);ob.observe(spin,{attributes:true,attributeFilter:['disabled']});
   cleanups.push(()=>ob.disconnect());dial.append(hit);clones.push(hit)
  }
 }
 if(!scene(7).hidden){
   const title=q('#s7 h1.m26-text'),caption=q('#s7 p.m26-text');
   if(title&&caption)pcss(caption,'top',(title.offsetTop+title.offsetHeight+U*18)+'px');
 }
 requestRegisteredMotion();
}

// The alpha artwork is 504 by 317. The tip is referenced in the flipped 395-unit
// pose and follows the exact same pivot as fourthTime(), at maximum peck.
// Use two stationary zero-size registration marks; read them only on entry or resize.
let beadAlignment=null;
function alignBead(dot,last){
 if(beadAlignment)return beadAlignment;
 const rig=q('#s4 .sc24-rig'),art=q('#s4 #sparrow4');if(!rig||!art)return null;
 const probe=(parent,id)=>{let n=q('.'+id,parent);if(!n){n=D.createElement('i');n.className=id;n.style.cssText='position:absolute;width:0;height:0;pointer-events:none;visibility:hidden';parent.append(n);clones.push(n)}return n};
 const target=probe(rig,'m26-beak-contact'),w=395,a=(matchMedia('(prefers-reduced-motion: reduce)').matches?0:-12)*Math.PI/180,cs=Math.cos(a),sn=Math.sin(a);
 const fx=101,fy=35,px=(.85-.876)*w,py=(.556-.51)*w;
 target.style.left=(parseFloat(art.style.left)+w*.15+fx*(1-cs)+fy*sn+px*cs-py*sn)+'px';
 target.style.top=(parseFloat(art.style.top)+w*.51+fy*(1-cs)-fx*sn+px*sn+py*cs)+'px';
 const dw=Number.parseFloat(dot.style.width),dh=dw*(dot.naturalHeight||138)/(dot.naturalWidth||139);
 // The artwork itself also has a CSS offset. Sample its neutral rendered box,
 // not an approximate sibling's untransformed layout box. All writes settle in
 // this same rAF; no intermediate position is painted.
 dot.style.setProperty('--m26-bead-x',last+'px');dot.style.setProperty('--m26-bead-y','0px');dot.style.setProperty('--m26-bead-r','0deg');
 const t=target.getBoundingClientRect(),b=dot.getBoundingClientRect(),m=regFind(4,'bead'),g=q('#s4 .mobile-plane.mobile-pencil');
 if(!m||!g||scene(4).hidden)return null;
 const scale=(root.getBoundingClientRect().width/1600)*new DOMMatrix(g.style.transform).a*new DOMMatrix(m.style.transform).a;
 if(!(scale>0))return null;
 return beadAlignment={x:(t.left-b.left-b.width/2)/scale-dw*.24,y:(t.top-b.top-b.height/2)/scale+dh*.42};
}

let lastBeadFrame=null;function requestRegisteredMotion(){if(enabled&&!regFrame&&[2,4].includes(Number(root.dataset.scene)))regFrame=requestAnimationFrame(registeredMotion)}
function registeredMotion(now){
 regFrame=0;if(!enabled)return;let active=false;
 const item=entries.get('2:bird:m26-walker');
 if(item){const busy=!!scene(2).dataset.busy;if(busy&&!wasPull)patchClock=now;wasPull=busy;
  if(busy&&!scene(2).hidden){let t=Math.max(0,Math.min(1,(now-patchClock)/1450));active=t<1;t=t*t*(3-2*t);let a=affine(2,'bird',.575),b=affine(2,'pencil',.575);let m=new DOMMatrix(['a','b','c','d','e','f'].map(k=>a[k]+(b[k]-a[k])*t));transform(item,m)}
 }
 const dot=q('#s4 .sc24-b');
 if(dot&&!scene(4).hidden){
  const original=dot.style.transform,match=original.match(/rotate\(([-.\d]+)deg\)/);active=active||scene(4).dataset.sc24Phase==='roll';if(match&&(lastBeadFrame!==original||!beadAlignment)){lastBeadFrame=original;
   const baseU=Math.max(0,Math.min(1,1+Number(match[1])/740)),f=meta(4,'folder'),bead=meta(4,'bead'),r=H/U/844;
   const ex=bead[4]+bead[6]/2,ey=bead[5]*r+bead[7]/2,sx=f[4]+f[6]*.12,sy=f[5]*r+f[7]*.36;
   // The contact in the existing sound recording is 1956 ms. The new diagonal
   // reaches the lower edge of the folder at that same instant. Hermite pieces
   // share their velocity at the join; the final taper settles at the beak.
   const t=1-Math.pow(1-baseU,1/1.45), c=1956/3000, edge=Math.max(.14,Math.min(.65,(f[5]*r+f[7]*.91-sy)/(ey-sy))),
   hermite=(v,a,b,ma,mb)=>{const t=v*v;return (2*t*v-3*t+1)*a+(t*v-2*t+v)*ma+(-2*t*v+3*t)*b+(t*v-t)*mb},
   slope=Math.min(edge/c,(1-edge)/(1-c))*1.45,
   u=t<c?hermite(t/c,0,edge,edge*.72,slope*c):hermite((t-c)/(1-c),edge,1,slope*(1-c),0);
   const pm=planes.get('4-pencil'),local=new DOMMatrix(pm.style.transform),bx=bead[6]/bead[2],by=bead[7]/bead[3];
   const last=(baselineBead??=(parseFloat(q('#s4 #sparrow4').style.left)+395*.15-(parseFloat(dot.style.width)||41)*.64)-parseFloat(dot.style.left));
   const touch=alignBead(dot,last)||{x:0,y:0};dot.style.setProperty('--m26-bead-x',(last+(sx-ex)*(1-u)*U/(local.a*bx)+touch.x*u)+'px');
   dot.style.setProperty('--m26-bead-y',((sy-ey)*(1-u)*U/(local.d*by)+touch.y*u)+'px');dot.style.setProperty('--m26-bead-r',(Number(match[1]))+'deg');
  }
 }
 // The finale's native journey already uses the actual viewport edge. Do not
 // shift its first frame onto the table; keep the same grab and return timings.
 if(active)regFrame=requestAnimationFrame(registeredMotion)
}
function clearApproved(){
 cancelAnimationFrame(regFrame);regFrame=0;wasPull=false;for(const fn of cleanups.splice(0))fn();
 for(const [e,m] of held)if(m.parentNode)m.replaceWith(e);held.clear();for(const item of entries.values())item.wrap.remove();entries.clear();
 for(const e of clones.splice(0))e.remove();for(const e of mobileTexts.splice(0))e.remove();
 for(const [e,a] of oldTitles.splice(0)){e.classList.remove('m26-old-text');if(a===null)e.removeAttribute('aria-hidden');else e.setAttribute('aria-hidden',a)}
 augReady=false
}

function arrange(){
 if(!enabled)return;beadAlignment=null;lastBeadFrame=null;
 H=1600*root.clientHeight/1600; // logical portrait height set below; clientHeight is untransformed
 const h=H;
 // Cover: crop the front-facing original photograph to the bag, retaining its texture.
 // The original transparent animated canvas and the latch stay in registered coordinates.
 const c=plane(1,'cover',2);
 if(!coverArt.parentNode)c.append(coverArt);
 const fly=q('#s1 .arrival-flight');
 if(fly){add(c,[q('#coverCanvas'),fly,q('#coverFlap'),q('#s1 .mac-latch-patch'),q('#s1 .mac-sense')]);}
 at(c,1.72,-1192,h*.445-180*1.72);
 // All of the open bag, mouth rim, pencil, bird and pull path share one local plane.
 const bag=plane(2,'openbag',2),walker=q('#s2 .arrival-walker');
 if(walker){add(bag,[...directImages(2),q('#s2 .sc24-rig'),q('#s2 .mac-pull-rig'),walker,q('#s2 .sc24-hit'),q('#s2 .arrival-arrow'),q('#s2 .mac-sense'),q('#bird2-idle')])}
 at(bag,1.33,-100,h*.575-315*1.33);
 // Preserve actual laptop open/close and folder controls. Move the bird separately to the upper-right corner.
 const desk=plane(3,'laptop',2),bird3=plane(3,'laptop-bird',3),case3=plane(3,'laptop-case',4);
 add(desk,[q('#s3 .g-closed-art'),q('#gOpenDesk'),q('#gDesk')]);
 at(desk,1.68,-130,h*.335-182*1.68);
 add(bird3,[q('#bird3-follow')]);at(bird3,1.13,1120-1070*1.13,h*.260-314*1.13);
 add(case3,[srcEnds(3,'Чёрная папка'),q('#s3 .u23-pencil-art'),q('#u23-pencil-hit')]);
 at(case3,1.48,700-985*1.48,h*.711-580*1.48);
 // Window/garland above the action; all bead and bird trajectory elements remain registered.
 const winter=plane(4,'winter',1),case4=plane(4,'pencil',2);
 add(winter,[q('#s4 .rain-window'),q('#s4 .garland')]);at(winter,1.70,270-929*1.70,h*.222+181*1.70);
 add(case4,[...directImages(4),q('#s4 .sc24-items'),q('#s4 .sc24-rig'),q('#s4 .dec25-bird-label-hit'),q('#s4 .sc24-peck'),q('#s4 .sc24-hit')]);
 at(case4,1.16,-140,h*.500-206*1.16);
 // Album, paper and real album page logic in one plane. Passport bag is a separate object.
 const book=plane(5,'album',2),bag5=plane(5,'passport',3),music=plane(5,'player',3),bird5=plane(5,'album-bird',4);
 add(book,[srcEnds(5,'Разворот'),q('#gSpread')]);at(book,1.27,24-193*1.27,h*.265-124*1.27);
 add(bag5,[q('#s5 .bag5-open'),q('#s5 .album-pass-art'),...direct(5,e=>e.tagName==='IMG'&&decodeURIComponent(window.courseAssets.path(e)||'').endsWith('/Рюкзак открыт боком.webp')),q('#s5 .album-pass-btn')]);at(bag5,1.86,20-22*1.86,h*.605-488*1.86);const bagArt=q('#s5 .bag5-open'),pass=q('#s5 .album-pass-art');if(bagArt?.parentNode===bag5&&pass?.parentNode===bag5&&bagArt.nextElementSibling!==pass)bag5.insertBefore(bagArt,pass);
 add(music,[q('#pod5')]);at(music,1.62,806-1114*1.62,h*.574-480*1.62);
 add(bird5,[q('#bird5-follow')]);at(bird5,1.18,1210-1185*1.18,h*.218+29*1.18);
 // Preserve wheel state; the card and wheel themselves use portrait-only CSS flex geometry.
 const bag6=plane(6,'tripbag',2),bird6=plane(6,'tickets',3);
 add(bag6,[q('#pack6')]);at(bag6,1.34,770-735*1.34,h*.620-491*1.34);
 add(bird6,[q('#bird6')]);at(bird6,1.38,64-106*1.38,h*.565-189*1.38);
 // The motion plane uses the actual width of the screen so the sock exit and one-second delay stay exact.
 const final=plane(7,'finale',2);
 add(final,[...directImages(7),q('#s7 .thread-art'),q('#s7 .sf-stage')]);at(final,1.16,-35,h*.57-290*1.16);
 applyApproved();
}
function setHeight(){
 // Use actual visible viewport including dynamic mobile browser UI.
 const w=D.documentElement.clientWidth||innerWidth,vh=window.visualViewport?.height||innerHeight;
 root.style.setProperty('--portrait-height',Math.round(1600*vh/w)+'px');
 H=Math.round(1600*vh/w);
}
function syncControls(){
 if(!enabled)return;
 // The shared existing buttons are the portrait controls, not a second state.
 const spin=q('#s6 .trip-widget .trip-spin');if(spin)spin.tabIndex=0;
 qa('#s7 .rx-board .rx-item').forEach(b=>b.tabIndex=0);
}
function schedule(){if(!enabled||request)return;request=requestAnimationFrame(()=>{request=0;setHeight();arrange();syncControls()})}
function enter(){if(enabled)return;enabled=true;D.body.classList.add('course-portrait');coverTitle.hidden=false;scene(1).prepend(coverTitle);setHeight();arrange();syncControls()}
function leave(){
 if(!enabled)return;clearApproved();enabled=false;D.body.classList.remove('course-portrait');coverTitle.hidden=true;coverTitle.remove();
 for(const [node,mark] of bookmarks){if(mark.parentNode)mark.replaceWith(node)}
 bookmarks.clear();coverArt.remove();for(const b of planes.values())b.remove();planes.clear();root.style.removeProperty('--portrait-height');
}
function mode(){if(mq.matches){enter();schedule()}else leave()}
mq.addEventListener('change',mode);window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);
D.addEventListener('course:scene',schedule);new MutationObserver(requestRegisteredMotion).observe(scene(2),{attributes:true,attributeFilter:['data-busy']});new MutationObserver(requestRegisteredMotion).observe(scene(4),{attributes:true,attributeFilter:['data-sc24-phase']});
new MutationObserver(records=>{if(enabled&&records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&n.matches?.('.arrival-flight,.arrival-walker,#bird3-follow,#bird5-follow'))))schedule()}).observe(root,{childList:true,subtree:true});
window.courseMobile={get active(){return enabled},get height(){return H},motionRect(){return (regFind(7,'socks','m26-sockstage')||planes.get('7-finale'))?.getBoundingClientRect()},motionBounds(){const r=(regFind(7,'socks','m26-sockstage')||planes.get('7-finale'))?.getBoundingClientRect(),a=root.getBoundingClientRect();return r?{left:(a.left-r.left)*1600/r.width,right:(a.right-r.left)*1600/r.width}:{left:0,right:1600}},coverRect(){return (regFind(1,'bird')||planes.get('1-cover'))?.getBoundingClientRect()}};
mode();
})();