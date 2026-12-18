// Service Worker TIME CONTROL HR.
// Кэшируется только оболочка приложения (HTML/JS/CSS/иконки).
// Запросы к API (Supabase) НИКОГДА не кэшируются и не откладываются: отметка возможна только онлайн,
// время фиксирует сервер в момент получения запроса.
const CACHE = "tchr-shell-v4";
const SHELL = ["/", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((path) => new Request(path, {cache:"reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith("tchr-shell-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return; // API и внешние ресурсы — напрямую в сеть
  if (req.mode === "navigate") {
    e.respondWith(fetch(req, {cache:"no-cache"}).catch(() => caches.match("/")));
    return;
  }
  // файлы сборки (с хешем в имени) лежат в корне; sw.js и manifest не кэшируем навсегда
  const isBuildFile = /\.(js|css)$/.test(url.pathname) && url.pathname !== "/sw.js";
  if (isBuildFile || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/fonts/")) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req, url.pathname === "/core-db93654a.js" ? {cache:"reload"} : undefined).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })),
    );
  }
});

