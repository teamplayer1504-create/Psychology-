/*
 * Review: flashcards with spaced repetition (the scheduling is in js/srs.js).
 * Keyboard: Space = show answer, 1 = Again, 2 = Hard, 3 = Good, 4 = Easy.
 */
(function (P) {
  "use strict";

  const GRADES = [
    ["again", "Again", "Wrong: show again soon"],
    ["hard", "Hard", "Right, but it was a struggle"],
    ["good", "Good", "Right after a little thought"],
    ["easy", "Easy", "Knew it instantly"],
  ];

  let session = null; // the review in progress, so keyboard shortcuts can reach it

  function deckSummary() {
    const idx = P.cardIndex();
    const byLesson = {};
    for (const [id, s] of Object.entries(P.data.cards)) {
      if (!idx[id]) continue;
      const row = (byLesson[s.lessonId] ||= { new: 0, learning: 0, mature: 0 });
      row[P.srs.stage(s)]++;
    }
    const rows = Object.entries(byLesson);
    if (!rows.length) return "";
    return `<section class="card">
      <h2>Your deck</h2>
      <table class="table">
        <thead><tr><th>Lesson</th><th>New</th><th>Learning</th><th>Mature</th></tr></thead>
        <tbody>${rows.map(([lid, r]) => `<tr><td><a href="#/lesson/${lid}">${P.esc(P.lessons[lid]?.title || lid)}</a></td><td>${r.new}</td><td>${r.learning}</td><td>${r.mature}</td></tr>`).join("")}</tbody>
      </table>
      <p class="small muted"><b>New</b>: not studied yet · <b>Learning</b>: gap under 3 weeks · <b>Mature</b>: gap of 3 weeks or more, so you know it well.</p>
    </section>`;
  }

  P.views.review = function (el) {
    const queue = P.shuffle(P.srs.dueQueue());
    const idx = P.cardIndex();

    if (!queue.length) {
      session = null;
      const deck = Object.keys(P.data.cards).length;
      const next = P.srs.nextDue();
      const waitingNew = Object.values(P.data.cards).filter((s) => s.reps === 0).length;
      el.innerHTML = `
        <header class="page-head"><h1>Review</h1></header>
        <div class="card center">
          ${deck
            ? `<h2>✓ All caught up</h2>
               <p class="muted">${next ? `Next card due ${P.fmtWhen(next)}.` : ""}
               ${waitingNew ? `${waitingNew} new card${waitingNew === 1 ? "" : "s"} wait${waitingNew === 1 ? "s" : ""} for tomorrow (max 20 new cards a day, so reviews don't pile up).` : ""}</p>`
            : `<h2>No flashcards yet</h2><p class="muted">Read a lesson and press <em>Mark as read</em> to add its flashcards.</p><a class="btn primary" href="#/learn">Go to lessons</a>`}
        </div>
        ${deckSummary()}`;
      return;
    }

    session = { el, queue, idx, pos: 0, shown: false, tally: { again: 0, hard: 0, good: 0, easy: 0 }, total: queue.length };
    draw();
  };

  function draw() {
    const s = session;
    if (s.pos >= s.queue.length) return done();
    const id = s.queue[s.pos];
    const card = s.idx[id];
    const lesson = P.lessons[card.lessonId];
    const remaining = s.queue.length - s.pos;
    s.el.innerHTML = `
      <div class="review">
        <div class="review-top">
          <span class="muted small">${remaining} left</span>
          <a class="small" href="#/home">End session</a>
        </div>
        <div class="flashcard ${s.shown ? "flipped" : ""}">
          <p class="eyebrow">${P.esc(lesson.title)}</p>
          <p class="front">${P.esc(card.front)}</p>
          ${s.shown ? `<hr><p class="back">${P.esc(card.back)}</p>` : ""}
        </div>
        ${s.shown
          ? `<p class="small muted center">How well did you remember it?</p>
             <div class="grades">${GRADES.map(([g, label, hint], n) => `
               <button class="grade ${g}" data-g="${g}" title="${hint}">
                 <b>${label}</b><small>${P.srs.label(P.srs.preview(id, g))}</small><kbd>${n + 1}</kbd>
               </button>`).join("")}</div>`
          : `<button class="btn primary wide" id="show">Show answer <kbd>Space</kbd></button>
             <p class="small muted center">Try to answer in your head first. The effort is what makes it stick.</p>`}
      </div>`;
    if (s.shown) s.el.querySelectorAll(".grade").forEach((b) => b.addEventListener("click", () => grade(b.dataset.g)));
    else s.el.querySelector("#show").addEventListener("click", show);
  }

  function show() { session.shown = true; draw(); }

  function grade(g) {
    const s = session;
    const id = s.queue[s.pos];
    P.srs.grade(id, g);
    s.tally[g]++;
    if (g === "again") s.queue.push(id); // see it again before the session ends
    s.pos++;
    s.shown = false;
    draw();
  }

  function done() {
    const s = session;
    session = null;
    const t = s.tally;
    const next = P.srs.nextDue();
    s.el.innerHTML = `
      <header class="page-head"><h1>Session done</h1></header>
      <div class="card center">
        <h2>🎉 ${s.total} card${s.total === 1 ? "" : "s"} reviewed</h2>
        <p class="muted">Again ${t.again} · Hard ${t.hard} · Good ${t.good} · Easy ${t.easy}</p>
        <p>${next ? `Next review ${P.fmtWhen(next)}.` : ""} Coming back regularly matters more than long sessions.</p>
        <a class="btn primary" href="#/home">Back home</a>
      </div>`;
  }

  document.addEventListener("keydown", (e) => {
    if (!session || !document.body.contains(session.el.querySelector(".review"))) return;
    if (e.target.closest("input, textarea")) return;
    if (!session.shown && (e.key === " " || e.key === "Enter")) { e.preventDefault(); show(); }
    else if (session.shown && ["1", "2", "3", "4"].includes(e.key)) grade(GRADES[Number(e.key) - 1][0]);
  });
})(window.PSY);
