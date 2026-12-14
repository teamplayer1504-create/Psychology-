/* Books: your reading list with status and notes, plus suggestions. */
(function (P) {
  "use strict";

  const STATUSES = [["want", "Want to read"], ["reading", "Reading"], ["finished", "Finished"]];
  let filter = "all"; // remembered while the app is open

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function setStatus(book, status) {
    book.status = status;
    if (status === "reading" && !book.started) book.started = Date.now();
    if (status === "finished" && !book.finished) book.finished = Date.now();
    if (status !== "finished") book.finished = null;
  }

  P.views.books = function (el) {
    el.innerHTML = `
      <header class="page-head">
        <h1>Reading list</h1>
        <p class="muted">Track the books you read alongside the course, and keep notes on them.</p>
      </header>
      <form class="card add-book" id="add" autocomplete="off">
        <h2>Add a book</h2>
        <div class="form-row">
          <label>Title<input name="title" required placeholder="e.g. Science Fictions"></label>
          <label>Author<input name="author" placeholder="e.g. Stuart Ritchie"></label>
          <label>Status<select name="status">${STATUSES.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>
        </div>
        <button class="btn primary" type="submit">Add book</button>
      </form>
      <div class="tabs" role="tablist" id="tabs"></div>
      <div id="list"></div>
      <section class="card subtle">
        <h2>Suggested reading</h2>
        <p class="small muted">Picked to match the course levels. Notes in <em>italics</em> say what to read with caution.</p>
        <ul class="suggest" id="suggest"></ul>
      </section>`;

    const list = el.querySelector("#list");

    el.querySelector("#add").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target;
      const title = f.title.value.trim();
      if (!title) return;
      const book = { id: uid(), title, author: f.author.value.trim(), status: "want", notes: "", added: Date.now(), started: null, finished: null };
      setStatus(book, f.status.value);
      P.data.books.unshift(book);
      P.save();
      f.reset();
      drawAll();
    });

    function drawTabs() {
      const count = (s) => P.data.books.filter((b) => s === "all" || b.status === s).length;
      el.querySelector("#tabs").innerHTML = [["all", "All"], ...STATUSES]
        .map(([v, t]) => `<button role="tab" class="tab ${filter === v ? "active" : ""}" aria-selected="${filter === v}" data-f="${v}">${t} <span class="muted">${count(v)}</span></button>`).join("");
      el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; drawAll(); }));
    }

    function drawList() {
      const books = P.data.books.filter((b) => filter === "all" || b.status === filter);
      if (!books.length) {
        list.innerHTML = `<p class="muted center">${P.data.books.length ? "No books here yet." : "Your list is empty. Add a book above or pick a suggestion below."}</p>`;
        return;
      }
      list.innerHTML = books.map((b) => `
        <article class="card book" data-id="${b.id}">
          <div class="book-head">
            <div class="grow">
              <h3>${P.esc(b.title)}</h3>
              <p class="muted small">${P.esc(b.author || "Unknown author")}
                ${b.started ? ` · started ${P.fmtDate(b.started)}` : ""}${b.finished ? ` · finished ${P.fmtDate(b.finished)}` : ""}</p>
            </div>
            <select data-act="status" aria-label="Status">${STATUSES.map(([v, t]) => `<option value="${v}" ${b.status === v ? "selected" : ""}>${t}</option>`).join("")}</select>
          </div>
          <details>
            <summary>Notes${b.notes ? ` <span class="muted small">(${b.notes.length} characters)</span>` : ""}</summary>
            <textarea data-act="notes" rows="6" placeholder="Key ideas, quotes, what you agree or disagree with…">${P.esc(b.notes)}</textarea>
            <p class="small muted">Saves automatically.</p>
          </details>
          <button class="link danger small" data-act="delete">Remove</button>
        </article>`).join("");

      list.querySelectorAll(".book").forEach((card) => {
        const book = P.data.books.find((b) => b.id === card.dataset.id);
        card.querySelector('[data-act="status"]').addEventListener("change", (e) => { setStatus(book, e.target.value); P.save(); drawAll(); });
        const saveNotes = P.debounce((v) => { book.notes = v; P.save(); }, 500);
        card.querySelector('[data-act="notes"]').addEventListener("input", (e) => saveNotes(e.target.value));
        card.querySelector('[data-act="delete"]').addEventListener("click", () => {
          if (!confirm(`Remove “${book.title}” and its notes?`)) return;
          P.data.books = P.data.books.filter((b) => b !== book);
          P.save();
          drawAll();
        });
      });
    }

    function drawSuggestions() {
      const have = new Set(P.data.books.map((b) => b.title.toLowerCase()));
      const ul = el.querySelector("#suggest");
      ul.innerHTML = P.suggestedBooks.map((s, n) => `
        <li>
          <div class="grow">
            <strong>${P.esc(s.title)}</strong> <span class="muted small">· ${P.esc(s.author)} · Level ${s.level}</span>
            <div class="small">${P.esc(s.why)}</div>
            ${s.caveat ? `<div class="small muted"><em>${P.esc(s.caveat)}</em></div>` : ""}
          </div>
          ${have.has(s.title.toLowerCase()) ? '<span class="pill ok">On your list</span>' : `<button class="btn small" data-s="${n}">+ Add</button>`}
        </li>`).join("");
      ul.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => {
        const s = P.suggestedBooks[Number(b.dataset.s)];
        P.data.books.unshift({ id: uid(), title: s.title, author: s.author, status: "want", notes: "", added: Date.now(), started: null, finished: null });
        P.save();
        drawAll();
      }));
    }

    function drawAll() { drawTabs(); drawList(); drawSuggestions(); }
    drawAll();
  };
})(window.PSY);
