/* Jeux de « Réflexe » tirés des exercices du site. À lancer après une modification des contenus, puis relancer build-index.js.
   Usage : node scripts/build-jeux.js DOSSIER_PLAYWRIGHT  (la découpe des énoncés par question utilise celle du site, dans un navigateur).
   Il écrit content/idees-{sup,spe,oraux,concours}.js : une vraie question, l'idée du corrigé, et celles des questions voisines du même exercice. */
const fs = require("fs"), path = require("path"), http = require("http"), vm = require("vm");
const ROOT = path.join(__dirname, ".."), { chromium } = require((process.argv[2] || "") + "playwright");
/* ---------- contenus ---------- */
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const lire = f => vm.runInContext(fs.readFileSync(path.join(ROOT, "content", f + ".js"), "utf8"), ctx);
fs.readFileSync(path.join(ROOT, "content/ORDRE.txt"), "utf8").split("\n").map(x => x.trim()).filter(x => x && x[0] !== "#").forEach(lire);
const L = ctx.LEMME, SUJ = L.SUBJECTS.find(s => s.id === "annales").years.mp, EX = L.EXERCISES.filter(e => (e.subj !== "annales" || /^(?:Math|Phys|Chim)/.test(SUJ[e.chap].epreuve || "")) && /^(maths|kholles|oraux|xens|annales)$/.test(e.subj) && e.steps && e.steps.length);
/* ---------- textes ---------- */
const net = s => String(s).replace(/<\/?span\b[^>]*>/g, "").replace(/ (?:data-[a-z]+|class|id|style|tabindex|role|title|value)="[^"]*"/g, "").replace(/<(\w+)\s+>/g, "<$1>").replace(/\s+/g, " ").trim();
const vis = s => s.replace(/<[^>]+>/g, " ").replace(/\$[^$]*\$/g, m => m.replace(/\\(?:displaystyle|mathbb|mathcal|mathrm|operatorname|left|right|big|Big|frac|dfrac|quad|qquad)\b/g, "").replace(/\\[a-zA-Z]+/g, "x").replace(/[{}^_\s$\\]/g, "")).replace(/\s+/g, " ").trim().length;
const pairs = s => (s.match(/\$/g) || []).length % 2 === 0;
const ecrit = (f, v) => fs.writeFileSync(path.join(ROOT, "content", f + ".js"), `/* Généré par scripts/build-jeux.js. */\n(LEMME.JEU = LEMME.JEU || {})["${f}"] = ${JSON.stringify(v)};\n`);

