// Génère une page HTML statique par dossier (dossiers/<id>/index.html), par article
// et par fiche « Rappel des faits » (rappels/<id>/index.html), ainsi que le sitemap,
// à partir de data.js, pour que Google puisse trouver chaque dossier séparément.
// Usage, depuis la racine du dépôt : node outils/pages-dossiers.js
// À relancer après chaque modification de data.js (une action GitHub le fait aussi).
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RACINE = path.join(__dirname, "..");
const SITE = "https://kriseis.eu";
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(RACINE, "data.js"), "utf8"), ctx);
const K = ctx.window.KRISEIS;
const ARTICLES = require(path.join(RACINE, "articles.js"));
const boutonsPartage = require(path.join(RACINE, "partage.js"));

const MOIS = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const esc = s => String(s == null ? "" : s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const dateFr = d => { if (!d) return "à déterminer"; const [y,m,j] = d.split("-").map(Number); return (j===1?"1er":j) + " " + MOIS[m-1] + " " + y; };
const REL = { off:"Officiel", press:"Presse", analyse:"Analyse", claim:"Allégation" };
const STATUT = { actif:"Suivi actif", veille:"En veille", clos:"Clos" };
const coupe = (s, n) => { s = String(s || ""); if (s.length <= n) return s; const c = s.slice(0, n - 1); return c.slice(0, c.lastIndexOf(" ")) + "…"; };
const source = x => x.url
  ? `<span class="src">Source : <a href="${esc(x.url)}" rel="noopener" target="_blank">${esc(x.src || x.url)}</a>${x.rel ? ` <span class="rel r-${esc(x.rel)}">${esc(REL[x.rel] || x.rel)}</span>` : ""}</span>`
  : (x.src ? `<span class="src">Source : ${esc(x.src)}</span>` : "");

// Habillage commun aux pages de dossier et aux articles.
function coquille({ title, url, desc, date, fichier }, corps) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title, "url": url, "inLanguage": "fr", "description": desc,
    "dateModified": date,
    "isPartOf": { "@id": `${SITE}/#site` },
    "publisher": { "@id": `${SITE}/#organisation` }
  };
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Page générée par outils/pages-dossiers.js à partir de ${fichier} : ne pas modifier à la main. -->
<title>${esc(title)} — Kriseis</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0a1a2e">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="${url}">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Kriseis">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)} — Kriseis">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}/partage.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="fr_FR">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:site" content="@KRISEISEU">
<meta name="twitter:title" content="${esc(title)} — Kriseis">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/partage.jpg">
<script type="application/ld+json">
${JSON.stringify(ld, null, 1)}
</script>
<style>
@font-face{font-family:"Share Tech Mono";font-display:swap;src:url(/polices/share-tech-mono-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Roboto Condensed";font-weight:400;font-display:swap;src:url(/polices/roboto-condensed-latin-400-normal.woff2) format("woff2")}
@font-face{font-family:"Roboto Condensed";font-weight:700;font-display:swap;src:url(/polices/roboto-condensed-latin-700-normal.woff2) format("woff2")}
:root{--bg:#0a1a2e;--panel:rgba(14,34,58,.92);--muted:#7f97a6;--cyan:#3fd0e6;--cyan-d:rgba(63,208,230,.3);--green:#3ee08f;--red:#ff4b3e;--ochre:#ffb627;--mono:"Share Tech Mono",ui-monospace,monospace;--sans:"Roboto Condensed","Arial Narrow",Arial,sans-serif}
*{box-sizing:border-box}html{background:var(--bg)}
body{margin:0;background:radial-gradient(ellipse at 50% 0%,#12294a 0%,var(--bg) 60%) fixed;color:#dfeaf0;font:17px/1.6 var(--sans)}
a{color:var(--cyan)}.wrap{max-width:860px;margin:0 auto;padding:0 18px}
header{border-bottom:1px solid var(--cyan-d);background:rgba(6,16,30,.6);padding:16px 0 12px}
.brand{font-family:var(--mono);font-size:24px;letter-spacing:.22em;color:var(--cyan);text-decoration:none}
.brand span{color:var(--muted);font-size:13px;letter-spacing:.14em;margin-left:10px}
main{padding:24px 0 48px}
h1,h2{font-family:var(--mono);font-weight:400;letter-spacing:.05em;text-transform:uppercase;line-height:1.25}
h1{font-size:24px;margin:6px 0;color:#fff}h2{font-size:15px;margin:30px 0 10px;color:var(--cyan)}
.meta{font-size:14px;color:#93a9b6}
.tag{display:inline-block;font:11px var(--mono);letter-spacing:.08em;text-transform:uppercase;padding:1px 7px;border:1px solid var(--cyan-d);color:var(--muted)}
.st-actif{color:var(--green);border-color:rgba(62,224,143,.4)}.st-veille{color:var(--ochre);border-color:rgba(255,182,39,.4)}
.change{font-size:17px;border-left:2px solid var(--cyan);padding-left:30px;margin-left:0}.change li{margin-bottom:6px}
ul.watch li{margin-bottom:6px}
.timeline{list-style:none;margin:0;padding:0;border-left:1px solid var(--cyan-d)}
.timeline li{position:relative;padding:0 0 18px 18px}
.timeline li::before{content:"";position:absolute;left:-5px;top:8px;width:9px;height:9px;border-radius:50%;background:var(--bg);border:2px solid var(--cyan)}
.date{font:13px var(--mono);color:var(--ochre)}.src{display:block;font-size:13px;color:var(--muted)}
.rel{font:11px var(--mono);letter-spacing:.06em;text-transform:uppercase;padding:0 5px;margin-left:4px;border:1px solid}
.r-off{color:var(--green);border-color:rgba(62,224,143,.4)}.r-press{color:var(--cyan);border-color:var(--cyan-d)}
.r-analyse{color:#b9a7ff;border-color:rgba(185,167,255,.4)}.r-claim{color:var(--red);border-color:rgba(255,75,62,.4)}
.btn{display:inline-block;font:13px var(--mono);letter-spacing:.1em;text-transform:uppercase;border:1px solid var(--cyan);padding:8px 14px;text-decoration:none;margin-top:8px}
.article{border:1px solid var(--cyan-d);padding:10px 14px;margin:16px 0}.article a{font-weight:700}
.pos{list-style:none;margin:0;padding:0}.pos li{padding:0 0 16px}.pos b{color:#fff}.pos .parti{color:#93a9b6}
.partage{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:12px 0 4px;font-size:14px;color:var(--muted)}
.partage>span:first-child{margin-right:4px}
.partage a,.partage button{background:none;border:1px solid var(--cyan-d);color:var(--cyan);font:14px/1.3 var(--sans);padding:6px 10px;text-decoration:none;cursor:pointer}
.partage a:hover,.partage button:hover{border-color:var(--cyan)}
.partage a:focus-visible,.partage button:focus-visible{outline:2px solid var(--cyan);outline-offset:2px}
.partage button{display:none}.js-partage [data-partage="copier"],.menu-partage [data-partage="autre"]{display:inline-block}
.partage-etat{color:var(--green);overflow-wrap:anywhere}
.constat{display:inline-block;border:1px solid;padding:0 9px;margin-right:8px;font-weight:700;white-space:nowrap}
.c-faux{color:var(--red)}.c-trompeur{color:var(--ochre)}.c-nondemontre{color:#b9a7ff}.c-inverifiable{color:#a9bcc7}.c-exact{color:var(--green)}.c-non{color:var(--cyan)}
.cit{margin:8px 0 14px;padding:1px 0 1px 12px;border-left:2px solid var(--cyan-d)}.cit p{margin:0;font-style:italic;color:#fff}
.cit .orig{font-size:14.5px;color:#a9bcc7}.cit footer{border:0;padding:2px 0 0;font-size:13px}
.timeline h3{font:700 17.5px/1.3 var(--sans);color:#fff;margin:2px 0 4px}
footer{border-top:1px solid var(--cyan-d);padding:18px 0 30px;font-size:14px;color:var(--muted)}
</style>
</head>
<body>
<header><div class="wrap"><a class="brand" href="/">KRISEIS<span>// veille européenne</span></a></div></header>
<main class="wrap">
${corps}</main>
<footer><div class="wrap">KRISEIS · <a href="/#apropos">À propos</a> · <a href="/#methode">Méthode</a> · <a href="/#legal">Mentions légales</a> · <a href="https://x.com/KRISEISEU" rel="me noopener" target="_blank">X</a> · <a href="https://bsky.app/profile/kriseis.bsky.social" rel="me noopener" target="_blank">Bluesky</a> · <a href="https://www.linkedin.com/company/147115908" rel="me noopener" target="_blank">LinkedIn</a> · <a href="https://kriseis.substack.com/" rel="me noopener" target="_blank">Substack</a></div></footer>
<script src="/partage.js?v=20261227a"></script>
<script data-goatcounter="https://kriseis.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
`;
}

function page(d) {
  const url = `${SITE}/dossiers/${d.id}/`;
  const chg = Array.isArray(d.change) ? d.change : (d.change ? [d.change] : []);
  const desc = coupe(chg.join(" "), 155);
  const today = K.updated;
  const evts = (d.events || []).slice().sort((a,b) => (b.date||"").localeCompare(a.date||""));
  const ech = [...(d.echeances || []), ...(K.agenda || []).filter(a => a.dossier === d.id)]
    .filter(e => !e.d || (e.d2 || e.d) >= today)
    .sort((a,b) => (a.d || "9999").localeCompare(b.d || "9999"));
  return coquille({ title: d.title, url, desc, date: d.updated || K.updated, fichier: "data.js" }, `  <p class="meta"><a href="/">Tous les dossiers</a> · <span class="tag st-${esc(d.status)}">${esc(STATUT[d.status] || d.status)}</span> · Suivi depuis le ${dateFr(d.since)} · Mis à jour le ${dateFr(d.updated)} · <a href="/?lang=en#${esc(d.id)}" lang="en">Read in English</a></p>
  <h1>${esc(d.title)}</h1>
  ${boutonsPartage({ url, texte: d.title })}
${ARTICLES.filter(a => a.dossier === d.id).map(a => `  <p class="article"><span class="date">Article</span><br><a href="/dossiers/${esc(d.id)}/${esc(a.id)}/">${esc(a.title)}</a></p>
`).join("")}  <h2>Ce qui a changé</h2>
  <ul class="change">${chg.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
${(d.watch && d.watch.length) ? `  <h2>Points à surveiller</h2>
  <ul class="watch">${d.watch.map(w => `<li>${esc(w)}</li>`).join("")}</ul>
` : ""}${ech.length ? `  <h2>Prochaines échéances</h2>
  <ul class="timeline">${ech.map(e => `
    <li><span class="date">${esc(e.dtxt || (e.d ? dateFr(e.d) + (e.d2 ? " → " + dateFr(e.d2) : "") : "À déterminer"))}</span><br>${esc(e.t)}${source(e)}</li>`).join("")}
  </ul>
` : ""}  <h2>Historique</h2>
  <ul class="timeline">${evts.map(e => `
    <li><span class="date">${dateFr(e.date)}</span><br>${esc(e.text)}${source(e)}</li>`).join("")}
  </ul>
  <a class="btn" href="/#${esc(d.id)}">Voir le dossier sur la carte</a>
`);
}

const sources = l => `<span class="src">${l.length > 1 ? "Sources" : "Source"} : ${l.map(([t,u,rel]) => `<a href="${esc(u)}" rel="noopener" target="_blank">${esc(t)}</a>${rel ? ` <span class="rel r-${rel}">${REL[rel]}</span>` : ""}`).join(" · ")}</span>`;

// Espaces insécables autour des guillemets et de la ponctuation double.
const typo = x => esc(x).replace(/« /g, "«\u00a0").replace(/ ([»:;?!])/g, "\u00a0$1");

function pageArticle(a, d) {
  const url = `${SITE}/dossiers/${d.id}/${a.id}/`;
  return coquille({ title: a.title, url, desc: a.desc, date: a.date, fichier: "articles.js" }, `  <p class="meta"><a href="/dossiers/${esc(d.id)}/">Dossier : ${esc(d.title)}</a> · Mis à jour le ${dateFr(a.date)}</p>
  <h1>${typo(a.title)}</h1>
  ${boutonsPartage({ url, texte: a.title })}
${a.intro.map(p => `  <p>${typo(p)}</p>`).join("\n")}
  ${sources(a.introSrc)}
${a.groupes.map(g => `  <h2>${typo(g.titre)}${g.liste.length > 1 ? ` (${g.liste.length})` : ""}</h2>
${g.note ? `  <p>${typo(g.note)}</p>\n` : ""}  <ul class="pos">${g.liste.map(c => `
    <li><b>${esc(c.n)}</b>${c.p ? ` <span class="parti">· ${esc(c.p)}</span>` : ""}<br>${typo(c.t)}${sources(c.s)}</li>`).join("")}
  </ul>
${g.fin ? `  <p>${typo(g.fin)}</p>\n` : ""}`).join("")}  <p class="meta">${typo(a.note)}</p>
  ${sources(a.noteSrc)}
  <p><a class="btn" href="/dossiers/${esc(d.id)}/">Voir le dossier</a></p>
`);
}

// Fiche « Rappel des faits ». Le constat précède toujours l'affirmation (titre, aperçu, texte partagé) :
// une affirmation fausse ne doit pas circuler seule sous le nom de Kriseis.
const CONSTAT = { faux:"Faux", trompeur:"Trompeur", nondemontre:"Non démontré", inverifiable:"Invérifiable", exact:"Exact", non:"Non" };
const srcs = x => x.srcs && x.srcs.length ? sources(x.srcs.map(s => [s.src, s.url, s.rel])) : "";
function citation(c) {
  const trad = c.lang !== "fr" && c.fr;
  return `<blockquote class="cit">${trad ? `<p>${typo(`« ${c.fr} »`)}</p><p class="orig">Texte original : <span lang="${esc(c.lang)}">${esc(c.t)}</span></p>` : `<p lang="${esc(c.lang)}">${typo(`« ${c.t} »`)}</p>`}<footer>${esc(c.who)}, ${dateFr(c.date)}${trad ? " · traduit par Kriseis" : ""}${c.url ? ` · <a href="${esc(c.url)}" rel="noopener" target="_blank">${esc(c.src)}</a>` : ""}</footer></blockquote>`;
}
function pageRappel(x) {
  const url = `${SITE}/rappels/${x.id}/`, d = dossiers.find(d => d.id === x.dossier);
  const title = (x.question ? `${x.title} ${CONSTAT[x.verdict]}.` : `${CONSTAT[x.verdict]} : « ${x.title} »`).replace(/« | [»:?]/g, m => m.replace(" ", "\u00a0"));
  const etapes = (l, date) => `  <ul class="timeline">${l.map(f => `
    <li><span class="date">${date(f)}</span><h3>${typo(f.h)}</h3>${typo(f.t)}${srcs(f)}</li>`).join("")}
  </ul>
`;
  return coquille({ title, url, desc: coupe(x.text, 155), date: x.verif, fichier: "data.js" }, `  <p class="meta"><a href="/#rappels">Rappel des faits</a>${d ? ` · Dossier : <a href="/dossiers/${esc(d.id)}/">${esc(d.title)}</a>` : ""} ${x.question ? "· Question posée par Kriseis " : ""}· Vérifié le ${dateFr(x.verif)} · <a href="/?lang=en#rappel-${esc(x.id)}" lang="en">Read in English</a></p>
  <h1>${typo(x.question ? x.title : `« ${x.title} »`)}</h1>
  <p><b class="constat c-${esc(x.verdict)}">${CONSTAT[x.verdict]}</b>${typo(x.text)}</p>
  ${boutonsPartage({ url, texte: title })}
  <h2>${x.question ? "Dans le débat" : "Ce qui est affirmé"}</h2>
  ${citation(x.cit)}
${(x.plus || []).map(p => `  <p><b>${typo(p.b)}</b> ${typo(p.t)}${srcs(p)}</p>\n`).join("")}  <h2>Ce que disent les sources</h2>
${etapes(x.facts, f => dateFr(f.date))}${(x.sections || []).map(s => `  <h2>${typo(s.h)}</h2>\n${etapes(s.items, f => esc(f.date_txt))}`).join("")}  <h2>Ce qui est exact</h2>
  <p>${typo(x.exact.t)}${srcs(x.exact)}</p>
  <h2>Ce qu'on ne sait pas</h2>
  <ul class="watch">${x.inconnu.map(u => `<li>${typo(u.t)}${srcs(u)}</li>`).join("")}</ul>
  <a class="btn" href="/#rappels">Tous les rappels des faits</a>
`);
}

const dossiers = K.dossiers.filter(d => d.status !== "brouillon");
for (const d of dossiers) {
  const dir = path.join(RACINE, "dossiers", d.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), page(d));
}
const articles = ARTICLES.map(a => ({ a, d: dossiers.find(d => d.id === a.dossier) })).filter(x => x.d);
for (const { a, d } of articles) {
  const dir = path.join(RACINE, "dossiers", d.id, a.id);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), pageArticle(a, d));
}
// Le dossier rappels/ est refait à chaque fois : une fiche retirée de data.js ne doit pas rester en ligne.
const rappels = K.rappels || [];
fs.rmSync(path.join(RACINE, "rappels"), { recursive: true, force: true });
fs.mkdirSync(path.join(RACINE, "rappels"));
for (const x of rappels) {
  const dir = path.join(RACINE, "rappels", x.id);
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, "index.html"), pageRappel(x));
}
// Sitemap : accueil + une entrée par dossier, par article et par fiche.
const urls = [`  <url><loc>${SITE}/</loc><lastmod>${K.updated}</lastmod></url>`]
  .concat(dossiers.map(d => `  <url><loc>${SITE}/dossiers/${d.id}/</loc><lastmod>${d.updated || K.updated}</lastmod></url>`))
  .concat(articles.map(({ a, d }) => `  <url><loc>${SITE}/dossiers/${d.id}/${a.id}/</loc><lastmod>${a.date}</lastmod></url>`))
  .concat(rappels.map(x => `  <url><loc>${SITE}/rappels/${x.id}/</loc><lastmod>${x.verif}</lastmod></url>`));
fs.writeFileSync(path.join(RACINE, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
console.log(`${dossiers.length} pages de dossier, ${articles.length} article(s) et ${rappels.length} fiche(s) générés, sitemap à ${urls.length} adresses.`);
