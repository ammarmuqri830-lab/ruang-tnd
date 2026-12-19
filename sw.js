const key='ruangtnd-pwa-1';
const staticFiles=['/icon-192.png','/icon-512.png','/orbit.webp','/maskot.webp','/visual31-10.webp','/ringkas/visual31-3.webp'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
const c=await caches.open(key);
const r=await fetch('/',{cache:'reload'});
if(!r.ok||!r.headers.get('content-type')?.includes('text/html'))throw Error('Halaman tidak tersedia');
await c.put('/',r);
await Promise.allSettled(staticFiles.map(x=>c.add(x)));
await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('ruangtnd-pwa-')&&k!==key)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{
const r=e.request,u=new URL(r.url);
if(r.method!=='GET'||u.origin!==location.origin)return;
const page=r.mode==='navigate'&&['/','/index.html'].includes(u.pathname);
if(!page&&!staticFiles.includes(u.pathname)&&!/^\/(ringkas\/)?(visual31-\d|tnd[123][1-5]|ruang21|salam30|misi)\.webp$/.test(u.pathname))return;
e.respondWith((async()=>{
const c=await caches.open(key),path=page?'/':u.pathname;
try{
const response=await fetch(r);
if(response.ok&&!response.redirected&&response.status===200&&response.headers.get('content-type')?.includes(page?'text/html':'image/'))await c.put(path,response.clone()).catch(()=>{});
return response;
}catch(err){return await c.match(path)||Response.error()}
})())
});