/* ---------- Quelle idée ? ---------- */
const MOTS = "récurrence,absurde,double inclusion,contrapos,cauchy-schwarz,parties,rolle,accroissements,triangulaire,disjonction,dériv,développe,dimension,noyau,somme géométrique,télescop,riemann,taylor,dominée,binôme,trace,déterminant,factorise,conjugu,extrais,contre-exemple,monoton,continu,majore,minore,encadre".split(",");
const cle = h => MOTS.filter(m => h.toLowerCase().includes(m));
const symb = t => { const S = new Set(); for (const m of t.replace(/<[^>]+>/g, " ").matchAll(/(?:[Oo]n (?:pose|note|définit|appelle|considère|désigne)|[Nn]otons|[Pp]osons|[Ss]oi(?:t|ent)|désigne|on note|et|,)\s+(?:alors |aussi |encore |ainsi |par |la suite |la fonction |l'ensemble |la matrice )?\$+([^$]+)\$/g)) { let s = m[1].replace(/\\displaystyle\s*/, "").split(/=|\\in\b|:|\\subset|\\mapsto|\\geq|\\gt|\\lt|\\leq|\\neq/)[0].trim(); s = s.replace(/\s+/g, "").replace(/\(\w+\)$/, ""); s.replace(/^\(|\)$/g, "").split(",").forEach(y => { y = y.trim(); if (y && y.length <= 24 && !/^[nkxtpmijyzqr]$/.test(y)) S.add(y); }); } return S; };
const serre = t => t.replace(/\\displaystyle\s*/g, "").replace(/\s+/g, ""), aSym = (T, s) => { let i = -1; while ((i = T.indexOf(s, i + 1)) >= 0) { const a = T[i - 1] || "", b = T[i + s.length] || ""; if (!/[a-zA-Z\\]/.test(a) || /^\\/.test(s) || /\\[a-zA-Z]+$/.test(T.slice(0, i))) if (!/[a-zA-Z]/.test(b) || /[})]$/.test(s)) return true; } return false; };
const enMath = t => [...t.matchAll(/\$+([^$]+)\$+/g)].map(m => serre(m[1])).join(" ; ");
/* lettres d'un texte (hors n, k, x…) : si l'une vient du début caché de l'énoncé, la question ne se comprend pas seule */
const RIEN = new Set("n k i j l x t y z s u v d e m N R Z Q C K P E V".split(" "));
const lettres = t => { const S = new Set(); for (const m of t.matchAll(/\$+([^$]+)\$+/g)) { let z = m[1].replace(/\\(?:mathbb|mathrm|operatorname|text|textrm|begin|end)\s*\*?\{[^}]*\}/g, " ").replace(/\\(?:mathcal|mathscr|mathfrak)\s*\{?(\w)\}?/g, (a, b) => { S.add("cal" + b); return " "; }); for (const g of z.matchAll(/\\(alpha|beta|gamma|Gamma|delta|Delta|varepsilon|epsilon|theta|Theta|lambda|Lambda|mu|nu|xi|rho|sigma|Sigma|tau|phi|Phi|varphi|chi|psi|Psi|omega|Omega|ell|zeta|eta|nn)\b/g)) S.add(g[1]); z = z.replace(/\\[a-zA-Z]+/g, " "); for (const g of z.matchAll(/[a-zA-Z](?:_\{?(\w+))?/g)) { const l = g[0][0]; if (!RIEN.has(l)) S.add(l); else if (g[1] && /^[A-Zuvxyzsde]$/.test(l)) S.add(l + "_"); } } return S; };
/* lettres définies dans la question elle-même */
const poses = t => { const S = new Set(); for (const m of t.replace(/<[^>]+>/g, " ").matchAll(/(?:[Ss]oi(?:t|ent)|[Pp]our(?: tout| tous| toute| toutes)?|[Ss]i|pose|note|définit|existe(?: une?| des)?|tels? que|réels?|entiers?|complexes?|nombres?|fonctions?|suites?|matrices?|vecteurs?|variables?|polynômes?|ensembles?|constantes?)[^$.]{0,40}\$+([^$]+)\$/g)) lettres("$" + m[1].split(/=|\\leq|\\geq|\\sim/)[0] + "$").forEach(x => S.add(x)); for (const m of t.matchAll(/(?:\\forall|\\exists|\\mapsto|\\sum_\{?|\\int[^$]{0,60}?d)\s*\(?\\?([a-zA-Z]+)/g)) { S.add(m[1]); S.add(m[1][0]); } return S; };
const QUEST = /^(?:Alors|Donc|Ainsi|Elle|Il |Ils |Ce |Cela|C'est|De plus|Par suite|On a )|(?:^|[.,;] )(?:Montrer|Calculer|Déterminer|En déduire|Démontrer|Justifier|Donner|Vérifier|Prouver|Établir|Étudier|Trouver|Exprimer|Que |Quel|Écrire|Expliquer)|\b(?:montrer|déduire|justifier|vérifier|exprimer|calculer|trouver|déterminer)\b/;
const phrases = t => t.split(/<\/(?:p|li|div|h\d)>|<br>/).flatMap(b => { const M = []; const x = b.replace(/<[^>]+>/g, " ").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, m => { M.push(m); return "\u0001" + (M.length - 1) + "\u0002"; }).replace(/\s+/g, " ").trim(); return x.split(/(?<=[.])\s+(?=[\p{Lu}\u0001])/u).map(y => y.replace(/\u0001(\d+)\u0002/g, (m, k) => M[+k]).trim()).filter(Boolean); });
(async () => {
  const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); fs.readFile(f, (e, d) => { if (!e && f.endsWith("assets/app.js")) { const s = String(d), i = s.indexOf('window.addEventListener("hashchange", () => route());'); d = s.slice(0, i) + "window.__J=splitEnonce;\n" + s.slice(i); } r.writeHead(e ? 404 : 200, { "content-type": ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css" })[path.extname(f)] || "application/octet-stream" }); r.end(d || ""); }); }).listen(8231);
  const b = await chromium.launch(), p = await b.newPage(); await p.goto("http://localhost:8231/"); await p.waitForFunction(() => window.__J);
  const D = []; for (let i = 0; i < EX.length; i += 200) D.push(...await p.evaluate(l => l.map(e => {
    const root = document.createElement("div"); root.innerHTML = e.enonce; let M = null; try { M = __J(root, e); } catch (x) { return null; } if (!M) return null;
    /* sujets de concours et khôlles : le texte placé entre le titre de la partie et la question */
    const tagge = root.querySelector("[data-q]"), av = {};
    if (!tagge && !(e.subj === "maths" && !e.kind) && e.subj !== "oraux") { let c = []; const num = el => { const b = el.querySelector("b"), t = b && !el.textContent.trim().indexOf(b.textContent.trim()) ? b.textContent.trim() : "", m = t.match(/^(?:Q(?:uestion)?\s*)?(\d+(?:\.\d+)?)(?=$|[\s.)°:a-z▷])/i); return m ? m[1] : null; }; let q = 0, vu = false;
      for (const x of root.children) { if (/^H\d$/.test(x.tagName) || x.classList.contains("pl-part")) { c = []; vu = false; continue; } if (x.tagName === "OL" && !x.getAttribute("type")) { const s = +(x.getAttribute("start") || 1); [...x.children].forEach((li, k) => { av[s + k] = c.slice(); }); vu = true; continue; } const n = num(x); if (n) { av[n] = c.slice(); vu = true; continue; } if (vu) c = c.concat(x.outerHTML); else c.push(x.outerHTML); } }
    return { id: e.id, tag: !!tagge, M: [...M].map(([q, l]) => [q, l]), av };
  }), EX.slice(i, i + 200).map(e => ({ id: e.id, subj: e.subj, kind: e.kind, enonce: e.enonce, steps: e.steps.map(s => ({ q: s.q == null ? (String(s.t).match(/^Q\s*(\d+)/) || String(s.t).match(/^(\d+)\)/) || [])[1] ?? (/^\(([a-z])\)/.test(s.t) ? String(s.t.charCodeAt(1) - 96) : undefined) : s.q, ql: s.ql })) }))));
  await b.close(); srv.close();
  const out = { sup: [], spe: [], oraux: [], concours: [] }, id = new Map(D.filter(Boolean).map(x => [x.id, x])); let nq = 0;
  for (const e of EX) {
    const d = id.get(e.id); if (!d) continue; const Q = new Map(d.M), pre = new Map();
    for (const s of e.steps) { let q = s.q == null ? (String(s.t).match(/^Q\s*(\d+)/) || String(s.t).match(/^(\d+)\)/) || [])[1] || (/^\(([a-z])\)/.test(s.t) ? String(s.t.charCodeAt(1) - 96) : "") : String(s.q); if (s.ql && String(s.ql).includes("-")) continue; if (q && s.h && !pre.has(q)) pre.set(q, s); }
    const H = []; for (const [q, s] of pre) { let h = net(s.h); if ((h.match(/<p>/g) || []).length === 1) h = h.replace(/^<p>|<\/p>$/g, "").trim(); const v = vis(h); if (/<(?!\/?(?:b|i|code)\b)/.test(h) || !pairs(h) || v < 14 || v > 120 || /[Qq]uestions?\b|\bQ\s?\d|précédent|partie [A-Z]|\b\d+\.\d|\b(?:de|la|le|avec|Applique|Utilise|par) (?:la )?\d+(?![\d,]*\s*\$)|exercice|«|énoncé|ci-dessus|même (?:méthode|calcul|preuve|idée)|[Rr]eprends|[Rr]efais|\$\$|du cours\b/.test(h) || /\d/.test(h.replace(/\$[^$]*\$/g, ""))) continue; H.push([q, h.replace(/\$\s*\.$/, "$"), s]); }
    if (H.length < 4) continue;
    const blocs = [], T = [], ord = [...Q.keys()]; let cache = "";
    const plein = net(e.enonce);
    H.forEach(([q, h, s], i) => {
      const l = Q.get(q); let ix = null;
      if (l) {
        const tout = [...((d.av || {})[q] || []), ...l].map(x => net(x).replace(/^((?:<(?:div|p|li)>\s*)*)<b>\s*(?:Q(?:uestion)?\s*)?(?:E?\d+(?:\.\d+)*[a-z]?|[a-h])\s*[.)]?\s*<\/b>\s*[.)]?\s*/, "$1")); let B = tout; const max = e.subj === "annales" ? 760 : 620;
        /* sujets de concours : on garde le contexte le plus proche ; la suite vérifie que toutes les notations affichées y sont définies */
        if (e.subj === "annales") { B = [tout[tout.length - 1]]; for (let k = tout.length - 2; k >= 0 && vis([tout[k], ...B].join(" ")) <= max; k--) B = [tout[k], ...B]; }
        const texte = B.join(" "), qt = B[B.length - 1] || "", v = vis(texte);
        const nu = qt.replace(/<[^>]+>/g, " ").trim(), rang = plein.indexOf(nu.slice(0, 60)), avant = rang > 0 ? plein.slice(0, rang) : plein, montre = B.join(" ");
        let ok = v >= 25 && v <= max && pairs(texte) && !/<(?:img|figure|svg|table|pre|canvas|ol|ul)\b/.test(texte) && !/^(?:En déduire|Conclure|Que peut-on (?:en )?|Retrouver|Même question|En utilisant ce|a\))/.test(nu) && !/[Qq]uestions? \d|précédent|\bQ\s?\d/.test(texte) && nu.length > 20 && !/<br>\s*[a-z]\)/.test(texte) && !/[Ff]igure|graphique|schéma|ci-contre|[①-⑳]|ALI|[Dd]ocument|[Aa]nnexe|<code>[^<]{40}/.test(texte);
        /* une notation vient d'un passage non affiché : on ajoute la phrase qui la définit ; sinon la question n'est pas retenue */
        const ctxB = B.slice(0, -1).join(" "), P = phrases(d.tag ? tout.slice(0, tout.length - B.length).join("") : avant), brut = phrases(ctxB), ajout = [], fin = () => ajout.join(" ") + " " + ctxB;
        for (let tour = 0; ok; tour++) {
          const mont = fin(), cache = lettres(P.filter(x => !ajout.includes(x) && !brut.includes(x)).join(" ")), vues = lettres(mont), dit = poses(qt); let y, f;
          y = [...lettres(qt), ...lettres(h)].find(z => cache.has(z) && !vues.has(z) && !dit.has(z)) || ajout.flatMap(x => { const px = poses(x), reste = lettres([...ajout.filter(w => w !== x), ctxB].join(" ")); return [...lettres(x)].filter(z => cache.has(z) && !px.has(z) && !reste.has(z)); })[0];
          if (y) f = z => poses(z).has(y);
          else { const ds = symb(mont + " " + qt), mq = enMath(qt + " " + h), mm = enMath(mont); y = [...symb(d.tag ? P.join(" ") : avant)].find(z => !ds.has(z) && aSym(mq, z) && !aSym(mm, z)); if (y) f = z => symb(z).has(y); }
          if (!y) break;
          const def = P.filter(x => !ajout.includes(x) && f(x) && !QUEST.test(x)).pop(); if (!def || tour > 4) { ok = false; break; } ajout.push(def);
        }
        if (ok && ajout.length) { ajout.sort((a, z) => P.indexOf(a) - P.indexOf(z)); B = ["<p>" + ajout.join(" ") + "</p>", ...B]; if (vis(B.join(" ")) > max) ok = false; }
        if (ok && B.some(x => /(?:\bpar|:|\bpose|\bnote|\boù|\bque|\bet|\bdonc|,)\s*$/.test(x.replace(/<[^>]+>/g, " ")))) ok = false;
        if (ok) ix = B.map(x => { let j = blocs.indexOf(x); if (j < 0) j = blocs.push(x) - 1; return j; });
      }
      /* mauvaises réponses : les idées des questions les plus proches, si elles ne parlent pas de la même méthode */
      const c = cle(h), A = H.map((x, j) => [Math.abs(j - i), j]).filter(([, j]) => j !== i && /<code/.test(H[j][1]) === /<code/.test(h) && (!/^E?\d+\./.test(q) || q.split(".")[0] === H[j][0].split(".")[0] || !/^E/.test(q)) && H[j][1] !== h && !cle(H[j][1]).some(m => c.includes(m))).sort((a, z) => a[0] - z[0]).slice(0, 6).map(x => x[1]);
      if (ix && A.length >= 3) nq++; else ix = 0;
      T.push([q, ix, h, net(s.t).replace(/^(?:Q\s*\d+|\d+\)|\([a-z]\))\s*[·.:]?\s*/, ""), A]);
    });
    if (!T.some(x => x[1])) continue;
    const src = e.subj === "annales" ? "concours" : e.subj === "oraux" || e.subj === "xens" ? "oraux" : e.year === "mpsi" ? "sup" : "spe";
    out[src].push([e.id, blocs, T]);
  }
  for (const [k, v] of Object.entries(out)) ecrit("idees-" + k, v);
  const n = l => l.reduce((a, x) => a + x[2].filter(q => q[1]).length, 0);
  console.log("idées :", Object.entries(out).map(([k, v]) => `${k} ${n(v)}`).join(", "));
})();
