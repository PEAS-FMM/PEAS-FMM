/* Programa PEAS · Fundación Mundo Mujer
   Permite abrir los juegos sin conexión después de haberlos visitado una vez con internet. */
const CACHE='peas-juegos-v16';
const JUEGOS=['./modo-facilitador.html','./ID1_ANA.html','./ID2_JUAN.html','./ID6_LAURA.html','./ID7_PEDRO.html','./ID8_SOFIA.html','./ID11_JAIRO.html','./ID13_MAURICIO.html','./ID24_ANDRES.html','./ID25_RICARDO.html','./ID26_ANDRES.html','./ID27_CAROLINA.html','./ID28_RICARDO.html','./ID29_DIANA.html','./ID30_ANDRES.html','./ID31_CAROLINA.html','./ID32_ANDRES.html','./ID33_RICARDO.html','./ID34_CAROLINA.html','./ID35_YOLANDA.html','./ID36_MARCELA.html','./ID37_LUZ_MARINA.html','./ID38_ROSA.html','./ID39_CARMEN.html','./ID40_YOLANDA.html','./ID41_MARCELA.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(JUEGOS.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 /* Primero intenta la versión más reciente; si no hay conexión, usa la guardada. */
 e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
