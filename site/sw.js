/* Mathis English 2 : garde l'appli dans l'iPhone (hors-ligne) et affiche les rappels */
const V = "12";
const CACHE = "mathis-english-v" + V;
const ASSETS = [
  "./manifest.webmanifest",
  "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png",
  "./style.css?v=" + V, "./app.js?v=" + V,
  "./content/legacy.js?v=" + V, "./content/core.js?v=" + V, "./content/fiches.js?v=" + V,
  "./content/s1.js?v=" + V, "./content/s2.js?v=" + V, "./content/s3.js?v=" + V, "./content/s4.js?v=" + V, "./content/s5.js?v=" + V, "./content/s6.js?v=" + V, "./content/s7.js?v=" + V, "./content/s7b.js?v=" + V, "./content/s8.js?v=" + V, "./content/s9.js?v=" + V, "./content/vocab.js?v=" + V, "./content/s10.js?v=" + V, "./content/s10b.js?v=" + V, "./content/s11.js?v=" + V, "./content/stories.js?v=" + V,
  "./fonts/atkinson-hyperlegible-latin-400-italic.woff2", "./fonts/atkinson-hyperlegible-latin-400-normal.woff2",
  "./fonts/atkinson-hyperlegible-latin-700-normal.woff2", "./fonts/atkinson-hyperlegible-latin-ext-400-italic.woff2",
  "./fonts/atkinson-hyperlegible-latin-ext-400-normal.woff2", "./fonts/atkinson-hyperlegible-latin-ext-700-normal.woff2",
  "./fonts/bricolage-grotesque-latin-600-normal.woff2", "./fonts/bricolage-grotesque-latin-800-normal.woff2",
  "./fonts/bricolage-grotesque-latin-ext-600-normal.woff2", "./fonts/bricolage-grotesque-latin-ext-800-normal.woff2",
  "./fonts/charis-sil-latin-400-normal.woff2", "./fonts/charis-sil-latin-ext-400-normal.woff2"
];

async function cleanPage(res){
  const txt = await res.text();
  return {txt, res: new Response(txt, {status: 200, headers: {"Content-Type": "text/html; charset=utf-8"}})};
}

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async a => {
      try{ const r = await fetch(a, {cache: "reload"}); if (r.ok) await cache.put(a, r); }catch(err){}
    }));
    const page = await fetch("./", {cache: "reload"});
    if (page.ok) await cache.put("./index.html", (await cleanPage(page)).res);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    const hadOld = keys.some(k => k !== CACHE);
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
    if (hadOld){
      const clients = await self.clients.matchAll({type: "window"});
      clients.forEach(c => c.postMessage({type: "update"}));
    }
  })());
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/.netlify/")) return;

  const isPage = req.mode === "navigate" || url.pathname === "/" || url.pathname.endsWith("/index.html");
  if (isPage){
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match("./index.html");
      const update = (async () => {
        try{
          const res = await fetch("./", {cache: "no-store"});
          if (!res.ok) return null;
          const fresh = await cleanPage(res);
          const old = cached ? await cached.clone().text() : null;
          await cache.put("./index.html", fresh.res.clone());
          if (old !== null && old !== fresh.txt){
            const clients = await self.clients.matchAll({type: "window"});
            clients.forEach(c => c.postMessage({type: "update"}));
          }
          return fresh.res;
        }catch(err){ return null; }
      })();
      if (cached){ e.waitUntil(update); return cached; }
      const res = await update;
      return res || new Response("<p style='font-family:sans-serif;padding:24px'>Ouvre l'appli une première fois avec du réseau.</p>", {status: 503, headers: {"Content-Type": "text/html; charset=utf-8"}});
    })());
    return;
  }

  e.respondWith((async () => {
    const exact = await caches.match(req);
    if (exact) return exact;
    try{
      const res = await fetch(req);
      if (res.ok && !res.redirected){ const c = await caches.open(CACHE); c.put(req, res.clone()); }
      return res;
    }catch(err){
      const loose = await caches.match(req, {ignoreSearch: true});
      return loose || new Response("", {status: 504});
    }
  })());
});

/* ---- rappels ---- */
self.addEventListener("push", e => {
  let d = {};
  try{ d = e.data ? e.data.json() : {}; }catch(err){ d = {body: e.data ? e.data.text() : ""}; }
  const title = d.title || "Mathis English";
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || "C'est l'heure de ta séance d'anglais 🔥",
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: d.tag || "daily",
    data: {url: d.url || "./"}
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || "./", self.location.href).href;
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({type: "window", includeUncontrolled: true});
    for (const c of all){ if ("focus" in c){ await c.focus(); if ("navigate" in c && target.indexOf("?") > 0) c.navigate(target); return; } }
    if (self.clients.openWindow) await self.clients.openWindow(target);
  })());
});
