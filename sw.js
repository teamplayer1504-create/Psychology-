/*
 * sw.js: a "service worker" lets the app open without internet once it's
 * installed from a web address. It saves a copy of every file. When online it
 * always fetches the newest version first, so updates show up straight away.
 * Bump VERSION when files are added or renamed.
 */
const VERSION = "psych-v1";
const FILES = [
  "./", "index.html", "css/style.css", "icon.svg", "manifest.webmanifest",
  "js/core.js", "js/srs.js", "js/main.js",
  "js/views/home.js", "js/views/learn.js", "js/views/lesson.js", "js/views/quiz.js",
  "js/views/review.js", "js/views/glossary.js", "js/views/books.js", "js/views/progress.js",
  "content/curriculum.js", "content/books.js",
  "content/lessons/l1-what-is-psychology.js", "content/lessons/l1-research-methods.js", "content/lessons/l1-learning.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Network first, fall back to the saved copy when offline.
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html"))),
  );
});
