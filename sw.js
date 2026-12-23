// Grammar League: l'app funziona anche senza internet. Cambiare VERSION a ogni aggiornamento.
const VERSION = "grammarleague-v1.2.0";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./icons/badge-96.png"];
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
// promemoria serale: l'avviso arriva dall'azione programmata del repository dei dati
self.addEventListener("push", e => {
  let d = {}; try { d = e.data ? e.data.json() : {}; } catch (_) {}
  e.waitUntil(self.registration.showNotification(d.title || "Grammar League", { body: d.body || "Una partita da 10 minuti?", icon: "icons/icon-192.png", badge: "icons/badge-96.png", tag: d.tag || "promemoria", renotify: true }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const home = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(l => { const c = l.find(c => c.url.startsWith(home) && !c.url.includes("andamento")); return c ? c.focus() : self.clients.openWindow(home); }));
});
