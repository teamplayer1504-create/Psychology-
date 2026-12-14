/*
 * core.js: the shared foundation of the app.
 *
 * Everything lives on one global object, PSY, so the separate script files can
 * find each other. (We use plain <script> tags instead of JavaScript "modules"
 * because modules don't load when you open index.html straight from your disk.)
 *
 * This file holds:
 *   1. small helpers (escaping text, dates, formatting)
 *   2. saving and loading your data (localStorage)
 *   3. the lesson / glossary / flashcard indexes built from the content files
 *   4. the router, which picks which page to show from the address (#/learn ...)
 *   5. the pop-up for key terms
 */
window.PSY = window.PSY || {};

(function (P) {
  "use strict";

  /* ---------- 1. Helpers ---------- */

  // Turn any text into safe HTML. Always use this for things YOU type
  // (notes, book titles), so they can't break the page.
  P.esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  P.DAY = 24 * 60 * 60 * 1000;
  P.now = () => Date.now();
  P.startOfDay = (t = Date.now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };

  P.fmtDate = (t) => t ? new Date(t).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";

  // "in 3 days", "tomorrow", "in 2 hours" ...
  P.fmtWhen = (t) => {
    const diff = t - Date.now();
    if (diff <= 0) return "now";
    const mins = Math.round(diff / 60000);
    if (mins < 60) return `in ${mins} min`;
    const days = Math.round((P.startOfDay(t) - P.startOfDay()) / P.DAY);
    if (days === 0) return `in ${Math.round(mins / 60)} h`;
    if (days === 1) return "tomorrow";
    return `in ${days} days`;
  };

  P.pct = (x) => (x == null ? "–" : Math.round(x * 100) + "%");

  P.shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // Wait until the user stops typing before saving (used for notes).
  P.debounce = (fn, ms = 400) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };

  /* ---------- 2. Saving your data ---------- */

  // Everything you do is kept in ONE object, saved in the browser under this key.
  // localStorage keeps it after you close the browser, but only on this device
  // and in this browser. Use Progress → Back up to move it elsewhere.
  const KEY = "psychStudy.v1";

  const blank = () => ({
    version: 1,
    createdAt: Date.now(),
    lessons: {},   // per lesson: read, quiz scores, note
    cards: {},     // per flashcard: when it's next due, etc.
    books: [],     // your reading list
    level3: [],    // specializations you chose to follow
  });

  P.storageOk = true;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      return Object.assign(blank(), JSON.parse(raw));
    } catch (e) {
      P.storageOk = false;
      return blank();
    }
  }
  P.data = load();

  P.save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(P.data)); P.storageOk = true; }
    catch (e) { P.storageOk = false; console.error("Could not save", e); }
    P.updateBadge();
  };

  P.replaceData = (obj) => { P.data = Object.assign(blank(), obj); P.save(); };
  P.resetData = () => { P.data = blank(); P.save(); };

  // The saved record for one lesson (created the first time it's needed).
  P.lessonState = (id) => {
    if (!P.data.lessons[id]) {
      P.data.lessons[id] = { read: false, readAt: null, completedAt: null, note: "", quiz: { best: null, last: null, attempts: 0, history: [] } };
    }
    return P.data.lessons[id];
  };

  // not started → read → completed (quiz passed with 70% or more)
  P.PASS = 0.7;
  P.lessonStatus = (id) => {
    const s = P.data.lessons[id];
    if (!s) return "new";
    if (s.completedAt) return "done";
    if (s.read || s.quiz.attempts) return "started";
    return "new";
  };

  /* ---------- 3. Content indexes ---------- */

  // Each file in content/lessons/ calls PSY.addLesson({...}).
  P.lessons = {};
  P.addLesson = (lesson) => { P.lessons[lesson.id] = lesson; };

  // All lessons in curriculum order that actually have content.
  P.availableLessons = () => {
    const out = [];
    for (const level of P.curriculum.levels) {
      for (const item of level.lessons || []) if (P.lessons[item.id]) out.push(P.lessons[item.id]);
    }
    return out;
  };

  let glossaryCache = null;
  // Glossary = every key term from every lesson, sorted A–Z.
  P.glossary = () => {
    if (glossaryCache) return glossaryCache;
    const list = [];
    for (const l of P.availableLessons()) {
      for (const t of l.terms) list.push({ term: t.term, def: t.def, key: t.term.toLowerCase(), lessonId: l.id, lessonTitle: l.title });
    }
    list.sort((a, b) => a.term.localeCompare(b.term));
    glossaryCache = list;
    return list;
  };
  P.findTerm = (key) => P.glossary().find((t) => t.key === String(key).toLowerCase());

  // Flashcards by id, e.g. "learn-03" → { front, back, lessonId }
  P.cardIndex = () => {
    const idx = {};
    for (const l of P.availableLessons()) for (const c of l.cards) idx[c.id] = { ...c, lessonId: l.id };
    return idx;
  };

  // Lesson text uses [[term]] or [[shown text|term]] to mark key terms.
  // This turns them into tappable highlighted words.
  P.formatText = (html) =>
    html.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, shown, key) => {
      const k = (key || shown).trim();
      if (!P.findTerm(k)) console.warn("Term not in glossary:", k);
      return `<button type="button" class="term" data-term="${P.esc(k)}">${shown}</button>`;
    });

  /* ---------- 4. Router: which page to show ---------- */

  // Each file in js/views/ registers a page: PSY.views.learn = function (el, arg) {...}
  P.views = {};

  P.go = (hash) => { if (location.hash === hash) P.render(); else location.hash = hash; };

  P.render = () => {
    const [, name = "home", arg] = (location.hash || "#/home").split("/");
    const view = P.views[name] || P.views.home;
    const el = document.getElementById("app");
    P.closeTerm();
    el.innerHTML = "";
    view(el, arg ? decodeURIComponent(arg) : undefined);
    if (!P.storageOk) {
      el.insertAdjacentHTML("afterbegin", `<div class="callout warn"><strong>Your progress can't be saved.</strong> This browser is blocking storage (often in private/incognito mode).</div>`);
    }
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const active = a.dataset.nav === name || (name === "lesson" || name === "quiz") && a.dataset.nav === "learn";
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
  };

  // Number of flashcards due, shown on the Review tab.
  P.updateBadge = () => {
    const b = document.getElementById("due-badge");
    if (!b || !P.srs) return;
    const n = P.srs.dueQueue().length;
    b.hidden = n === 0;
    b.textContent = n > 99 ? "99+" : n;
  };

  /* ---------- 5. Key-term pop-up ---------- */

  P.openTerm = (key) => {
    const t = P.findTerm(key);
    if (!t) return;
    const sheet = document.getElementById("term-sheet");
    sheet.querySelector("h3").textContent = t.term;
    sheet.querySelector(".def").textContent = t.def;
    sheet.querySelector(".from").innerHTML =
      `From: <a href="#/lesson/${t.lessonId}">${P.esc(t.lessonTitle)}</a> · <a href="#/glossary/${encodeURIComponent(t.term)}">Glossary</a>`;
    sheet.hidden = false;
  };
  P.closeTerm = () => { const s = document.getElementById("term-sheet"); if (s) s.hidden = true; };

  document.addEventListener("click", (e) => {
    const term = e.target.closest(".term");
    if (term) { P.openTerm(term.dataset.term); return; }
    if (e.target.closest("[data-close-term]") || !e.target.closest("#term-sheet")) P.closeTerm();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") P.closeTerm(); });
})(window.PSY);
