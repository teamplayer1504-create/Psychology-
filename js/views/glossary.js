/* Glossary: every key term from every lesson, searchable. Grows as lessons are added. */
(function (P) {
  "use strict";

  P.views.glossary = function (el, focusTerm) {
    const all = P.glossary();
    const lessons = P.availableLessons();

    el.innerHTML = `
      <header class="page-head">
        <h1>Glossary</h1>
        <p class="muted">${all.length} terms from ${lessons.length} lessons.</p>
      </header>
      <div class="toolbar">
        <input type="search" id="q" placeholder="Search terms and definitions…" aria-label="Search glossary" value="${P.esc(focusTerm || "")}">
        <select id="lesson" aria-label="Filter by lesson">
          <option value="">All lessons</option>
          ${lessons.map((l) => `<option value="${l.id}">${P.esc(l.title)}</option>`).join("")}
        </select>
      </div>
      <div id="list"></div>`;

    const q = el.querySelector("#q");
    const sel = el.querySelector("#lesson");
    const list = el.querySelector("#list");

    function draw() {
      const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const hits = all.filter((t) =>
        (!sel.value || t.lessonId === sel.value) &&
        words.every((w) => (t.term + " " + t.def).toLowerCase().includes(w)));
      if (!hits.length) { list.innerHTML = `<p class="muted center">No terms match “${P.esc(q.value)}”.</p>`; return; }

      // Group under first letter: A, B, C ...
      let html = "", letter = "";
      for (const t of hits) {
        const first = t.term[0].toUpperCase();
        if (first !== letter) { if (letter) html += "</dl>"; letter = first; html += `<h2 class="letter">${P.esc(first)}</h2><dl class="glossary">`; }
        // In search mode, matching text is highlighted.
        const mark = (s) => {
          if (!words.length) return P.esc(s);
          const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
          // split() with a (group) puts the matches at the odd positions
          return s.split(re).map((part, n) => (n % 2 ? `<mark>${P.esc(part)}</mark>` : P.esc(part))).join("");
        };
        html += `<div class="gloss-item"><dt>${mark(t.term)}</dt><dd>${mark(t.def)}<br><a class="small" href="#/lesson/${t.lessonId}">${P.esc(t.lessonTitle)}</a></dd></div>`;
      }
      list.innerHTML = html + "</dl>";
    }

    q.addEventListener("input", draw);
    sel.addEventListener("change", draw);
    draw();
    // Jump straight into the search box on a computer (not on phones, where it would pop up the keyboard).
    if (!focusTerm && matchMedia("(hover: hover)").matches) q.focus({ preventScroll: true });
  };
})(window.PSY);
