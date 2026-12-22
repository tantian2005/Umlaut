<p align="center"><img src="icons/icon.svg" width="88" alt=""></p>

<h1 align="center">Umlaut</h1>

<p align="center">German grammar practice from A1 to C1, aimed at the grammar you need for TestDaF level 4 (TDN 4).</p>

<p align="center"><a href="README.md">中文</a> · <b>English</b> · <a href="README.de.md">Deutsch</a></p>

<p align="center"><a href="https://tantian2005.github.io/Umlaut/"><b>Open Umlaut</b></a></p>

![Learning path, answer explanation and stats page](.github/screenshots/app-en.png)

Umlaut is a free web app that runs in the browser on computers, tablets and phones. There is no sign-up and there are no ads, and once it is on your home screen it works offline. You can learn in English or Chinese: the grammar notes, explanations and translations all follow the language you pick.

## Features

- **Learning path:** 51 units with 2229 exercises, in order from A1 to C1. Lessons start with multiple choice and matching, move on to gaps and word order, and end with translation and rewriting.
- **Placement test:** pick your rough level, answer at most 24 questions, and start at the right chapter.
- **Explanations:** every exercise has one, and multiple-choice questions tell you what is wrong with each wrong option.
- **Flexible marking:** translations accept any valid word order, and the app points out typos, wrong endings, and extra or missing words.
- **Spaced review:** wrong answers come back after 1, 3, 7 and 16 days, right answers after 3, 10, 30 and 90 days.
- **Weak spots:** see your accuracy by exercise type and unit, and practise your common mistakes by category.
- **Dictation:** about 1750 sentences, read at normal or slow speed. If you can't listen right now, tap "No audio" to get a different question. Your device needs a German voice.
- **Words and reference:** 542 words, all taken from the exercise sentences, with flashcards. The grammar reference covers adjective endings, prepositions, verbs with prepositions, connectors and alternatives to the passive.
- **TestDaF mock test:** unlocked after C1.1, with 30 questions in 30 minutes. You get a score for each part and a list of units to review.

## Content

The chapters follow the course levels of the Goethe-Institut. A1 and A2 cover only the basics you need before B1. Each chapter ends with a test of 15 questions. You have 4 hearts and lose one for each mistake; if you lose them all, you don't pass.

| Chapter | Topic | Units | Exercises |
|---|---|---|---|
| A1 | First steps (Erste Schritte) | 4 | 146 |
| A2 | Everyday life (Alltag) | 4 | 141 |
| B1.1 | Strengthen the basics (Grundlagen festigen) | 8 | 379 |
| B1.2 | Longer sentences (Sätze erweitern) | 8 | 350 |
| B2.1 | Arguing and guessing (Argumentieren & vermuten) | 9 | 380 |
| B2.2 | Written language (Schriftsprache) | 8 | 336 |
| C1.1 | Academic language (Wissenschaftssprache) | 5 | 250 |
| C1.2 | TestDaF writing (TestDaF-Schreiben) | 5 | 247 |

The exercise types are multiple choice, gap fill, word order, matching, translation, rewriting, find the error, short texts with gaps, and dictation. Dictation is not included in the numbers above. For a harder course, turn on "Advanced mode" in the settings: from B1 up, word-order exercises become translations from the third lesson of each unit, and you get more dictation.

## Install on your phone

1. Open <https://tantian2005.github.io/Umlaut/> in your phone's browser.
2. Choose "Add to Home Screen" in the share menu or browser menu.
3. Open it once from the home screen. After that it works without a connection.

## Your progress

Your progress is stored only in the browser you use. There is no account and no copy on a server. Clearing your browser data deletes it, so export a copy now and then under "Settings → Data". Chrome and Edge on a computer can also back up to a local file automatically.

To move to another device, show the QR code on the old one and scan it with the new one, or type in the 4-digit code. When you are online, the progress is encrypted and passed straight to the other device through the public relay ppng.io, which does not store it. When you are offline, the app shows a loop of QR codes instead. Progress from both devices is merged, so neither overwrites the other.

## Development

The app is plain JavaScript with no build step. Double-click `index.html` to open it. Offline mode needs a local server:

```
python -m http.server 8767
```

Then open <http://localhost:8767>.

| Path | Contents |
|---|---|
| `js/app.js` | Routing and pages |
| `js/lesson.js` | Exercise engine and marking |
| `js/store.js` | Progress and review intervals |
| `js/sync.js`, `js/backup.js` | QR code transfer, automatic backup |
| `js/i18n.js` | Interface text |
| `js/data/` | Chapters, grammar notes, exercises and words, with the English content in `en/` |
| `css/app.css` | Styles |
| `sw.js` | Offline cache |
| `tests.html`, `tools/` | Test page, lint and automated tests |

### Add exercises

Each exercise is one line, for example:

```
c Sentence with ___. | correct answer | wrong option | wrong option | wrong option # explanation
i Sentence with ___. | answer;another accepted answer | hint # explanation
o Meaning in Chinese | German sentence. | another word order # explanation
```

The comments in [`js/data/dsl.js`](js/data/dsl.js) describe the other types and how to add the English content. See [`js/data/bank-a.js`](js/data/bank-a.js) for working examples.

### Tests

Open `tests.html` in a browser. The line at the top should read「全部通过」("all passed"; the test page is in Chinese). The tests don't touch your real progress. The command-line checks need Playwright and the local server from above:

```
node tools/lint.js
node tools/run-tests.js
```

Add `--full` to check every exercise. GitHub Actions checks pull requests and the `main` branch. If you change app files, raise the version number of `CACHE` in `sw.js` by 1, or users will keep getting the old files. If you change the number of exercises, update all three READMEs; the automated tests compare the numbers.
