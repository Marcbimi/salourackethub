// Solo sirve para enseñar la pantalla «sin conexión»; la web se carga siempre de internet.
const V='srh-1798114002',F=['','ca/','en/','fr/','ru/'].map(l=>l+'error/sin-conexion.html').concat(['estilo.css','web.js','img/logo-blanco.svg','fuentes/archivo-var-latin.woff2','fuentes/questrial-latin.woff2','fuentes/montserrat-regular.woff2','fuentes/montserrat-bold.woff2']);
const u=f=>new URL(f,registration.scope).href;
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('srh-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(registration.scope))return;
if(r.mode==='navigate'){const m=r.url.slice(registration.scope.length).match(/^(ca|en|fr|ru)\//);e.respondWith(fetch(r).catch(()=>caches.match(u((m?m[0]:'')+'error/sin-conexion.html'))))}
else if(F.some(f=>r.url.split('?')[0]===u(f)))e.respondWith(fetch(r).catch(()=>caches.match(r,{ignoreSearch:true})))});
