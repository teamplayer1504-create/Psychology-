/* Home: what to do next, at a glance. */
(function (P) {
  "use strict";

  function greeting() {
    const h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  }

  P.views.home = function (el) {
    const lessons = P.availableLessons();
    const nextLesson = lessons.find((l) => P.lessonStatus(l.id) !== "done");
    const due = P.srs.dueQueue().length;
    const nextDue = P.srs.nextDue();
    const l1 = P.levelInfo(P.curriculum.levels[0]);
    const scores = lessons.map((l) => P.data.lessons[l.id]?.quiz.best).filter((x) => x != null);
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null;
    const deck = Object.keys(P.data.cards).length;
    const reading = P.data.books.filter((b) => b.status === "reading");

    let continueCard;
    if (nextLesson) {
      const st = P.lessonStatus(nextLesson.id);
      const s = P.data.lessons[nextLesson.id];
      const action = st === "new" ? "Start lesson" : s?.read ? "Take the quiz" : "Continue reading";
      const href = st !== "new" && s?.read ? `#/quiz/${nextLesson.id}` : `#/lesson/${nextLesson.id}`;
      continueCard = `
        <p class="eyebrow">Level ${nextLesson.level} · ${st === "new" ? "Up next" : "In progress"}</p>
        <h2>${P.esc(nextLesson.title)}</h2>
        <p class="muted">${P.esc(nextLesson.intro)}</p>
        <a class="btn primary" href="${href}">${action}</a>`;
    } else {
      continueCard = `
        <p class="eyebrow">All written lessons done</p>
        <h2>Nice work!</h2>
        <p class="muted">You've completed every lesson available so far. Keep your flashcards going so it sticks. New lessons are coming.</p>
        <a class="btn" href="#/learn">See the course map</a>`;
    }

    const reviewCard = due
      ? `<h2>${due} card${due === 1 ? "" : "s"} to review</h2>
         <p class="muted">Short, regular reviews are what make it stick. Takes a few minutes.</p>
         <a class="btn primary" href="#/review">Review now</a>`
      : deck
        ? `<h2>All caught up</h2><p class="muted">${nextDue ? "Next review " + P.fmtWhen(nextDue) + "." : ""}</p>`
        : `<h2>No flashcards yet</h2><p class="muted">Finish reading a lesson and its flashcards are added here.</p>`;

    el.innerHTML = `
      <header class="page-head">
        <h1>${greeting()}</h1>
        <p class="muted">Your psychology course, from foundations to specializations.</p>
      </header>
      <section class="grid two">
        <div class="card">${continueCard}</div>
        <div class="card">${reviewCard}</div>
      </section>
      <section class="stats">
        <div class="stat"><b>${l1.done}/${l1.total}</b><span>Level 1 lessons done</span></div>
        <div class="stat"><b>${P.pct(avg)}</b><span>Average best quiz score</span></div>
        <div class="stat"><b>${deck}</b><span>Flashcards in your deck</span></div>
        <div class="stat"><b>${P.data.books.filter((b) => b.status === "finished").length}</b><span>Books finished</span></div>
      </section>
      ${reading.length ? `<section class="card"><p class="eyebrow">Currently reading</p>${reading.map((b) => `<p><strong>${P.esc(b.title)}</strong>${b.author ? " · " + P.esc(b.author) : ""}</p>`).join("")}<a href="#/books">Open reading list →</a></section>` : ""}
      <section class="card subtle">
        <p class="eyebrow">How to use this app</p>
        <ol class="steps">
          <li><strong>Read</strong> a lesson. Tap <span class="term static">highlighted terms</span> for a definition. Write notes at the bottom.</li>
          <li><strong>Quiz</strong> yourself. Score 70% or more to complete the lesson.</li>
          <li><strong>Review</strong> flashcards when they're due. Cards you miss come back sooner.</li>
        </ol>
      </section>`;
  };
})(window.PSY);
