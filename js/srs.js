/*
 * srs.js: spaced repetition for flashcards.
 *
 * The idea: you remember better when you review something just before you'd
 * forget it, so the gaps between reviews keep growing while you get a card right.
 * This is a simplified version of the "SM-2" method that apps like Anki use.
 *
 * Each card has:
 *   interval: days until the next review (0 = still learning it today)
 *   ease: how fast the interval grows (starts at 2.5; drops when the card is hard)
 *   due: the time it's due again
 *
 * After you see the answer you rate yourself:
 *   Again: got it wrong. Back in 10 minutes, and its interval starts over.
 *   Hard:  right, but with difficulty. Interval grows a little, ease drops.
 *   Good:  right. Interval × ease (1 day → 3 days → ~8 days → ~20 days ...).
 *   Easy:  too easy. Bigger jump, and ease goes up.
 */
(function (P) {
  "use strict";

  const NEW_PER_DAY = 20;   // at most this many brand-new cards a day, so reviews don't pile up
  const MIN_EASE = 1.3;
  const AGAIN_MS = 10 * 60 * 1000;

  // Cards due at the start of a day, so "due in 3 days" means "on that day".
  const dueInDays = (days) => P.startOfDay() + days * P.DAY;

  // Work out what a card's schedule WOULD be after a grade (without saving).
  function next(state, grade) {
    const s = { ...state };
    const iv = s.interval;
    if (grade === "again") {
      if (s.reps > 0) s.lapses += 1;
      s.interval = 0;
      s.ease = Math.max(MIN_EASE, s.ease - 0.2);
      s.due = Date.now() + AGAIN_MS;
    } else {
      if (grade === "hard") {
        s.interval = Math.max(1, Math.round(iv * 1.2));
        s.ease = Math.max(MIN_EASE, s.ease - 0.15);
      } else if (grade === "good") {
        s.interval = iv === 0 ? 1 : iv === 1 ? 3 : Math.round(iv * s.ease);
      } else if (grade === "easy") {
        s.interval = iv === 0 ? 4 : Math.round(Math.max(iv + 1, iv * s.ease * 1.3));
        s.ease += 0.15;
      }
      s.due = dueInDays(s.interval);
    }
    s.reps += 1;
    s.last = Date.now();
    if (!s.firstSeen) s.firstSeen = Date.now();
    return s;
  }

  P.srs = {
    // Put a lesson's flashcards into your deck (only cards you don't have yet).
    addLessonCards(lesson) {
      let added = 0;
      for (const c of lesson.cards) {
        if (!P.data.cards[c.id]) {
          P.data.cards[c.id] = { lessonId: lesson.id, added: Date.now(), due: Date.now(), interval: 0, ease: 2.5, reps: 0, lapses: 0, last: null, firstSeen: null };
          added++;
        }
      }
      if (added) P.save();
      return added;
    },

    hasLessonCards: (lesson) => lesson.cards.some((c) => P.data.cards[c.id]),

    // Cards to study now: everything due, plus new cards up to today's limit.
    dueQueue() {
      const idx = P.cardIndex();
      const now = Date.now();
      const today = P.startOfDay();
      const entries = Object.entries(P.data.cards).filter(([id]) => idx[id]);
      const newSeenToday = entries.filter(([, s]) => s.firstSeen && s.firstSeen >= today).length;
      let allowance = Math.max(0, NEW_PER_DAY - newSeenToday);
      const due = [];
      for (const [id, s] of entries) {
        if (s.due > now) continue;
        if (s.reps === 0) { if (allowance <= 0) continue; allowance--; }
        due.push(id);
      }
      return due;
    },

    preview: (id, grade) => next(P.data.cards[id], grade),

    grade(id, grade) {
      P.data.cards[id] = next(P.data.cards[id], grade);
      P.save();
      return P.data.cards[id];
    },

    // "10 min", "1 day", "3 days", "2 mo" for the grade buttons
    label(state) {
      if (state.interval === 0) return "10 min";
      if (state.interval < 30) return state.interval + (state.interval === 1 ? " day" : " days");
      if (state.interval < 365) return Math.round(state.interval / 30) + " mo";
      return (state.interval / 365).toFixed(1) + " yr";
    },

    // new = never reviewed, learning = interval under 3 weeks, mature = 3 weeks or more
    stage: (s) => (s.reps === 0 ? "new" : s.interval >= 21 ? "mature" : "learning"),

    // How many reviews fall on each of the next `days` days (today includes overdue).
    forecast(days = 7) {
      const idx = P.cardIndex();
      const counts = Array(days).fill(0);
      const today = P.startOfDay();
      for (const [id, s] of Object.entries(P.data.cards)) {
        if (!idx[id]) continue;
        const d = Math.max(0, Math.floor((P.startOfDay(s.due) - today) / P.DAY));
        if (d < days) counts[d]++;
      }
      return counts;
    },

    nextDue() {
      const idx = P.cardIndex();
      const times = Object.entries(P.data.cards).filter(([id]) => idx[id]).map(([, s]) => s.due).filter((t) => t > Date.now());
      return times.length ? Math.min(...times) : null;
    },
  };
})(window.PSY);
