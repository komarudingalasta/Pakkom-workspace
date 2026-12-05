const VERSION='1.3.1';
const CACHE='pakkom-workspace-'+VERSION;
const BASE=self.registration.scope;
const FILES=['index.html','style.css','app.js','projects.js','security.js','manifest.json','icon-192.png','icon-512.png','update.js'];
const urls=FILES.map(f=>new URL(f,BASE).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 const html=await (await c.match(urls[0])).text();
 if(!html.includes('name="pakkom-version" content="'+VERSION+'"')){await caches.delete(CACHE);throw Error('Deployment not ready');}
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 // Keep the preceding release for existing clients; never touch user storage.
 await self.clients.claim();
 const keys=(await caches.keys()).filter(k=>k.startsWith('pakkom-workspace-')&&k!==CACHE);
 await Promise.all(keys.slice(0,-1).map(k=>caches.delete(k)));
})()));
self.addEventListener('message',e=>{if(e.data==='ACTIVATE')e.waitUntil(self.skipWaiting());});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(BASE))return;
 if(r.mode==='navigate'&&(u.pathname===new URL(BASE).pathname||u.pathname===new URL('index.html',BASE).pathname)){
  e.respondWith((async()=>{const c=await caches.open(CACHE);try{const fresh=await fetch(r,{cache:'no-store'});if(fresh.ok&&(await fresh.clone().text()).includes('name="pakkom-version" content="'+VERSION+'"'))return fresh;}catch{}return await c.match(urls[0])||Response.error();})());return;
 }
 if(urls.includes(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(x=>x||fetch(r)));
});
