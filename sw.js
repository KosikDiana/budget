const V='budget-a7445f24',F=["./","app.js","firebase-config.js","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","onest-cyrillic-400-normal.woff2","onest-cyrillic-600-normal.woff2","onest-cyrillic-700-normal.woff2","onest-latin-400-normal.woff2","onest-latin-600-normal.woff2","onest-latin-700-normal.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('budget-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
