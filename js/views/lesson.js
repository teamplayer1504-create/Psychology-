/* Lesson page: the reading, key researchers & studies, and your notes. */
(function (P) {
  "use strict";

  // About 200 words per minute for careful reading.
  P.readMinutes = (l) => {
    const text = l.sections.map((s) => s.html).join(" ").replace(/<[^>]+>/g, " ");
    return Math.max(3, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
  };

  const STUDY_STATUS = {
    solid: ["ok", "Well supported"],
    debated: ["mid", "Debated"],
    failed: ["bad", "Didn't replicate / not supported"],
    historic: ["", "Historical milestone"],
  };

  P.views.lesson = function (el, id) {
    const l = P.lessons[id];
    if (!l || !P.levelUnlocked(l.level)) {
      el.innerHTML = `<div class="card"><h1>Lesson not found</h1><p><a href="#/learn">Back to the course map</a></p></div>`;
      return;
    }
    const s = P.lessonState(id);
    const all = P.availableLessons();
    const i = all.indexOf(l);
    const prev = all[i - 1], next = all[i + 1];
    const levelLessons = P.curriculum.levels[l.level - 1].lessons;
    const number = levelLessons.findIndex((x) => x.id === id) + 1;

    el.innerHTML = `
      <article class="lesson">
        <p class="crumbs"><a href="#/learn">Learn</a> › Level ${l.level} › Lesson ${number}</p>
        <h1>${P.esc(l.title)}</h1>
        <p class="lead">${P.esc(l.intro)}</p>
        <p class="small muted">${P.readMinutes(l)} min read · tap <span class="term static">highlighted words</span> for their meaning</p>

        <div class="card subtle">
          <p class="eyebrow">After this lesson you can</p>
          <ul class="checks">${l.objectives.map((o) => `<li>${P.esc(o)}</li>`).join("")}</ul>
        </div>

        ${l.sections.map((sec, n) => `<section class="reading"><h2><span class="secnum">${n + 1}</span>${P.esc(sec.h)}</h2>${P.formatText(sec.html)}</section>`).join("")}

        <section class="card">
          <h2>Key researchers</h2>
          <ul class="people">${l.researchers.map((r) => `<li><strong>${P.esc(r.name)}</strong> <span class="muted small">${P.esc(r.years)}</span><br>${P.esc(r.note)}</li>`).join("")}</ul>
        </section>

        <section class="card">
          <h2>Key studies and how they've held up</h2>
          <ul class="studies">${l.studies.map((st) => {
            const [cls, label] = STUDY_STATUS[st.status] || STUDY_STATUS.historic;
            return `<li><div><strong>${P.esc(st.cite)}</strong> <span class="pill ${cls}">${label}</span></div>
              <div>${P.esc(st.finding)}</div>${st.note ? `<div class="small muted">${P.esc(st.note)}</div>` : ""}</li>`;
          }).join("")}</ul>
        </section>

        <section class="card">
          <h2>Key terms (${l.terms.length})</h2>
          <p class="chips">${l.terms.map((t) => `<button type="button" class="term chip" data-term="${P.esc(t.term)}">${P.esc(t.term)}</button>`).join("")}</p>
        </section>

        <section class="card finish" id="finish"></section>

        <section class="card">
          <h2>My notes</h2>
          <textarea id="note" rows="7" placeholder="Write what you want to remember, questions, examples from your own life…">${P.esc(s.note)}</textarea>
          <p class="small muted" id="note-status">${s.note ? "Saved" : "Notes save automatically as you type."}</p>
        </section>

        <nav class="pager">
          ${prev ? `<a class="btn" href="#/lesson/${prev.id}">← ${P.esc(prev.title)}</a>` : "<span></span>"}
          ${next && P.levelUnlocked(next.level) ? `<a class="btn" href="#/lesson/${next.id}">${P.esc(next.title)} →</a>` : ""}
        </nav>
      </article>`;

    // "Finish" box: mark as read (adds flashcards) → take the quiz.
    const finish = el.querySelector("#finish");
    function drawFinish() {
      const st = P.lessonState(id);
      const best = st.quiz.best;
      if (!st.read) {
        finish.innerHTML = `
          <h2>Done reading?</h2>
          <p>Marking the lesson as read adds its <strong>${l.cards.length} flashcards</strong> to your review deck.</p>
          <button class="btn primary" id="mark-read">Mark as read</button>
          <a class="btn" href="#/quiz/${id}">Skip to the quiz</a>`;
        finish.querySelector("#mark-read").addEventListener("click", () => {
          st.read = true; st.readAt = Date.now();
          P.srs.addLessonCards(l);
          P.save();
          drawFinish();
        });
      } else if (!st.completedAt) {
        finish.innerHTML = `
          <h2>Next: the quiz</h2>
          <p>${l.quiz.length} questions. Score 70% or more to complete this lesson.${best != null ? ` Your best so far: <strong>${P.pct(best)}</strong>.` : ""}</p>
          <a class="btn primary" href="#/quiz/${id}">Take the quiz</a>`;
      } else {
        finish.innerHTML = `
          <h2>✓ Lesson completed</h2>
          <p>Best quiz score: <strong>${P.pct(best)}</strong>. Your flashcards will keep it fresh.</p>
          <a class="btn" href="#/quiz/${id}">Retake the quiz</a>
          ${next && P.levelUnlocked(next.level) ? `<a class="btn primary" href="#/lesson/${next.id}">Next lesson →</a>` : ""}`;
      }
    }
    drawFinish();

    // Notes: save shortly after you stop typing.
    const note = el.querySelector("#note");
    const status = el.querySelector("#note-status");
    const saveNote = P.debounce(() => {
      const st = P.lessonState(id);
      st.note = note.value;
      st.noteUpdated = Date.now();
      P.save();
      status.textContent = "Saved";
    }, 500);
    note.addEventListener("input", () => { status.textContent = "Saving…"; saveNote(); });
  };
})(window.PSY);
