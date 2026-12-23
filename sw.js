// Grammar League: l'app funziona anche senza internet. Cambiare VERSION a ogni aggiornamento.
const VERSION = "grammarleague-v1.1.0";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
// cancella solo le proprie copie vecchie: sullo stesso dominio ci sono altre app
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("grammarleague-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== "GET") return;
  const put = (k, r) => { if (r.ok || r.type === "opaque") { const c = r.clone(); e.waitUntil(caches.open(VERSION).then(x => x.put(k, c))); } return r; };
  // la pagina andamento.html passa sempre dalla rete e non sostituisce la copia del gioco
  if (q.mode === "navigate" && !/\/(index\.html)?$/.test(u.pathname)) return;
  if (q.mode === "navigate") e.respondWith(fetch(q).then(r => put("./index.html", r)).catch(() => caches.open(VERSION).then(c => c.match("./index.html"))));
  else if (u.origin === location.origin || /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))
    e.respondWith(caches.open(VERSION).then(c => c.match(q)).then(h => h || fetch(q).then(r => put(q, r))));
});
