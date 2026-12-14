/* Progress: lessons, quiz scores, upcoming reviews, your notes, and backing up your data. */
(function (P) {
  "use strict";

  const STATUS_LABEL = { done: '<span class="pill ok">Completed</span>', started: '<span class="pill mid">In progress</span>', new: '<span class="pill">Not started</span>' };

  P.views.progress = function (el) {
    const lessons = P.availableLessons();
    const idx = P.cardIndex();
    const cards = Object.entries(P.data.cards).filter(([id]) => idx[id]).map(([, s]) => s);
    const stages = { new: 0, learning: 0, mature: 0 };
    cards.forEach((s) => stages[P.srs.stage(s)]++);
    const forecast = P.srs.forecast(7);
    const maxF = Math.max(1, ...forecast);
    const dayName = (n) => n === 0 ? "Today" : n === 1 ? "Tomorrow" : new Date(P.startOfDay() + n * P.DAY).toLocaleDateString(undefined, { weekday: "short" });
    const notes = lessons.filter((l) => P.data.lessons[l.id]?.note?.trim());
    const attempts = lessons.flatMap((l) => (P.data.lessons[l.id]?.quiz.history || []).map((h) => ({ ...h, l }))).sort((a, b) => b.at - a.at).slice(0, 10);

    el.innerHTML = `
      <header class="page-head">
        <h1>Progress</h1>
        <p class="muted">Everything is saved in this browser on this device.</p>
      </header>

      <section class="stats">
        ${P.curriculum.levels.map((lv) => {
          const i = P.levelInfo(lv);
          return `<div class="stat"><b>${P.levelUnlocked(lv.n) ? `${i.done}/${i.total || "–"}` : "🔒"}</b><span>Level ${lv.n}: ${P.esc(lv.title)}</span></div>`;
        }).join("")}
        <div class="stat"><b>${cards.length}</b><span>Flashcards: ${stages.new} new · ${stages.learning} learning · ${stages.mature} mature</span></div>
      </section>

      <section class="card">
        <h2>Lessons</h2>
        <div class="table-wrap"><table class="table">
          <thead><tr><th>Lesson</th><th>Status</th><th>Best quiz</th><th>Attempts</th><th>Cards due</th></tr></thead>
          <tbody>${lessons.map((l) => {
            const s = P.data.lessons[l.id];
            const due = l.cards.filter((c) => P.data.cards[c.id] && P.data.cards[c.id].due <= Date.now()).length;
            return `<tr>
              <td><a href="#/lesson/${l.id}">${P.esc(l.title)}</a></td>
              <td>${STATUS_LABEL[P.lessonStatus(l.id)]}</td>
              <td>${P.pct(s?.quiz.best)}</td>
              <td>${s?.quiz.attempts || 0}</td>
              <td>${P.srs.hasLessonCards(l) ? due : '<span class="muted">–</span>'}</td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>
      </section>

      <section class="grid two">
        <div class="card">
          <h2>Reviews coming up</h2>
          ${cards.length ? `<ul class="bars">${forecast.map((n, d) => `
            <li><span class="bar-label">${dayName(d)}</span><span class="bar"><span style="width:${(n / maxF) * 100}%"></span></span><b>${n}</b></li>`).join("")}</ul>
            <p class="small muted">"Today" includes overdue cards (new cards count too, up to 20 a day).</p>`
          : '<p class="muted">No flashcards yet.</p>'}
        </div>
        <div class="card">
          <h2>Recent quizzes</h2>
          ${attempts.length ? `<ul class="plain">${attempts.map((a) => `<li><span class="pill ${a.score >= P.PASS ? "ok" : "bad"}">${P.pct(a.score)}</span> ${P.esc(a.l.title)} <span class="muted small">· ${P.fmtDate(a.at)}</span></li>`).join("")}</ul>`
          : '<p class="muted">No quizzes taken yet.</p>'}
        </div>
      </section>

      <section class="card">
        <h2>My lesson notes</h2>
        ${notes.length ? notes.map((l) => `
          <details class="note-item"><summary><strong>${P.esc(l.title)}</strong></summary>
            <p class="pre">${P.esc(P.data.lessons[l.id].note)}</p>
            <a class="small" href="#/lesson/${l.id}">Edit in lesson →</a>
          </details>`).join("") : '<p class="muted">Notes you write at the bottom of a lesson show up here.</p>'}
      </section>

      <section class="card subtle">
        <h2>Your data</h2>
        <p class="small">Your progress lives in this browser only. It doesn't sync between your phone and computer by itself. Download a backup now and then. You can also use one to move your progress to another device.</p>
        <div class="row">
          <button class="btn" id="export">⬇ Download backup</button>
          <label class="btn">⬆ Restore from backup<input type="file" id="import" accept=".json,application/json" hidden></label>
          <button class="btn danger" id="reset">Reset everything</button>
        </div>
        <p class="small" id="data-msg" role="status"></p>
      </section>`;

    const msg = el.querySelector("#data-msg");

    el.querySelector("#export").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(P.data, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `psychology-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      msg.textContent = "Backup downloaded.";
    });

    el.querySelector("#import").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const obj = JSON.parse(await file.text());
        if (!obj || typeof obj !== "object" || !obj.lessons || !obj.cards) throw new Error("not a backup");
        if (!confirm("Replace your current progress with this backup?")) return;
        P.replaceData(obj);
        P.views.progress(el);
        el.querySelector("#data-msg").textContent = "Backup restored.";
      } catch (err) {
        msg.textContent = "That file isn't a valid backup from this app.";
      }
    });

    el.querySelector("#reset").addEventListener("click", () => {
      if (!confirm("Delete ALL progress, flashcard history, notes and books? This can't be undone.")) return;
      if (!confirm("Are you sure? Consider downloading a backup first.")) return;
      P.resetData();
      P.views.progress(el);
    });
  };
})(window.PSY);
