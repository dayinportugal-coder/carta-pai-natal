const C='cpn-v3';
const CORE=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./assets/bg/pergaminho.jpg','./assets/bg/floresta.jpg','./assets/bg/azulejo.jpg','./assets/bg/cert.jpg','./assets/fonts/Cinzel-Reg.woff2','./assets/fonts/Cinzel-Semi.woff2','./assets/fonts/EBG-Reg.woff2','./assets/fonts/EBG-Italic.woff2','./assets/fonts/CG-Medium.woff2','./assets/fonts/CG-Bold.woff2','./assets/fonts/CG-Italic.woff2','./assets/fonts/GreatVibes.woff2','./assets/fonts/Caveat.woff2','./assets/icon-192.png','./assets/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
