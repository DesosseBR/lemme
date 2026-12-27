#!/usr/bin/env node
/* Construit content/index.js (fiches légères de tous les exercices, chapitres, notions) et content/search.js (mots pour la recherche),
   puis met à jour les numéros de version dans index.html.
   À lancer après toute modification dans content/ ou assets/ :  node scripts/build-index.js
   La liste des fichiers de contenu est dans content/ORDRE.txt. */
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, ".."), C = f => path.join(ROOT, "content", f + ".js");
const ORDER = fs.readFileSync(path.join(ROOT, "content/ORDRE.txt"), "utf8").split("\n").map(x => x.trim()).filter(x => x && x[0] !== "#");
const hash = p => crypto.createHash("sha1").update(fs.readFileSync(p)).digest("hex").slice(0, 8);

/* ---------- 1. Tout charger, en notant quel fichier apporte quoi ---------- */
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const defs = new Map(), raps = new Map(), meth = {}, patch = new Map();
let cur = "";
const add = (m, k, v) => { if (!m.has(k)) m.set(k, new Set()); m.get(k).add(v); };
for (const f of ORDER) {
  cur = f;
  const src = fs.readFileSync(C(f), "utf8"), L0 = ctx.LEMME;
  const patches = f !== "core" && /LEMME\.EXERCISES/.test(src);
  const before = patches ? new Map(L0.EXERCISES.map(e => [e.id, JSON.stringify(e)])) : null;
  vm.runInContext(src, ctx, { filename: f + ".js" });
  const L = ctx.LEMME;
  if (f === "core") {
    const ex = L.exercises, ra = L.rappels, ju = L.jury;
    L.exercises = function (l) { l.forEach(e => add(defs, e.id, cur)); return ex.call(this, l); };
    L.jury = function (id, o) { add(defs, id, cur); return ju.call(this, id, o); };
    L.rappels = function (m) { Object.keys(m).forEach(k => add(raps, k, cur)); return ra.call(this, m); };
    Object.keys(L.RAPPELS).forEach(k => add(raps, k, "core"));
  }
  if (patches) L.EXERCISES.forEach(e => { if (f !== "titles" && before.has(e.id) && before.get(e.id) !== JSON.stringify(e)) add(patch, e.id, f); });
}
const L = ctx.LEMME;
/* Notions complétées par content/usages.txt : les nouvelles vont dans NOTIONS, les utilisations dans content/usages.js (chargé au premier clic). */
const US = {}, gras = s => s.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/\(HP\)/g, '<span class="hp">hors programme</span>');
{
  let id = null, sens = "";
  fs.readFileSync(path.join(ROOT, "content/usages.txt"), "utf8").split("\n").forEach((l, i) => {
    const err = m => { throw new Error(`usages.txt ligne ${i + 1} : ${m}`); };
    if (!l.trim() || /^# /.test(l)) return;
    if (l.startsWith("## ")) {
      const [k, p, t] = l.slice(3).split(" ¦ ").map(x => x.trim()); id = k; sens = ""; US[id] = US[id] || [];
      if (p) { new RegExp("(?:" + p + ")", "iu"); L.NOTIONS[id] = { p, t: t.replace(" (HP)", ""), b: /\(HP\)/.test(t) ? '<p><span class="hp">hors programme</span></p>' : "" }; } else if (!L.NOTIONS[id]) err("notion inconnue " + id);
      return;
    }
    if (l.startsWith("= ")) { sens = l.slice(2).trim(); return; }
    if (l.startsWith("T: ")) { new RegExp(l.slice(3)); L.NOTIONS[id].r = l.slice(3).trim(); return; }
    if (l.startsWith("D: ")) { L.NOTIONS[id].b += `<div class="sbox">$$${l.slice(3).trim()}$$</div>`; return; }
    const c = l.split(" ¦ "); if (c.length !== 4) err(c.length + " champs");
    new RegExp(c[3], "i"); if (/[<]/.test(c[1])) err("écrire \\lt");
    US[id].push([gras(c[0]), c[1].trim(), gras(c[2]), c[3].trim(), sens]);
  });
}
/* content/pourquoi.txt : pourquoi une propriété est vraie dans une étape précise. « @ exercice », puis « étape notion ¦ ce qu'on affirme ¦ la raison » (« // » sépare les lignes). */
const PQ = {};
{
  let id = "", ex = null;
  fs.readFileSync(path.join(ROOT, "content/pourquoi.txt"), "utf8").split("\n").forEach((l, i) => {
    const err = m => { throw new Error(`pourquoi.txt ligne ${i + 1} : ${m}`); };
    if (!l.trim() || l[0] === "#") return;
    if (l.startsWith("@ ")) { id = l.slice(2).trim(); ex = L.EXERCISES.find(e => e.id === id); if (!ex) err("exercice inconnu " + id); PQ[id] = PQ[id] || {}; return; }
    const c = l.split(" ¦ "); if (c.length !== 3) err(c.length + " champs");
    const [k, n] = c[0].trim().split(" "), st = ex.steps[+k], N = L.NOTIONS[n]; if (!st || !N) err("étape ou notion inconnue");
    if (!new RegExp("(?<![\\p{L}\\p{N}-])(?:" + N.p + ")(?![\\p{L}\\p{N}-])", "iu").test(String(st.b).replace(/\$[^$]*\$/g, " "))) err(`« ${n} » n'est pas dans l'étape ${k} de ${id}`);
    if (/<(?!\/?b>)/.test(c[1] + c[2]) || (c[1].split("$").length + c[2].split("$").length) % 2) err("écrire \\lt, et fermer les $");
    PQ[id][k + "|" + n] = [gras(c[1].trim()), gras(c[2].trim())];
  });
}
fs.writeFileSync(path.join(ROOT, "content/usages.js"), `/* Généré par scripts/build-index.js à partir de content/usages.txt et content/pourquoi.txt. */\nLEMME.USAGES = ${JSON.stringify(US)};\nLEMME.POURQUOI = ${JSON.stringify(PQ)};\n`);
const A = L.SUBJECTS.find(s => s.id === "annales").years.mp;
L.EXERCISES.forEach(e => { if (e.__ann && A[e.chap]) { const c = A[e.chap]; e.title = c.titre; e.tt = undefined; if (c.duree) e.time = c.duree; } });

/* ---------- 2. Fichiers nécessaires à chaque exercice ---------- */
const FILES = ORDER.filter(f => !["core", "pdfs"].includes(f)), pos = new Map(ORDER.map((f, i) => [f, i]));
const from = {}; for (const [id, main] of Object.entries(L.ALIAS)) (from[main] = from[main] || []).push(id);
/* Outils partagés entre fichiers (window.__LA, etc.) : un fichier qui s'en sert a besoin de ceux qui les définissent. */
const SRC = new Map(ORDER.map(f => [f, fs.readFileSync(C(f), "utf8")])), DEP = new Map();
const makers = {}; for (const [f, s] of SRC) for (const m of s.matchAll(/window\.(__\w+)(?:\.\w+)?\s*(?:\|\|)?=(?!=)/g)) (makers[m[1]] = makers[m[1]] || new Set()).add(f);
for (const [f, s] of SRC) { const d = new Set(); for (const m of s.matchAll(/\b(__[A-Za-z]\w*)/g)) (makers[m[1]] || []).forEach(x => { if (x !== f && pos.get(x) < pos.get(f)) d.add(x); }); DEP.set(f, d); }
const close = s => { const st = [...s]; while (st.length) for (const d of DEP.get(st.pop()) || []) if (!s.has(d)) { s.add(d); st.push(d); } return s; };
const need = e => {
  const s = new Set();
  [e.id, ...(from[e.id] || [])].forEach(id => { (defs.get(id) || []).forEach(f => s.add(f)); (patch.get(id) || []).forEach(f => s.add(f)); });
  e.steps.forEach(st => (st.rappels || []).forEach(r => (raps.get(r) || []).forEach(f => s.add(f))));
  (e.prereq || []).forEach(p => p.r && (raps.get(p.r) || []).forEach(f => s.add(f)));
  close(s); s.delete("core"); return [...s].sort((a, b) => pos.get(a) - pos.get(b)).map(f => FILES.indexOf(f));
};

/* ---------- 3. Lien avec les sujets de concours (calculé ici : il faut lire tous les sujets) ---------- */
const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const plain = h => String(h || "").replace(/<[^>]+>/g, " ").replace(/\\[a-zA-Z]+/g, " ");
const rt = id => ((L.RAPPELS[id] || {}).t || "").replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
const ANN = L.EXERCISES.filter(x => x.subj === "annales").map(x => ({ x, T: x.steps.map(st => norm(plain(st.t + " " + st.b))) }));
const ALL = ANN.flatMap(a => a.T), lim = Math.max(3, Math.floor(ALL.length * .12)), cnt = new Map();
const freq = t => { const k = norm(t); if (!cnt.has(k)) cnt.set(k, ALL.reduce((a, x) => a + (x.includes(k) ? 1 : 0), 0)); return cnt.get(k); };
function links(e) {
  if (e.subj === "annales") return [];
  const th = e.themes || [...new Set([...new Set(e.steps.flatMap(st => st.rappels || []))].filter(r => L.RAPPELS[r]).map(rt).filter(t => t.length >= 6 && !/[$\\^_{}]/.test(t)))].map(t => [t, freq(t)]).filter(([, n]) => n >= 1 && n <= lim).sort((a, b) => a[1] - b[1]).slice(0, 6).map(x => x[0]);
  const keys = th.map(t => [t, norm(t)]); if (!keys.length) return [];
  return ANN.map(({ x, T }) => {
    let best = -1, bh = [], bn = 0; const tot = new Set();
    T.forEach((txt, i) => { const h = keys.filter(([, k]) => txt.includes(k)); h.forEach(([t]) => tot.add(t)); const n = h.reduce((a, [, k]) => a + txt.split(k).length - 1, 0); if (h.length > bh.length || (h.length === bh.length && n > bn)) { best = i; bh = h.map(([t]) => t); bn = n; } });
    return { x, i: best, hit: tot.size, bh, n: bn };
  }).filter(r => r.i >= 0).sort((a, b) => b.hit - a.hit || b.n - a.n).slice(0, 3).map(r => { const st = r.x.steps[r.i]; return [r.x.id, r.i, st.q == null ? null : st.q, st.t, r.bh]; });
}

/* ---------- 4. Écrire ---------- */
const KEEP = ["id", "subj", "year", "chap", "classique", "level", "time", "title", "tt", "kind", "concours", "annee", "plus", "sujet", "part", "__ann"];
const stubs = L.EXERCISES.map(e => {
  const o = {}; KEEP.forEach(k => { if (e[k] !== undefined && e[k] !== null) o[k] = e[k]; });
  const qs = e.steps.map(s => s.q).filter(q => q != null);
  o.nq = new Set(qs).size || e.steps.length; if (qs.length) o.qr = [qs[0], qs[qs.length - 1]];
  const r = [...new Set(e.steps.flatMap(s => s.rappels || []))].filter(k => L.RAPPELS[k]); if (r.length) o.raps = r;
  const l = links(e); if (l.length) o.ann = l;
  if (e.subj !== "annales" && e.steps.length <= 10 && String(e.enonce).replace(/<[^>]+>/g, " ").length <= 1500) { const n = e.steps.filter(s => !/^(Conclusion|Conclure|Vérifications?)$/.test(s.t)).length; if (n) o.rx = n; } /* étapes jouables dans « Réflexe », sur de vrais exercices */
  o.f = need(e); o.lite = 1; return o;
});
/* Cartes de révision : content/cartes.txt donne content/cartes.js (chargé avec la première carte) et le nombre de cartes par chapitre. */
const CARTES = {}, QCM = {}, REFLEXES = [];
const h = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const txt = s => h(s).split(/(\$[^$]*\$|`[^`]*`)/).map(x => x[0] === "`" ? `<code>${x.slice(1, -1)}</code>` : x[0] === "$" ? x : x.replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")).join("").replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/(\$[^$]*\$|<\/code>)([.,;:)]+)/g, (m, a, p) => a[0] === "$" ? `<span class="nw">${a}${p}</span>` : m).replace(/ ([:;?!])/g, "\u00a0$1").replace("(HP)", '<span class="hp">hors programme</span>');
{
  let k = "", ids;
  fs.readFileSync(path.join(ROOT, "content/cartes.txt"), "utf8").split("\n").forEach((l, i) => {
    const err = m => { throw new Error(`cartes.txt ligne ${i + 1} : ${m}`); };
    if (!l.trim() || /^# /.test(l)) return;
    if (l.startsWith("## ")) {
      const [a, t] = l.slice(3).split(" ¦ "), [s, y, n] = a.trim().split(" "), S = L.SUBJECTS.find(x => x.id === s), c = S && S.years[y] && S.years[y][+n];
      if (!c || c.t !== t.trim()) err("chapitre inconnu ou titre différent");
      k = `${s}-${y}-${n}`; if (CARTES[k]) err("chapitre en double"); CARTES[k] = []; ids = new Set(); return;
    }
    const c = l.split(" ¦ "); if (c.length !== 2) err(c.length + " champs");
    if (c.some(x => x.split("$").length % 2 === 0 || x.split("`").length % 2 === 0) || /\$[^$]*[<>][^$]*\$/.test(l.replace(/`[^`]*`/g, ""))) err("fermer les $ et les `, écrire \\lt");
    const id = crypto.createHash("sha1").update(c[0].trim()).digest("hex").slice(0, 7); if (ids.has(id)) err("question en double"); ids.add(id);
    const r = c[1].replace(/`[^`]*`/g, x => x.replace(/ \/\/ /g, "\u0001")).split(" // ").map(x => x.replace(/\u0001/g, " // ")).map((x, j) => { x = x.trim(); return /^\$[^$]+\$$/.test(x) ? `<div class="cf">$$${h(x.slice(1, -1).replace(/^\\displaystyle\s*/, ""))}$$</div>` : `<p>${txt(x)}</p>`; }).join("");
    /* longue formule à retenir : la carte propose de prendre une feuille */
    const F = (c[1].match(/\$[^$]*\$/g) || []).map(x => x.slice(1, -1).replace(/\\(?:mathrm|mathcal|mathbb|operatorname|displaystyle|text|vec|overrightarrow|Big|big|quad|qquad|[,; !])/g, "").replace(/\\[a-zA-Z]+/g, "x").replace(/[{}^_\s]/g, "").length), feuille = Math.max(0, ...F) >= 24 || F.reduce((x, y) => x + y, 0) >= 44 || /\\begin/.test(c[1]);
    CARTES[k].push(feuille ? [id, txt(c[0].trim()), r, 1] : [id, txt(c[0].trim()), r]);
  });
}
/* QCM par chapitre et réflexes par thème : même écriture que les cartes */
const lignes = (f, titre, ajoute) => {
  let k = null, ids = new Set();
  fs.readFileSync(path.join(ROOT, "content", f), "utf8").split("\n").forEach((l, i) => {
    const err = m => { throw new Error(`${f} ligne ${i + 1} : ${m}`); };
    if (!l.trim() || /^# /.test(l)) return;
    if (l.startsWith("## ")) { k = titre(l.slice(3).trim(), err); return; }
    const c = l.split(" ¦ ").map(x => x.trim()); if (c.length < 5 || c.length > 6) err(c.length + " champs");
    if (c.some(x => x.split("$").length % 2 === 0 || x.split("`").length % 2 === 0) || /\$[^$]*[<>][^$]*\$/.test(l.replace(/`[^`]*`/g, ""))) err("fermer les $ et les `, écrire \\lt");
    if (new Set(c.slice(1, -1)).size !== c.length - 2) err("deux réponses identiques");
    const id = crypto.createHash("sha1").update(c[0]).digest("hex").slice(0, 7); if (ids.has(id)) err("question en double"); ids.add(id);
    ajoute(k, [id, txt(c[0]), c.slice(1, -1).map(txt), txt(c[c.length - 1])]);
  });
};
lignes("qcm.txt", (t, err) => { const [a, n] = t.split(" ¦ "), [s, y, i] = a.trim().split(" "), S = L.SUBJECTS.find(x => x.id === s), c = S && S.years[y] && S.years[y][+i]; if (!c || c.t !== n.trim()) err("chapitre inconnu ou titre différent"); return `${s}-${y}-${i}`; }, (k, q) => (QCM[k] = QCM[k] || []).push(q));
const TYPES = new Set("eg in ex un pt eq en im li na so it ef re pa mo lq hy pi bl fm co al".split(" ")); /* types de question, voir RTY dans assets/app.js ; sans type : une information de l'énoncé */
lignes("reflexes.txt", (l, err) => { const [t, ty] = l.split(" ¦ "), m = t.match(/^(\w+) (mpsi|mp) (?:([23]) )?(\D.+)$/); if (!m) err("thème mal écrit"); if (ty && !TYPES.has(ty)) err("type inconnu"); let i = REFLEXES.findIndex(x => x.s === m[1] && x.y === m[2] && x.t === m[4]); if (i < 0) { if (m[3] && !ty) err("thème inconnu au niveau de base"); i = REFLEXES.push({ s: m[1], y: m[2], t: m[4], q: [] }) - 1; } return [i, +(m[3] || 1), ty]; }, ([k, n, ty], q) => REFLEXES[k].q.push(ty ? [...q, n, ty] : [...q, n]));
/* « Trouve l'erreur » (pieges.txt) et « L'hypothèse qui manque » (hypotheses.txt) */
const PIEGES = [], HYPOS = [];
const jeu = (f, L0, lit) => {
  let T = null; const ids = new Set();
  fs.readFileSync(path.join(ROOT, "content", f), "utf8").split("\n").forEach((l, i) => {
    const err = m => { throw new Error(`${f} ligne ${i + 1} : ${m}`); };
    if (!l.trim() || /^# /.test(l)) return;
    if (l.startsWith("## ")) { const m = l.slice(3).trim().match(/^(mpsi|mp) (.+)$/); if (!m) err("thème mal écrit"); L0.push(T = { y: m[1], t: m[2], q: [] }); return; }
    const c = l.split(" ¦ ").map(x => x.trim()); if (c.some(x => x.split("$").length % 2 === 0) || /\$[^$]*[<>][^$]*\$/.test(l)) err("fermer les $, écrire \\lt");
    const id = crypto.createHash("sha1").update(c[0]).digest("hex").slice(0, 7); if (ids.has(id)) err("question en double"); ids.add(id); T.q.push(lit(c, id, err));
  });
};
const IDS = new Set(L.EXERCISES.map(e => e.id));
jeu("pieges.txt", PIEGES, (c, id, err) => { if (c.length < 4 || c.length > 5) err(c.length + " champs"); const G = c[1].split(" // ").map(x => x.trim()), n = G.findIndex(x => x[0] === "*"); if (n < 0 || G.filter(x => x[0] === "*").length !== 1) err("une seule ligne avec *"); if (c[4] && !IDS.has(c[4])) err("exercice inconnu " + c[4]); return [id, txt(c[0]), G.map(x => txt(x.replace(/^\*/, ""))), n, txt(c[2]), txt(c[3]), ...(c[4] ? [c[4]] : [])]; });
jeu("hypotheses.txt", HYPOS, (c, id, err) => { if (c.length !== 6) err(c.length + " champs"); if (c[0].split("___").length !== 2) err("un seul ___"); if (new Set(c.slice(1, 5)).size < 4) err("deux réponses identiques"); return [id, txt(c[0]).replace("___", '<span class="hy">?</span>'), c.slice(1, 5).map(txt), txt(c[5])]; });
fs.writeFileSync(path.join(ROOT, "content/pieges.js"), `/* Généré par scripts/build-index.js à partir de content/pieges.txt. */\nLEMME.PIEGES = ${JSON.stringify(PIEGES)};\n`);
fs.writeFileSync(path.join(ROOT, "content/hypotheses.js"), `/* Généré par scripts/build-index.js à partir de content/hypotheses.txt. */\nLEMME.HYPOS = ${JSON.stringify(HYPOS)};\n`);
fs.writeFileSync(path.join(ROOT, "content/qcm.js"), `/* Généré par scripts/build-index.js à partir de content/qcm.txt. */\nLEMME.QCM = ${JSON.stringify(QCM)};\n`);
fs.writeFileSync(path.join(ROOT, "content/reflexes.js"), `/* Généré par scripts/build-index.js à partir de content/reflexes.txt. */\nLEMME.REFLEXES = ${JSON.stringify(REFLEXES)};\n`);
fs.writeFileSync(path.join(ROOT, "content/cartes.js"), `/* Généré par scripts/build-index.js à partir de content/cartes.txt. */\nLEMME.CARTES = ${JSON.stringify(CARTES)};\n`);
const mf = ORDER.filter(f => /LEMME\.(METHODES|EXMETH)\b/.test(SRC.get(f)));
/* Oraux : un chapitre affiche tous les concours qui y ont au moins un exercice. */
const OR = L.SUBJECTS.find(s => s.id === "oraux");
if (OR) OR.years.mp.forEach((c, i) => { const has = new Set([...(c.cc || []), ...L.EXERCISES.filter(e => e.subj === "oraux" && e.chap === i).map(e => e.concours)]); c.cc = ["ccinp", "mt", "c1", "c2", "mp", "x", "au"].filter(k => has.has(k)); });
const data = { SUBJECTS: L.SUBJECTS, ALIAS: L.ALIAS, NOTIONS: L.NOTIONS, PHRASES: L.PHRASES, CONCOURS: L.CONCOURS, DM: L.DM, KHOLLES: L.KHOLLES };
const out = `/* Généré par scripts/build-index.js. Ne pas modifier à la main. */
Object.assign(LEMME, ${JSON.stringify(data)});
LEMME.lazy = true;
LEMME.FILES = ${JSON.stringify(FILES.map(f => `${f}.js?v=${hash(C(f))}`))};
LEMME.METH_T = ${JSON.stringify(Object.keys(L.METHODES || {}))};
LEMME.METH_F = ${JSON.stringify(mf.map(f => FILES.indexOf(f)))};
LEMME.QCM_N = ${JSON.stringify(Object.fromEntries(Object.entries(QCM).map(([k, v]) => [k, v.length])))};
LEMME.JEUX = ${JSON.stringify(Object.fromEntries(["sup", "spe", "oraux", "concours"].map(k => [k, `content/idees-${k}.js?v=${hash(path.join(ROOT, `content/idees-${k}.js`))}`]).concat(["pieges", "hypotheses"].map(k => [k, `content/${k}.js?v=${hash(path.join(ROOT, `content/${k}.js`))}`]))))};
LEMME.CARTES_N = ${JSON.stringify(Object.fromEntries(Object.entries(CARTES).map(([k, v]) => [k, v.length])))};
LEMME.EXERCISES = ${JSON.stringify(stubs)};
`;
fs.writeFileSync(path.join(ROOT, "content/index.js"), out);
const STOP = new Set("le la les de des du un une et en au aux pour par sur dans avec qui que est sont ou on se ce cette ces son sa ses d l".split(" "));
const words = s => [...new Set(norm(plain(s)).split(/[^a-z0-9]+/).filter(w => w.length > 2 && !STOP.has(w)))].join(" ");
const search = {}; L.EXERCISES.forEach(e => { search[e.id] = words([e.title, ...e.steps.map(s => s.t), ...(e.steps.flatMap(s => s.rappels || []).map(rt)), plain(e.enonce).slice(0, 1500)].join(" ")); });
fs.writeFileSync(path.join(ROOT, "content/search.js"), `/* Généré par scripts/build-index.js. */\nLEMME.SEARCH = ${JSON.stringify(search)};\n`);
/* content/extraits.js : les premières lignes de chaque énoncé, affichées sous le titre dans les listes (chargé avec la première liste). */
const VIDE = new Set("et ou de du des le la les un une en à a au aux par pour sur dans que qui on si tel telle où avec est sont soit alors puis donc notons note pose".split(" "));
const vu = t => t.replace(/\\(?:mathbb|mathcal|mathrm|operatorname|text|left|right|displaystyle|big|Big|bigg|Bigg|frac)\b/g, "").replace(/\\(?:forall|in|subset|cup|cap|mapsto|to|times|leqslant|geqslant|leq|geq|le|ge|lt|gt|neq|equiv|quad|sum|prod|int|mid)\b/g, "xx").replace(/\\(?:Rightarrow|implies|iff|Longrightarrow|Leftrightarrow|Longleftrightarrow|dots|cdots|ldots)\b/g, "xxx").replace(/[=+<>-]/g, "xx").replace(/\\[a-zA-Z]+/g, "x").replace(/[{}\\^_\s]/g, "").length;
function extrait(h, max = 125, large = 36) {
  h = h.replace(/^<p><span class="hp">hors programme<\/span>[\s\S]*?<\/p>/, ""); /* la mention est déjà dans le titre du chapitre */
  h = String(h || "").replace(/<(svg|figure|table|style|h\d)\b[\s\S]*?<\/\1>/g, " ").replace(/<span class="hp">[\s\S]*?<\/span>/g, "").replace(/<p class="pl-part">[\s\S]*?<\/p>/g, " ")
    .replace(/<(p|div|span|i|em|br)\b[^>]*>\s*(?:<(?:b|i|em)>)?\s*Indications?\b[\s\S]*?(?:<\/(?:p|div|span)>|$)/g, " ").replace(/<b>\s*(?:Q\s?)?(?:\d+|[a-z]|[IVX]+)(?:[.)]\s*[a-z]?)*[.)]?\s*<\/b>\s*[.)]?/g, " ").replace(/<\/(?:p|li|div)>|<br\s*\/?>/g, "¶");
  const T = h.split(/(\$\$[\s\S]*?\$\$|\$[^$]*\$)/); let out = "", n = 0, fin = false;
  for (const x of T) {
    if (fin) break;
    if (x[0] === "$") {
      const D = x.startsWith("$$"); let t = x.replace(/^\$+|\$+$/g, "").trim().replace(/\\displaystyle\s*/g, "").replace(/\\d(frac|binom)/g, "\\$1").replace(/\\quad|\\qquad/g, "\\ ").replace(/(?:\\[ ,;]?|\s)+$/, ""), q = "";
      if (D) t = t.replace(/\s*([.,;])\s*$/, (m, c) => { q = c; return ""; });
      const tab = /\\begin|\\\\|&/.test(t), w = tab ? Math.max(...t.replace(/\\(?:begin|end)\{\w+\}(?:\{[^}]*\})?/g, "").split("\\\\").map(vu)) + 4 : vu(t);
      if (w > large || n + w > max || (tab && (n > 60 || t.split("\\\\").length > 4))) { fin = true; break; }
      t = t.replace(/</g, "\\lt ").replace(/>/g, "\\gt "); out += (D ? " " : "") + "$" + t + "$" + q + (D ? " " : ""); n += w;
    } else {
      const s = x.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "), k = max - n;
      if (s.length > k) { out += s.slice(0, Math.max(0, k)).replace(/\S*$/, ""); fin = true; } else { out += s; n += s.length; }
    }
  }
  out = out.replace(/(?:\s*¶)+\s*/g, "¶").replace(/¶$/, "").replace(/([^.,:;?!¶])¶(?=\s*[\p{Lu}])/gu, "$1. ").replace(/¶/g, " ")
    .replace(/(^|[.?:] )(?:\d+|[a-h])[.)] ?(?=[\p{Lu}])/gu, "$1").replace(/^\s*(?:Cadre|Notations)(?: pour tout le sujet)?\s*\.\s+/, "").replace(/\s+/g, " ").replace(/\s+([.,)])/g, "$1").trim();
  if (!fin) return out;
  /* on s'arrête à une fin de phrase si le début est déjà assez long, sinon après un mot qui a du sens */
  const ph = [...out.replace(/\$[^$]*\$/g, m => "x".repeat(m.length)).matchAll(/[.?](?=\s|$)/g)].map(m => m.index + 1).pop();
  if (ph && vu(out.slice(0, ph)) >= 60) { const d = out.slice(0, ph), c = d.replace(/([.?]) Soi(?:t|ent) \$[^$]*\$\.$/, "$1"); return vu(c) >= 55 ? c : d; }
  for (let v = ""; v !== out;) { v = out; out = out.replace(/[\s,:;(.]+$/, "").replace(/(^|\s)([\p{L}']+)$/u, (m, a, w) => VIDE.has(w.toLowerCase()) || /'$/.test(w) ? a : m); }
  return out ? out + " …" : "";
}
const EXT = { "o-25-25": "Donner le rang d'une matrice $5\\times5$ presque sans calcul, puis son noyau et son image." }; /* énoncé qui commence par une trop grande matrice */ L.EXERCISES.forEach(e => { if (e.subj !== "annales") { let x = extrait(e.enonce); if (vu(x) < 30) x = extrait(e.enonce, 135, 60) || x; if (x) EXT[e.id] = x.replace(/\$[^$]*\$[.,;)?]+/g, m => `<span class="nw">${m}</span>`); } });
fs.writeFileSync(path.join(ROOT, "content/extraits.js"), `/* Généré par scripts/build-index.js. */\nLEMME.EXTRAITS = ${JSON.stringify(EXT)};\n`);
let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
html = html.replace(/(src|href)="((?:assets|content)\/[a-z0-9-]+\.(?:js|css))(?:\?v=[0-9a-f]+)?"/g, (m, a, f) => `${a}="${f}?v=${hash(path.join(ROOT, f))}"`);
html = html.replace(/data-search="[^"]*"/, `data-search="content/search.js?v=${hash(path.join(ROOT, "content/search.js"))}"`);
html = html.replace(/data-usages="[^"]*"/, `data-usages="content/usages.js?v=${hash(path.join(ROOT, "content/usages.js"))}"`);
for (const f of ["cartes", "qcm", "reflexes"]) html = html.replace(new RegExp(`data-${f}="[^"]*"`), `data-${f}="content/${f}.js?v=${hash(path.join(ROOT, `content/${f}.js`))}"`);
html = html.replace(/data-extraits="[^"]*"/, `data-extraits="content/extraits.js?v=${hash(path.join(ROOT, "content/extraits.js"))}"`);
fs.writeFileSync(path.join(ROOT, "index.html"), html);
const dup = [...raps].filter(([, s]) => s.size > 1).length;
console.log(`${Object.keys(L.NOTIONS).length} notions, ${Object.values(US).reduce((a, x) => a + x.length, 0)} utilisations ; ${stubs.length} exercices, index ${Math.round(out.length / 1024)} Ko, rappels définis deux fois : ${dup}`);
