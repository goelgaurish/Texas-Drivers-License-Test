// Builds the static questions-and-answers page from the quiz data in index.html.
// Run from the repo root after changing questions:  node scripts/build-qa.js
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const CH = eval("(" + html.match(/const CH=(\{[^}]*\});/)[1] + ")");
const Q = eval(html.match(/const Q=(\[[\s\S]*?\n\]);/)[1]);
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const SHAPE = { oct: "an octagon", tri: "a downward-pointing triangle", pent: "a pentagon", circ: "a circle", pen: "a pennant", dia: "a diamond" };
const URL = "https://txdriver.gaurishgoel.com/texas-drivers-license-test-questions-and-answers/";
let n = 0;
const sections = Object.keys(CH).map(c => {
  const qs = Q.filter(q => q[0] == c);
  return `<h2 id="ch${c}">Chapter ${c}: ${esc(CH[c])} (${qs.length})</h2>\n` + qs.map(([, q, o, e, sh]) => {
    n++;
    const text = sh ? q.replace("this shape", SHAPE[sh] + " shape").replace("this pennant shape", "a pennant shape").replace(" like this", "") : q;
    return `<div class="qa"><h3>${n}. ${esc(text)}</h3><p class="a">${esc(o[0])}</p><p class="e">${esc(e)}</p></div>`;
  }).join("\n");
}).join("\n");
const toc = Object.keys(CH).map(c => `<li><a href="#ch${c}">${c}. ${esc(CH[c])}</a></li>`).join("");
const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Texas Driver License Test Questions and Answers (${Q.length}, 2026)</title>
<meta name="claude:search" content="All ${Q.length} practice questions for the Texas driver license written test on one page, grouped by Texas Driver Handbook chapter, each with the correct answer and a short explanation. A plain study list styled with a yellow road-sign header.">
<meta name="description" content="${Q.length} Texas driver license written test questions with answers and explanations, grouped by chapter of the 2026 Texas Driver Handbook. Parking distances, signs, right-of-way, speed limits and more.">
<link rel="canonical" href="${URL}">
<meta property="og:type" content="article">
<meta property="og:title" content="Texas Driver License Test: ${Q.length} Questions and Answers">
<meta property="og:description" content="Every practice question with the answer and explanation, by handbook chapter.">
<meta property="og:url" content="${URL}">
<meta property="og:image" content="https://txdriver.gaurishgoel.com/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffc72c">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">
{"@context":"https://schema.org","@graph":[
{"@type":"Article","headline":"Texas driver license test questions and answers","description":"${Q.length} practice questions for the Texas Class C written test with answers and explanations.","inLanguage":"en-US","mainEntityOfPage":"${URL}","image":"https://txdriver.gaurishgoel.com/og.png","educationalUse":"Test preparation"},
{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Practice test","item":"https://txdriver.gaurishgoel.com/"},{"@type":"ListItem","position":2,"name":"Questions and answers","item":"${URL}"}]}
]}
</script>
</head>
<body>
<header class="band"><div class="wrap">
 <nav class="top"><a href="/">Texas driver test practice</a><a href="/how-to-get-a-texas-drivers-license/">Get a license</a><a href="/texas-road-signs-test/">Road signs</a><a href="/texas-drivers-license-test-questions-and-answers/">All questions</a></nav>
 <h1>Texas driver license test questions and answers</h1>
 <p>All ${Q.length} practice questions with the correct answer and why, grouped by chapter of the Texas Driver Handbook (DL-7, January 2026).</p>
 <a class="cta" href="/">Take the practice test</a>
</div></header>
<main class="band"><div class="wrap">
<p class="note">Reading answers helps, but testing yourself works better. Once you've read a chapter, try the <a href="/">30-question practice test</a>.</p>
<nav class="scroll" aria-label="Chapters"><ul class="toc">${toc}</ul></nav>
${sections}
</div></main>
<footer class="band"><div class="wrap">This site is an independent study aid and is not affiliated with the Texas Department of Public Safety. These are practice questions written from the official <a href="https://www.dps.texas.gov/internetforms/forms/dl-7.pdf">Texas Driver Handbook (DL-7)</a>, not the real DPS test questions.</div></footer>
</body>
</html>
`;
const dir = path.join(root, "texas-drivers-license-test-questions-and-answers");
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "index.html"), page);
console.log("Wrote", Q.length, "questions");
