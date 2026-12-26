(()=>{'use strict';
const q=s=>document.querySelector(s),ns='http://www.w3.org/2000/svg',sv=(t,atts)=>{const e=document.createElementNS(ns,t);Object.entries(atts||{}).forEach(([k,v])=>e.setAttribute(k,v));return e};
const pass=q('#s5 img[alt="Паспорт с билетами"]');
if(pass){pass.classList.add('album-pass-art');const b=document.createElement('button');b.type='button';b.className='album-pass-btn';b.title='Открыть паспорт с билетами';b.setAttribute('aria-label',b.title);
const rays=sv('svg',{viewBox:'0 0 160 120','aria-hidden':'true'});rays.innerHTML='<g fill="#fff1bd" stroke="#863e2c" stroke-width="2.1" stroke-linejoin="round"><path d="m48 38-14-22 2 12-8-3 17 16zM29 59 7 48l9 10-6 1 19 5zM105 37l11-23-1 11 9-4-15 19zM126 52l25-12-10 11 7-1-21 7z"/></g>';
b.append(rays);q('#s5').append(b);b.onclick=e=>{e.stopPropagation();if(typeof show==='function')show(6)}}
const bird=q('#s6 svg#bird6');if(bird){const defs=bird.querySelector('defs'),original=bird.querySelector(':scope>image'),ink=[...bird.children].filter(x=>x!==defs&&x!==original);
const ticketEdge='M281 114 Q285 110 292 111 L327 111 Q338 111 345 116 L419 134 V334 L373 330 L302 318 Q298 331 288 340 L212 313 Q207 309 210 296 Z';
const beakEdge='M269 94 Q285 99 295 116 L304 127 Q306 134 300 138 Q292 139 283 134 L270 123 Z';
const paperClip=sv('clipPath',{id:'course-ticket-silhouette'});paperClip.append(sv('path',{d:ticketEdge}));defs.append(paperClip);
// Real intact frontal pose, registered by the lower right beak point (172,82) to the pin (296,128).
const upright=sv('image',{'data-course-href':'Комплект для расстановки/Шкибик/Разворот.png',x:31.12,y:1.72,width:306.46,height:528.22,class:'intact-bird-under-tickets'});
const card=original.cloneNode();card.setAttribute('clip-path','url(#course-ticket-silhouette)');
const group=sv('g',{class:'ticket-pair','aria-hidden':true});group.append(card,...ink);
const biteClip=sv('clipPath',{id:'course-contact-lip'});biteClip.append(sv('path',{d:'M279 99 Q289 93 297 101 Q311 108 307 123 L301 133 Q298 141 294 140 L289 133 Q285 128 280 122Z'}));defs.append(biteClip);
const lip=upright.cloneNode();lip.removeAttribute('class');lip.setAttribute('clip-path','url(#course-contact-lip)');
original.remove();bird.append(upright,group,lip);}
// Cloth stays still. Only the original zipper tab moves about its metal attachment.
const bag=q('#bag6'),packArt=q('#pack6');
if(bag&&packArt){const layer=sv('svg',{class:'bag-detail-layer',viewBox:'0 0 539 324.333','aria-hidden':true});const defs=sv('defs',{}),inside=sv('radialGradient',{id:'bag-inner-shading',cx:'.14',cy:'.27',r:'.90'});
for(const [offset,color] of [['0','#473536'],['.34','#32262a'],['.74','#1e1a1c'],['1','#181619']])inside.append(sv('stop',{offset,'stop-color':color}));defs.append(inside);
const contour='M116 41C147 37 168 58 173 105C176 141 165 218 149 257C143 275 135 283 111 283C87 283 58 283 43 270C31 260 34 238 37 209C42 162 52 110 70 78C85 53 98 43 116 41Z';
const tab='M349 92Q352 89 358 92L365 102L374 117Q379 126 373 130Q362 135 355 127L349 105Z';
const clip=sv('clipPath',{id:'bag-tab-cut'});clip.append(sv('path',{d:tab}));defs.append(clip);layer.append(defs,sv('path',{d:contour,fill:'url(#bag-inner-shading)'}));
const charger=sv('g',{'clip-path':'url(#bag-tab-cut)'});charger.append(sv('image',{'data-course-href':window.courseAssets.path(bag),x:-38,y:0,width:539,height:324.333}));layer.append(charger);
const tabSwing=sv('g',{class:'bag-tab-swing'}),cutout=sv('g',{'clip-path':'url(#bag-tab-cut)'});cutout.append(sv('image',{'data-course-href':window.courseAssets.path(bag),x:0,y:0,width:539,height:324.333}));tabSwing.append(cutout);layer.append(tabSwing);
packArt.insertBefore(layer,q('#pocket6'));}
const palette=[['#943d46','#fff7eb'],['#ffca72','#352818'],['#2b6570','#fff8e9'],['#e89a87','#302125'],['#3e527c','#fff8e9'],['#98cbb7','#192f2a'],['#915528','#fff8eb'],['#edd274','#322718'],['#6e4e72','#fff8e9'],['#91c6db','#172c37']];
q('#s6 .trip-dial')?.querySelectorAll(':scope>g').forEach((segment,i)=>{const [bg,fg]=palette[i%10];segment.querySelector('path').setAttribute('fill',bg);segment.querySelector('text').setAttribute('fill',fg);segment.querySelector('text').setAttribute('font-size','17')});
const widget=q('#s6 .trip-widget'),pack=q('#pack6'),pocket=q('#pocket6');
if(widget&&pack&&pocket){const sync=()=>{let ready=!!widget.dataset.winner;pack.classList.toggle('trip-ready',ready);pocket.hidden=!ready;pocket.inert=!ready;pocket.tabIndex=ready?0:-1;if(ready)pocket.setAttribute('aria-label','Открыть рюкзак и перейти дальше')};new MutationObserver(sync).observe(widget,{attributes:true,attributeFilter:['data-winner']});sync();
pocket.addEventListener('click',e=>{if(pack.classList.contains('trip-ready')){e.stopPropagation();window.courseSfx?.play('pocket',{scenes:[6,7],reason:'open-bag-to-socks'});show(7)}})}
})();