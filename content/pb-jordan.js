/* Problème de maths MPSI. Énoncé reformulé, corrigé rédigé pour Lemme. */
(() => {
const R = String.raw;
/* Énoncé : EN(introduction, [titre de partie, élément, …]…). Un élément est une question (texte) ou un contexte ({ c: texte }) pour les questions suivantes de la partie. Numérotation continue. */
const EN = (intro, ...parts) => { let n = 0; const all = [], out = [];
  parts.forEach(([t, ...el]) => { const nb = el.filter(x => typeof x === "string").length, nums = Array.from({ length: nb }, (_, i) => n + i + 1); all.push(...nums); let k = 0;
    if (t) out.push(`<p class="pl-part"><b>${t}</b></p>`);
    el.forEach(x => { if (typeof x === "string") { k++; out.push(`<div data-q="${n + k}"><p><b>${n + k}.</b> ${x}</p></div>`.replace(/<p>(?=\s*<\/p>)<\/p>/g, "")); } else out.push(`<div data-c="${nums.slice(k, x.n ? k + x.n : nb).join(" ")}">${x.c}</div>`); }); n += nb; });
  return `<div data-c="${all.join(" ")}">${intro}</div>` + out.join(""); };
const PB = (id, chap, level, time, title, enonce, donnees, but, steps, piege, methode) => LEMME.exercises([{ id: "pb-" + id, subj: "maths", year: "mpsi", chap, kind: "probleme", level, time, title, qnav: true, side: true, enonce, decode: { donnees, but, cles: {} }, steps: steps.map(([q, t, h, b, rappels]) => ({ q: String(q), t, h: `<p>${h}</p>`, b, rappels: rappels || [], ...(typeof M2 !== "undefined" && M2[t] ? { m2: M2[t] } : {}) })), piege, methode }]);
/* Deuxièmes méthodes : titre de l'étape → [idée, rédaction]. */
const M2 = {
"Rang de f³": ["trouver les deux rangs en même temps", R`<p>On pose $d_k = \operatorname{rg}(f^{k-1})-\operatorname{rg}(f^k)$. Le théorème du rang pour la restriction de $f$ à $\operatorname{Im}f^{k-1}$ donne $d_k = \dim(\operatorname{Ker}f\cap\operatorname{Im}f^{k-1})$. Les images sont emboîtées, donc $d_1\geqslant d_2\geqslant d_3\geqslant d_4$.</p><p>De plus, $d_1+d_2 = 4n-2n = 2n$ et $d_3+d_4 = 2n-0 = 2n$. Donc :</p>$$2n = d_1+d_2\geqslant2d_2\geqslant2d_3\geqslant d_3+d_4 = 2n.$$<p>Il y a égalité partout : les quatre nombres valent $n$. Donc $\operatorname{rg}f = 3n$ et $\operatorname{rg}(f^3) = n$.</p>`],
};
PB("jordan", 16, 3, "2 h", "Réduction d'un endomorphisme nilpotent : un cas particulier",
EN("",
["Partie I. Le cas général",
 { c: R`<p>Soit $n\in\mathbb N^*$ et $E$ un espace vectoriel de dimension $4n$. Soit $f\in\mathcal L(E)$ tel que $f^4 = 0$ et $\operatorname{rg}(f^2) = 2n$.</p>` },
 R`Montrer que $\operatorname{Ker}f\subset\operatorname{Ker}f^2\subset\operatorname{Ker}f^3$ et $\operatorname{Im}f^3\subset\operatorname{Im}f^2\subset\operatorname{Im}f$.`,
 R`Montrer que $\operatorname{Ker}f^2 = \operatorname{Im}f^2$.`,
 R`Soit $g$ la restriction de $f$ à $\operatorname{Im}f$. Montrer que $\operatorname{Ker}g = \operatorname{Ker}f$ et $\operatorname{Im}g = \operatorname{Im}f^2$. En déduire le rang de $f$.`,
 R`Avec la restriction $h$ de $f$ à $\operatorname{Im}f^2$, calculer de même le rang de $f^3$.`,
 R`On pose $J = \begin{pmatrix}0&1&0&0\\0&0&1&0\\0&0&0&1\\0&0&0&0\end{pmatrix}$. Montrer qu'il existe une base de $E$ dans laquelle la matrice de $f$ est diagonale par blocs, avec $n$ blocs égaux à $J$. <br><i>Indication : partir d'une base d'un supplémentaire de $\operatorname{Ker}f^3$.</i>`],
["Partie II. Un exemple avec n = 1",
 { c: R`<p>Soit $A = \begin{pmatrix}1&-1&2&-1\\2&-2&2&0\\0&0&0&2\\1&-1&0&1\end{pmatrix}$, et $f$ l'endomorphisme de $\mathbb R^4$ canoniquement associé à $A$.</p>` },
 R`Calculer $A^2$, $A^3$ et $A^k$ pour $k\geqslant4$, et donner leurs rangs.`,
 R`Donner une base de $\operatorname{Ker}f^3$ et la compléter en une base de $\mathbb R^4$.`,
 R`En déduire une base $(b_1,b_2,b_3,b_4)$ dans laquelle la matrice de $f$ est $J$.`,
 R`Soit $P$ la matrice dont les colonnes sont $b_1,b_2,b_3,b_4$. Justifier que $P$ est inversible et calculer $P^{-1}$. Que vaut $P^{-1}AP$ ?`,
 R`Calculer $(2I_4+J)^k$ pour $k\in\mathbb N$.`,
 R`En déduire une expression de $\begin{pmatrix}3&-1&2&-1\\2&0&2&0\\0&0&2&2\\1&-1&0&3\end{pmatrix}^k$ sous forme de deux produits de matrices (sans les effectuer).`]),
[R`$f^4 = 0$, $\operatorname{rg}(f^2) = 2n$ et $\dim E = 4n$.`], R`Trouver une base où $f$ a une matrice très simple.`,
[
[1, "Noyaux et images emboîtés", R`Si $f(x) = 0$, que vaut $f^2(x)$ ?`, R`<p>Si $f^k(x) = 0$, alors $f^{k+1}(x) = f(f^k(x)) = 0$ : $\operatorname{Ker}f^k\subset\operatorname{Ker}f^{k+1}$.</p><p>Si $y = f^{k+1}(x)$, alors $y = f^k(f(x))$ : $\operatorname{Im}f^{k+1}\subset\operatorname{Im}f^k$.</p>`],
[2, "Une égalité", R`Une inclusion, puis les dimensions.`, R`<p>Si $y = f^2(x)$, $f^2(y) = f^4(x) = 0$. Donc $\operatorname{Im}f^2\subset\operatorname{Ker}f^2$.</p><p>Le théorème du rang donne ⟦$\dim\operatorname{Ker}f^2 = 4n-2n = 2n = \operatorname{rg}(f^2)$¦¤rtg¤ $\dim E = 4n$ et $\operatorname{rg}(f^2) = 2n$.⟧. Les deux sous-espaces ont la même dimension : ils sont égaux.</p>`, ["theoreme-rang"]],
[3, "La restriction g", R`$\operatorname{Ker}g = \operatorname{Ker}f\cap\operatorname{Im}f$.`, R`<p>D'après les questions 1 et 2, $\operatorname{Ker}f\subset\operatorname{Ker}f^2 = \operatorname{Im}f^2\subset\operatorname{Im}f$. Donc $\operatorname{Ker}g = \operatorname{Ker}f\cap\operatorname{Im}f = \operatorname{Ker}f$.</p><p>Et $\operatorname{Im}g = f(\operatorname{Im}f) = \operatorname{Im}f^2$.</p>`],
[3, "Rang de f", R`Théorème du rang pour $g$, puis pour $f$.`, R`<p>On note $r = \operatorname{rg}f$. Pour $g : \operatorname{Im}f\to E$ : $r = \dim\operatorname{Ker}f+\operatorname{rg}(f^2) = (4n-r)+2n$. Donc $2r = 6n$ :</p><div class="sbox">$$\operatorname{rg}f = 3n,\qquad\dim\operatorname{Ker}f = n.$$</div>`, ["theoreme-rang"]],
[4, "Rang de f³", R`Même méthode sur $\operatorname{Im}f^2$.`, R`<p>$\operatorname{Ker}h = \operatorname{Ker}f\cap\operatorname{Im}f^2 = \operatorname{Ker}f$, de dimension $n$. $\operatorname{Im}h = \operatorname{Im}f^3$. Le théorème du rang donne $2n = n+\operatorname{rg}(f^3)$ :</p><div class="sbox">$$\operatorname{rg}(f^3) = n.$$</div>`, ["theoreme-rang"]],
[5, "Choisir les vecteurs", R`$\dim\operatorname{Ker}f^3 = 3n$ : un supplémentaire est de dimension $n$.`, R`<p>Soit $S$ un supplémentaire de $\operatorname{Ker}f^3$. $\dim S = 4n-3n = n$. Soit $(s_1,\dots,s_n)$ une base de $S$. Pour chaque $i$, on pose :</p>$$b_{4i} = s_i,\quad b_{4i-1} = f(s_i),\quad b_{4i-2} = f^2(s_i),\quad b_{4i-3} = f^3(s_i).$$<p>On a donc $4n$ vecteurs.</p>`],
[5, "Montrer que c'est une base", R`Applique $f^3$ à la relation, puis $f^2$, puis $f$.`, R`<p>On suppose $\displaystyle\sum_{i=1}^n\sum_{j=0}^3\lambda_{i,j}f^j(s_i) = 0$.</p><p>On applique $f^3$. Comme $f^4 = 0$, il reste $f^3\Big(\displaystyle\sum_i\lambda_{i,0}s_i\Big) = 0$. Ce vecteur $\sum_i\lambda_{i,0}s_i$ est dans $S\cap\operatorname{Ker}f^3 = \{0\}$. Donc tous les $\lambda_{i,0}$ sont nuls.</p><p>On applique ensuite $f^2$ : de même, tous les $\lambda_{i,1}$ sont nuls. Puis $f$ : les $\lambda_{i,2}$. Il reste $f^3\Big(\displaystyle\sum_i\lambda_{i,3}s_i\Big) = 0$, donc les $\lambda_{i,3}$ sont nuls.</p><p>La famille est libre et a $4n = \dim E$ vecteurs : c'est une base.</p>`],
[5, "La matrice", R`Calcule l'image de chaque $b_j$.`, R`$$f(b_{4i-3}) = f^4(s_i) = 0,\quad f(b_{4i-2}) = b_{4i-3},$$$$f(b_{4i-1}) = b_{4i-2},\quad f(b_{4i}) = b_{4i-1}.$$<p>Chaque groupe de quatre vecteurs donne un bloc $J$.</p><div class="sbox">Dans cette base, la matrice de $f$ est diagonale par blocs, avec $n$ blocs $J$.</div>`],
[6, "Puissances de A", R`Calcule $A^2$, puis $A^3 = A\cdot A^2$.`, R`⟦$$A^2 = \begin{pmatrix}-2&2&0&2\\-2&2&0&2\\2&-2&0&2\\0&0&0&0\end{pmatrix},\qquad A^3 = \begin{pmatrix}4&-4&0&4\\4&-4&0&4\\0&0&0&0\\0&0&0&0\end{pmatrix}.$$¦¤pmt¤ $A^2 = A\times A$, puis $A^3 = A^2\times A$.⟧<p>$A^4 = 0$, donc $A^k = 0$ pour $k\geqslant4$.</p><p>Les rangs de $A,A^2,A^3$ sont $3,2,1$. On est bien dans le cas de la partie I, avec $n = 1$.</p>`],
[7, "Noyau de f³", R`L'équation est $x_1-x_2+x_4 = 0$.`, R`<p>$A^3X = 0$ équivaut à $x_1-x_2+x_4 = 0$. Une base de $\operatorname{Ker}f^3$ est :</p>$$(1,1,0,0),\quad(0,0,1,0),\quad(-1,0,0,1).$$<p>$e_1 = (1,0,0,0)$ ne vérifie pas l'équation. Avec $e_1$, on obtient une base de $\mathbb R^4$.</p>`],
[8, "Une base adaptée", R`Pars de $b_4 = e_1$.`, R`$$b_4 = \begin{pmatrix}1\\0\\0\\0\end{pmatrix},\ b_3 = Ab_4 = \begin{pmatrix}1\\2\\0\\1\end{pmatrix},\ b_2 = Ab_3 = \begin{pmatrix}-2\\-2\\2\\0\end{pmatrix},\ b_1 = Ab_2 = \begin{pmatrix}4\\4\\0\\0\end{pmatrix}.$$<p>D'après la partie I, c'est une base, et la matrice de $f$ y est $J$.</p>`],
[9, "La matrice P et son inverse", R`Résous $PX = Y$.`, R`<p>Les colonnes de $P$ forment une base, donc $P$ est inversible. On trouve :</p>$$P = \begin{pmatrix}4&-2&1&1\\4&-2&2&0\\0&2&0&0\\0&0&1&0\end{pmatrix},\qquad P^{-1} = \begin{pmatrix}0&\frac14&\frac14&-\frac12\\0&0&\frac12&0\\0&0&0&1\\1&-1&0&1\end{pmatrix}.$$<p>La formule de changement de base donne $P^{-1}AP = J$.</p><p><b>Vérification.</b> On calcule $PP^{-1}$ : on trouve $I_4$.</p>`],
[10, "Puissances de 2I + J", R`$I_4$ et $J$ commutent : formule du binôme.`, R`<p>$2I_4$ et $J$ commutent, et $J^4 = 0$ :</p>$$(2I_4+J)^k = 2^kI_4+k2^{k-1}J+\binom k22^{k-2}J^2+\binom k32^{k-3}J^3.$$<p>On note $u = 2^k$, $v = k2^{k-1}$, $w = \binom k22^{k-2}$, $t = \binom k32^{k-3}$ (un terme est nul si son coefficient binomial est nul) :</p><div class="sbox">$$(2I_4+J)^k = \begin{pmatrix}u&v&w&t\\0&u&v&w\\0&0&u&v\\0&0&0&u\end{pmatrix}.$$</div>`],
[11, "Application", R`Compare cette matrice à $A$.`, R`<p>Cette matrice est $A+2I_4$. Or $A = PJP^{-1}$, donc $A+2I_4 = P(J+2I_4)P^{-1}$.</p><div class="sbox">$$(A+2I_4)^k = P\,(2I_4+J)^k\,P^{-1}.$$</div>`]
],
R`$f$ n'est pas inversible : on ne peut pas simplifier par $f$. Pour la liberté, on applique $f^3$, puis $f^2$, puis $f$, dans cet ordre.`, R`Endomorphisme nilpotent : on prend un vecteur hors de $\operatorname{Ker}f^{p-1}$ et ses images successives.`);
})();
