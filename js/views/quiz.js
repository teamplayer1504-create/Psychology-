/*
 * Quiz: one question at a time, with an explanation after each answer.
 * Answer options are shuffled every time, so you learn the content rather
 * than "it was the second one".
 */
(function (P) {
  "use strict";

  P.views.quiz = function (el, id) {
    const l = P.lessons[id];
    if (!l || !P.levelUnlocked(l.level)) { P.views.lesson(el, id); return; }

    // Shuffle each question's options but remember which one is right.
    const questions = l.quiz.map((q) => {
      const order = P.shuffle(q.options.map((_, i) => i));
      return { q: q.q, explain: q.explain, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
    });
    const picks = [];
    let i = 0;

    function drawQuestion() {
      const q = questions[i];
      el.innerHTML = `
        <div class="quiz">
          <p class="crumbs"><a href="#/lesson/${id}">← ${P.esc(l.title)}</a></p>
          <div class="progressbar"><span style="width:${(i / questions.length) * 100}%"></span></div>
          <p class="eyebrow">Question ${i + 1} of ${questions.length}</p>
          <h2 class="question">${P.esc(q.q)}</h2>
          <div class="options" role="list">
            ${q.options.map((o, n) => `<button class="option" data-n="${n}" role="listitem"><span class="key">${"ABCD"[n]}</span>${P.esc(o)}</button>`).join("")}
          </div>
          <div id="feedback"></div>
        </div>`;
      el.querySelectorAll(".option").forEach((b) => b.addEventListener("click", () => pick(Number(b.dataset.n))));
    }

    function pick(n) {
      if (picks[i] != null) return;
      const q = questions[i];
      picks[i] = n;
      const right = n === q.answer;
      el.querySelectorAll(".option").forEach((b) => {
        const k = Number(b.dataset.n);
        b.disabled = true;
        if (k === q.answer) b.classList.add("correct");
        else if (k === n) b.classList.add("wrong");
      });
      const last = i === questions.length - 1;
      const fb = el.querySelector("#feedback");
      fb.innerHTML = `
        <div class="callout ${right ? "ok" : "failed"}">
          <strong>${right ? "Correct!" : "Not quite."}</strong> ${P.esc(q.explain)}
        </div>
        <button class="btn primary" id="next">${last ? "See my score" : "Next question"}</button>`;
      const btn = fb.querySelector("#next");
      btn.focus();
      btn.addEventListener("click", () => { if (last) finish(); else { i++; drawQuestion(); } });
    }

    function finish() {
      const correct = questions.filter((q, n) => picks[n] === q.answer).length;
      const score = correct / questions.length;
      const st = P.lessonState(id);
      const firstPass = score >= P.PASS && !st.completedAt;
      st.quiz.attempts += 1;
      st.quiz.last = score;
      st.quiz.best = Math.max(st.quiz.best ?? 0, score);
      st.quiz.history.push({ at: Date.now(), score });
      if (score >= P.PASS) {
        if (!st.completedAt) st.completedAt = Date.now();
        if (!st.read) { st.read = true; st.readAt = Date.now(); }
        P.srs.addLessonCards(l);
      }
      P.save();

      const missed = questions.map((q, n) => ({ q, n })).filter(({ q, n }) => picks[n] !== q.answer);
      const all = P.availableLessons();
      const next = all[all.indexOf(l) + 1];
      el.innerHTML = `
        <div class="quiz">
          <p class="crumbs"><a href="#/lesson/${id}">← ${P.esc(l.title)}</a></p>
          <div class="score ${score >= P.PASS ? "pass" : ""}">
            <b>${P.pct(score)}</b>
            <span>${correct} of ${questions.length} correct</span>
          </div>
          <p class="center">${score >= P.PASS
            ? firstPass ? "🎉 Lesson completed! Its flashcards are in your review deck." : "Passed. Nice refresher."
            : "Not quite 70% yet. Reread the parts below and try again. Mistakes now help you remember later."}</p>
          ${missed.length ? `<h2>What you missed</h2>${missed.map(({ q, n }) => `
            <div class="card">
              <p><strong>${P.esc(q.q)}</strong></p>
              <p class="small">You chose: <span class="bad-text">${P.esc(q.options[picks[n]])}</span><br>Right answer: <span class="ok-text">${P.esc(q.options[q.answer])}</span></p>
              <p class="small muted">${P.esc(q.explain)}</p>
            </div>`).join("")}` : ""}
          <div class="row center">
            <a class="btn" href="#/lesson/${id}">Back to lesson</a>
            <button class="btn" id="retry">Try again</button>
            ${score >= P.PASS && next && P.levelUnlocked(next.level) ? `<a class="btn primary" href="#/lesson/${next.id}">Next lesson →</a>` : ""}
            ${score >= P.PASS && P.srs.dueQueue().length ? `<a class="btn primary" href="#/review">Review flashcards</a>` : ""}
          </div>
        </div>`;
      el.querySelector("#retry").addEventListener("click", () => P.views.quiz(el, id));
      window.scrollTo(0, 0);
    }

    drawQuestion();
  };
})(window.PSY);
