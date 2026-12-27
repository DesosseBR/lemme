/* Socle commun de Lemme. Chaque fichier de matière (maths.js, physique.js…) s'enregistre ici.
   Format complet d'un exercice : voir README.md. */
const R = String.raw;
const C = (t, n, r) => ({ t, n, r: r || "" });

const LEMME = window.LEMME = {
  SUBJECTS: [], EXERCISES: [], DM: [], KHOLLES: [], RAPPELS: {}, NOTIONS: {}, PDFS: [],
  BANKS: [
    { name: "X-ENS", desc: "Polytechnique et les ENS. Les sujets les plus longs et les plus ouverts." },
    { name: "Mines-Ponts", desc: "Mines Paris, Ponts, ISAE-Supaero, Télécom et d'autres écoles." },
    { name: "Centrale-Supélec", desc: "Écrits exigeants, oraux de maths dont une épreuve avec Python." },
    { name: "CCINP", desc: "Une banque officielle d'exercices d'oral est publiée chaque année." },
    { name: "e3a-Polytech", desc: "Réseau Polytech. Sujets proches du cours, où la rigueur paie." },
    { name: "CNC", desc: "Concours National Commun (Maroc) : l'écrit commun aux grandes écoles d'ingénieurs marocaines." },
    { name: "CNAEM", fil: "ect", desc: "Concours national des écoles de management (Maroc) : épreuve de mathématiques de la filière ECT." }
  ],
  subject(s) { if (!this.SUBJECTS.some(x => x.id === s.id)) this.SUBJECTS.push(s); },
  /* Site : content/index.js donne une fiche légère par exercice (lite: 1). Quand le fichier complet arrive, la fiche est complétée sur place. */
  put(e) {
    const o = this.lazy && this.EXERCISES.find(x => x.id === e.id);
    if (!o) { this.EXERCISES.push(e); return; }
    const keep = { title: o.title, tt: o.tt, time: o.time };
    Object.assign(o, e, keep); delete o.lite;
  },
  /* Explications au survol : « ⟦ce qu'on lit¦L'explication⟧ » dans un corrigé devient un passage souligné et sa bulle.
     « ⟪ » au début d'un corrigé : il est complet sans l'indice, qui va dans la marge. */
  /* Le compteur est commun à tout le site : les parties d'un même sujet sont réunies, leurs bulles ne doivent pas porter le même numéro. */
  nbulle: 0,
  details(e) {
    if (!e.steps) return;
    const f = s => typeof s === "string" && s.includes("⟦") ? s.replace(/⟦([^¦⟧]*)¦([^⟧]*)⟧/g, (m, a, x) => { const k = "dc" + ++this.nbulle; e.decode = e.decode || {}; (e.decode.cles = e.decode.cles || {})[k] = x; return `<span class="dc" data-k="${k}">${a}</span>`; }) : s;
    for (const st of e.steps) { if (st.b && st.b.includes("⟪")) { st.mg = 1; st.b = st.b.replace("⟪", ""); } if (st.h && st.h.includes("⟦")) { const colle = st.b && st.b.startsWith(st.h), r = colle ? st.b.slice(st.h.length) : st.b; st.h = f(st.h); st.b = colle ? st.h + f(r) : f(r); } else st.b = f(st.b); if (st.m2) st.m2 = st.m2.map(f); }
  },
  exercises(list) {
    list.forEach(e => this.details(e));
    const rest = [], touched = new Set();
    for (const e of list) { if (e.subj === "annales" && e.part && !e.plus) { const k = "ann-" + e.chap; (this.__ann[k] = this.__ann[k] || []).push(e); touched.add(k); } else rest.push(e); }
    this.mergeParts(rest).forEach(e => this.put(e));
    for (const k of touched) {
      const ps = this.__ann[k], m = ps.length > 1 ? this.mergeGroup(ps) : ps[0];
      m.__ann = k;
      const i = this.EXERCISES.findIndex(x => x.__ann === k);
      if (this.lazy) this.put(m); else if (i >= 0) this.EXERCISES[i] = m; else this.EXERCISES.push(m);
    }
  },
  __ann: {},
  /* Un sujet « Aller plus loin » découpé en parties devient un seul exercice : énoncé complet, questions numérotées, corrigé d'un seul tenant. */
  ALIAS: {},
  mergeParts(list) {
    const groups = new Map(), out = [];
    for (const e of list) {
      /* Les sujets de concours aussi : toutes les parties d'un sujet forment un seul sujet complet. */
      const key = e.plus || null;
      if (!key || !e.part) { out.push(e); continue; }
      if (!groups.has(key)) { groups.set(key, []); out.push({ __g: key }); }
      groups.get(key).push(e);
    }
    return out.map(x => { if (!x.__g) return x; const ps = groups.get(x.__g); return ps.length === 1 ? ps[0] : this.mergeGroup(ps); });
  },
  mergeGroup(ps) {
    {
      let f = ps[0];
      const ann = f.subj === "annales";
      if (ann) {
        /* numéros de questions qui repartent de 1 dans une partie : on les préfixe par le numéro de partie
           (num : true = les étapes portent déjà le numéro du sujet, « 2.3.1 ») */
        let restart = false;
        for (let i = 1; i < ps.length; i++) { const a = Math.max(...ps[i - 1].steps.map(s => parseFloat(s.q) || 0)), b = Math.min(...ps[i].steps.map(s => parseFloat(s.q) || 0)); if (b <= a) restart = true; }
        if (restart && !f.num) { ps = ps.map((e, k) => Object.assign({}, e, { steps: e.steps.map(s => s.q == null ? s : Object.assign({}, s, { q: `${k + 1}.${s.q}` })) })); f = ps[0]; }
      }
      /* Préambule : le premier bloc, puis les blocs identiques au début de toutes les parties. Il n'est écrit qu'une fois. */
      let pre = (f.enonce.match(/^\s*<p class="pl-pre">[\s\S]*?<\/p>/) || [""])[0];
      const reste = ps.map(e => e.enonce.replace(/^\s*<p class="pl-pre">[\s\S]*?<\/p>/, ""));
      if (pre) for (let m; (m = reste[0].match(/^\s*(?:<p class="pl-pre">[\s\S]*?<\/p>|<div class="pl-pre">[\s\S]*?<\/div>|<figure\b[\s\S]*?<\/figure>)/)) && reste.every(h => h.startsWith(m[0]));) { pre += m[0]; reste.forEach((h, i) => { reste[i] = h.slice(m[0].length); }); }
      const body = ps.map((e, i) => {
        let h = reste[i];
        const lab = String(e.part).replace(/\.$/, "");
        const head = `<p class="pl-part"><b>${lab}. ${String(e.title).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</b></p>`;
        if (h.includes(`<p><b>${lab}.</b></p>`)) h = h.replace(`<p><b>${lab}.</b></p>`, head);
        else if (h.includes(`<p><b>${lab}.</b>`)) h = h.replace(new RegExp(`<p><b>${lab}\\.</b>\\s*`), head + "<p>");
        else h = head + h;
        return h;
      }).join("");
      const mins = ps.reduce((a, e) => a + (parseInt(e.time) || 0), 0);
      const dd = ps.flatMap(e => (e.decode && e.decode.donnees) || []);
      const joinP = k => ps.filter(e => e[k]).map(e => ps.length > 1 ? `<p><b>${e.part}.</b> ${String(e[k]).replace(/^<p>/, "").replace(/<\/p>$/, "")}</p>` : e[k]).join("");
      for (const e of ps.slice(1)) this.ALIAS[e.id] = f.id;
      const sj = ann ? ((this.SUBJECTS.find(s => s.id === "annales") || { years: { mp: [] } }).years.mp[f.chap] || {}) : {};
      const m = Object.assign({}, f, {
        title: sj.titre || f.sujet || f.title, tt: undefined, part: undefined, time: mins >= 60 ? `${Math.floor(mins / 60)} h${mins % 60 ? " " + String(mins % 60).padStart(2, "0") : ""}` : `${mins} min`,
        enonce: pre + body, steps: ps.flatMap(e => e.steps || []),
        decode: { donnees: [...new Set(dd)], but: f.sujetDesc || (f.decode && f.decode.but) || "", cles: Object.assign({}, ...ps.map(e => (e.decode && e.decode.cles) || {})) },
        piege: joinP("piege"), methode: joinP("methode"), merged: ps.length
      });
      if (ann) { if (sj.duree) m.time = sj.duree; m.level = Math.round(ps.reduce((a, e) => a + (e.level || 3), 0) / ps.length); m.kind = "probleme"; m.qnav = true; m.side = ps.some(e => e.side) || undefined; }
      const viz = ps.flatMap(e => [].concat(e.viz || [])); if (viz.length) m.viz = viz;
      return m;
    }
  },
  dm(list) { if (!this.lazy) this.DM.push(...list); },
  kholles(list) { if (!this.lazy) this.KHOLLES.push(...list); },
  rappels(map) { Object.assign(this.RAPPELS, map); },
  /* Rapport du jury d'un sujet : { src, gen: [remarques générales], q: { "12": remarque ou [remarques] } }, id = identifiant du sujet (première partie). */
  JURY: {},
  jury(id, o) { this.JURY[id] = o; },
  notions(map) { Object.assign(this.NOTIONS, map); }
};

/* Rappels de cours partagés entre plusieurs matières */
LEMME.rappels({
  "recurrence": { t: "Raisonnement par récurrence", b: R`$$\left\{\begin{aligned}&P(n_0)\\&\forall n\geqslant n_0,\ P(n)\Rightarrow P(n+1)\end{aligned}\right.\quad\Longrightarrow\quad\forall n\geqslant n_0,\ P(n).$$` },
  "edo1": { t: "Équation différentielle linéaire d'ordre 1", b: R`$$y'+\frac y\tau = \frac A\tau\iff\exists\lambda\in\mathbb R,\ \forall t,\quad y(t) = A+\lambda\,e^{-t/\tau}.$$<p>$\lambda$ : fixé par la condition initiale.</p>` },
  "premier-ordre-reperes": { t: "Repères d'une réponse du premier ordre", b: R`Une réponse $A\big(1-e^{-t/\tau}\big)$ atteint $63\,\%$ de $A$ en $\tau$, $95\,\%$ en $3\tau$ et $99\,\%$ en $\tau\ln 100 \approx 4{,}6\,\tau$.` }
});
