const cacheName='chick-bitch-tata-v3'
const files=['index.html','app.html','app.js','styles.css','save.js','walk.js','manifest.json',
  'icons/icon-192x192.png','icons/icon-512x512.png','main_character_01.png','main_character_02.png','main_character_03.png']
self.addEventListener('install',event=>event.waitUntil(
  caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>self.skipWaiting())
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys()){
    if(name!==cacheName&&(name.startsWith('chick-bitch-tata-')||name==='chick-bitch-pwa-v1'))await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  if(!url.href.startsWith(self.registration.scope))return
  const name=url.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html'
  if(files.includes(name))event.respondWith(caches.open(cacheName).then(async cache=>
    (await cache.match(name))||fetch(event.request)))
})
