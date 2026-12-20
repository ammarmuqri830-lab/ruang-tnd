// No dashboard data is cached.
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(url.origin===self.location.origin && url.pathname==='/admin/' && event.request.mode==='navigate'){
   event.respondWith(fetch(event.request).catch(()=>new Response('<meta name="viewport" content="width=device-width"><h2>Ruang TnD Admin</h2>Sambungkan telefon ke Internet. <a href="/admin/">Cuba lagi</a>',{headers:{'Content-Type':'text/html; charset=utf-8'}})));
 }
});