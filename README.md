# Texas Driver License Written Test Practice

A single-page practice quiz for the Texas Class C knowledge (written) test, with 242 multiple-choice questions written from the [Texas Driver Handbook (DL-7, January 2026)](https://www.dps.texas.gov/internetforms/forms/dl-7.pdf).

- **30-question test**: random questions, scored at the real 70% pass mark (21/30)
- **Study a chapter**: every question from one handbook chapter
- **My mistakes**: retry questions you got wrong
- **Key numbers**: distances, speeds and deadlines to memorize

Progress is saved in the browser (localStorage). No build step: the whole app is `index.html`.

These are practice questions, not the official DPS test questions. Always check the current handbook.

## Site structure

| Path | Page |
|---|---|
| `/` | Interactive quiz, study guide and FAQ |
| `/how-to-get-a-texas-drivers-license/` | Steps, documents, fees, road test |
| `/texas-road-signs-test/` | Sign shapes, colors, signals, markings |
| `/texas-drivers-license-test-questions-and-answers/` | All questions as static text (generated) |

After editing questions in `index.html`, regenerate the Q&A page with `node scripts/build-qa.js`, and update `lastmod` in `sitemap.xml`.
