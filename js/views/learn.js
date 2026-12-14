/* Learn: the course map with all three levels, and how unlocking works. */
(function (P) {
  "use strict";

  // How far along a level is. A level only counts as complete when every lesson
  // planned for it exists AND is completed, so an empty level never "completes".
  P.levelInfo = (level) => {
    const total = level.lessons.length;
    const written = level.lessons.filter((x) => P.lessons[x.id]).length;
    const done = level.lessons.filter((x) => P.lessonStatus(x.id) === "done").length;
    return { total, written, done, complete: total > 0 && done === total };
  };

  P.levelUnlocked = (n) => {
    if (n === 1) return true;
    const prev = P.curriculum.levels[n - 2];
    return P.levelUnlocked(n - 1) && P.levelInfo(prev).complete;
  };

  const STATUS = {
    done: '<span class="pill ok">✓ Completed</span>',
    started: '<span class="pill mid">In progress</span>',
    new: '<span class="pill">Not started</span>',
  };

  function lessonRow(item, i, level) {
    const l = P.lessons[item.id];
    if (!l) {
      return `<li class="lesson-row soon"><span class="num">${i + 1}</span><div><strong>${P.esc(item.title)}</strong><br><small class="muted">Coming soon</small></div></li>`;
    }
    const s = P.data.lessons[l.id];
    const best = s?.quiz.best;
    const locked = !P.levelUnlocked(level.n);
    return `<li class="lesson-row ${locked ? "soon" : ""}">
      <span class="num">${i + 1}</span>
      <div class="grow">
        ${locked ? `<strong>${P.esc(l.title)}</strong>` : `<a href="#/lesson/${l.id}"><strong>${P.esc(l.title)}</strong></a>`}<br>
        <small class="muted">${P.readMinutes(l)} min read · ${l.quiz.length} quiz questions · ${l.cards.length} flashcards${best != null ? " · best quiz " + P.pct(best) : ""}</small>
      </div>
      ${STATUS[P.lessonStatus(l.id)]}
    </li>`;
  }

  function levelBlock(level) {
    const info = P.levelInfo(level);
    const unlocked = P.levelUnlocked(level.n);
    const head = `
      <div class="level-head">
        <div><p class="eyebrow">Level ${level.n}</p><h2>${P.esc(level.title)}</h2></div>
        ${unlocked ? '<span class="pill ok">Open</span>' : '<span class="pill lock">🔒 Locked</span>'}
      </div>
      <p class="muted">${P.esc(level.blurb)}</p>`;

    let body = "";
    if (level.n === 1) {
      body = `
        <div class="progressbar" aria-label="Level progress"><span style="width:${(info.done / info.total) * 100}%"></span></div>
        <p class="small muted">${info.done} of ${info.total} completed · ${info.written} written so far</p>
        <ol class="lessons">${level.lessons.map((x, i) => lessonRow(x, i, level)).join("")}</ol>`;
    } else if (level.modules) {
      body = `
        ${unlocked ? "" : `<p class="small">Unlocks when you complete every Level ${level.n - 1} lesson.</p>`}
        <ul class="modules">${level.modules.map((m) => `<li><strong>${P.esc(m.title)}</strong><br><small class="muted">${P.esc(m.about)}</small></li>`).join("")}</ul>
        ${level.lessons.length ? `<ol class="lessons">${level.lessons.map((x, i) => lessonRow(x, i, level)).join("")}</ol>` : '<p class="small muted">Lessons for this level are not written yet.</p>'}`;
    } else if (level.tracks) {
      const chosen = P.data.level3;
      body = `
        <p class="small">${unlocked ? "Pick the tracks you want to follow:" : `Unlocks when you complete Level ${level.n - 1}. Then you choose which tracks to follow. You can already mark the ones that interest you.`}</p>
        <ul class="tracks">${level.tracks.map((t) => {
          const on = chosen.includes(t.id);
          return `<li class="${on ? "on" : ""}">
            <div class="grow"><strong>${P.esc(t.title)}</strong><br><small class="muted">${P.esc(t.about)}</small></div>
            <button class="btn small ${on ? "primary" : ""}" data-track="${t.id}" aria-pressed="${on}">${on ? "✓ Following" : unlocked ? "Follow" : "Interested"}</button>
          </li>`;
        }).join("")}</ul>`;
    }
    return `<section class="card level ${unlocked ? "" : "locked"}">${head}${body}</section>`;
  }

  P.views.learn = function (el) {
    el.innerHTML = `
      <header class="page-head">
        <h1>Learn</h1>
        <p class="muted">Three levels, from beginner to specialist. Finish a level to unlock the next.</p>
      </header>
      ${P.curriculum.levels.map(levelBlock).join("")}`;

    el.querySelectorAll("[data-track]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.dataset.track;
        const list = P.data.level3;
        const i = list.indexOf(id);
        if (i >= 0) list.splice(i, 1); else list.push(id);
        P.save();
        P.views.learn(el);
      }));
  };
})(window.PSY);
