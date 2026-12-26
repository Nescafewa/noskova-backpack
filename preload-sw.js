const CACHE='noskova-preload-27full:'+self.registration.scope;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope)||!/\.(webp|jpg|png|svg|wav)$/i.test(u.pathname))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(r.url)).then(async hit=>{if(!hit)return fetch(r);const range=r.headers.get('Range');if(!range)return hit;const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(!m)return fetch(r);const bytes=await hit.arrayBuffer(),start=Number(m[1]),end=m[2]?Math.min(bytes.byteLength-1,Number(m[2])):bytes.byteLength-1;if(start<0||start>end||start>=bytes.byteLength)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'application/octet-stream','Content-Range':'bytes '+start+'-'+end+'/'+bytes.byteLength,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})}).catch(()=>fetch(r)));
});
