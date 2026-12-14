# Psychology Study

A personal app for studying psychology: from "intro to psychology" (Level 1) through core areas (Level 2)
to specializations you choose (Level 3). It has lessons, quizzes, spaced-repetition flashcards, progress tracking,
a searchable glossary, a reading list and notes.

It's plain HTML, CSS and JavaScript: nothing to install, no build step, no account. Your progress is saved in your browser.

## Run it

**On your computer:** open `index.html` in your browser (double-click it). That's all.

**On your phone:** a phone can't open files from your computer directly, so the folder needs to be on the web.
The easiest free options:
- **Netlify Drop:** go to app.netlify.com/drop and drag the `psych-study` folder onto the page. You get a link.
- **GitHub Pages:** publish this folder from the repository's settings.

Then open the link on your phone and choose **Add to Home Screen** (iPhone: Share button; Android: browser menu).
It opens like an app and works offline.

> Progress is saved per device and browser. Your phone and computer each keep their own copy.
> To move progress across, use **Progress → Download backup** on one device and **Restore from backup** on the other.

## What's in version 1

| Feature | Where |
|---|---|
| 3 Level 1 lessons (What Is Psychology?, Research Methods, Learning) with highlighted key terms | Learn |
| Quiz after each lesson (multiple choice with explanations; 70% completes the lesson) | end of each lesson |
| Flashcards with spaced repetition (cards you miss come back sooner) | Review |
| Progress: lessons, quiz scores, reviews coming up, all your notes, backup/restore | Progress |
| Searchable glossary built from every lesson's key terms | Glossary |
| Reading list with status (want / reading / finished), notes, suggestions | Books |
| Personal notes on each lesson | bottom of each lesson |

Each lesson also lists its **key researchers** and **key studies**, and marks each study as *well supported*,
*debated*, *didn't replicate* or *historical*.

## How the flashcards are scheduled

A simplified version of the SM-2 method (used by Anki). After seeing the answer you rate yourself:

- **Again:** back in 10 minutes, and the card starts over
- **Hard:** a slightly longer gap, and the card will grow more slowly from now on
- **Good:** 1 day → 3 days → then about 2.5× longer each time
- **Easy:** a bigger jump

At most 20 brand-new cards are introduced per day so reviews don't pile up. The code is in `js/srs.js`.

## How it's organized

```
index.html              the page skeleton and navigation
css/style.css           the look (light and dark mode)
js/core.js              helpers, saving data, the router (which page to show), key-term pop-up
js/srs.js               flashcard scheduling
js/views/*.js           one file per page: home, learn, lesson, quiz, review, glossary, books, progress
js/main.js              starts the app
content/curriculum.js   the course map: levels, lessons, modules, specialization tracks
content/lessons/*.js    one file per lesson: text, terms, researchers, studies, quiz, flashcards
content/books.js        suggested reading
sw.js, manifest.webmanifest, icon.svg   offline use and "Add to Home Screen"
```

The **content is kept apart from the code**: adding a lesson never means touching the app's logic.

## Adding a lesson

1. Copy one of the files in `content/lessons/`, give it a new `id` that matches an entry in `content/curriculum.js`.
2. Add a `<script>` line for it in `index.html` (next to the other lessons), and its path to `FILES` in `sw.js`.
3. In the text, mark key terms as `[[term]]` or `[[shown text|term]]`. Each must match a term in some lesson's `terms`
   list (the browser console warns you if one doesn't).
4. Give every flashcard a unique `id` and **never change it later**: your review history is stored under that id.

## Your data

Everything is saved in the browser's `localStorage` under the key `psychStudy.v1`. Private/incognito windows
may not keep it. Clearing your browser's site data deletes it, so download a backup now and then.
