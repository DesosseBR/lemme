/* Oraux 2024, Mines-Ponts, Centrale (Maths 1 et 2) et autres concours. Énoncés reformulés, corrigés rédigés pour Lemme. */
(() => {
const R = String.raw;
/* « Q2 a · Titre » : question 2, titre « a. Titre ». Sans liste de questions, on numérote les étapes. */
const ET = ([t, h, b, rappels]) => { const m = t.match(/^Q(\d+)((?: et Q\d+)*) ?([^·]*)· (.*)$/); return { ...(m ? { q: m[1] } : {}), ...(m && m[2] ? { ql: m[1] + m[2].replace(/ et Q/g, "-") } : {}), t: m ? (m[3].trim() ? m[3].trim().replace(/^([a-h]) (et|à) (?=[a-h]$)/, "$1) $2 ") + ") " : "") + m[4] : t, h: `<p>${h}</p>`, b: !/\?$/.test(h) && (/^(Soit|Pose|Fixe|Suppose|Supposons|Prends|Choisis|Note|On (pose|prend|note|suppose|fixe)) /.test(h) && !b.includes((h.match(/\$([^$]+)\$/) || [])[1]) || /^(<[^>]+>)*(Donc|Alors|Ainsi|Cette|Ce|Ces|Cela|Elles?|Ils?|C'est|D'où|On obtient) /.test(b)) ? `<p>${h}</p>${b}` : b, rappels: rappels || [] }; };
const X = (n, chap, CC, level, time, title, enonce, donnees, but, steps, piege, methode) => ({ id: "o-24-" + n, subj: "oraux", year: "mp", chap, concours: CC, annee: 2024, level, time, title, qnav: /<ol/.test(enonce), side: true, enonce, decode: { donnees, but, cles: {} }, steps: steps.map(ET), piege, methode });

LEMME.exercises([
X(47, 10, "mp", 3, "25 min", "Une série entière avec trois facteurs au dénominateur",
  R`<p>Donner le domaine de convergence et calculer la somme de la série entière réelle $\displaystyle\sum_{n\geqslant1}\frac{x^{2n+2}}{n(n+1)(2n+1)}$.</p>`,
  [R`Le terme général est de l'ordre de $\dfrac{x^{2n+2}}{2n^3}$.`], R`Éléments simples, puis logarithmes.`,
  [["Domaine", R`Compare à $\frac1{n^3}$ en $\pm1$.`, R`<p>Le rayon vaut $1$. En $x = \pm1$, le terme général est équivalent à $\dfrac1{2n^3}$ : la série converge.</p><div class="sbox">Domaine : $[-1,1]$. La convergence est normale, donc la somme $S$ est continue sur $[-1,1]$.</div>`, ["o-a-rayon-outils"]],
   ["Éléments simples", R`$\frac1{n(n+1)(2n+1)} = \frac1n+\frac1{n+1}-\frac4{2n+1}$.`, R`<p>Pour $0\lt|x|\lt1$, on calcule les trois sommes :</p>$$\sum_{n\geqslant1}\frac{x^{2n+2}}n = -x^2\ln(1-x^2)$$$$\sum_{n\geqslant1}\frac{x^{2n+2}}{n+1} = -\ln(1-x^2)-x^2$$$$\sum_{n\geqslant1}\frac{x^{2n+2}}{2n+1} = x\Big(\frac12\ln\frac{1+x}{1-x}-x\Big).$$`, ["o-a-elements-simples", "o-a-dse-usuels"]],
   ["Somme", R`Assemble. Puis utilise la continuité en $\pm1$.`, R`<div class="sbox">$$S(x) = 3x^2-(1+x^2)\ln(1-x^2)-2x\ln\frac{1+x}{1-x},\quad|x|\lt1.$$</div><p>En $1$, on regroupe les logarithmes :</p>$$S(x) = 3x^2-(1-x)^2\ln(1-x)-(1+x)^2\ln(1+x)\xrightarrow[x\to1]{}3-4\ln2.$$<p>$S$ est paire et continue :</p><div class="sbox">$$S(1) = S(-1) = 3-4\ln2.$$</div>`]],
  R`En $\pm1$, les trois séries séparées divergent. On passe par la continuité.`, R`Fraction en $n$ devant $x^n$ : éléments simples, puis séries du logarithme.`),

X(48, 1, "mp", 2, "15 min", "Le polynôme réciproque",
  R`<p>Sur $\mathbb R_n[X]$, on pose $\varphi(P) = X^nP\Big(\dfrac1X\Big)$.</p><ol><li>Justifier que $\varphi$ est un endomorphisme de $\mathbb R_n[X]$.</li><li>Donner deux preuves que $\varphi$ est diagonalisable.</li><li>Donner une base de vecteurs propres.</li></ol>`,
  [R`$\varphi(X^k) = X^{n-k}$.`], R`Reconnaître une symétrie.`,
  [["Q1 · Endomorphisme", R`Calcule $\varphi(X^k)$.`, R`<p>Si $P = \displaystyle\sum_{k=0}^na_kX^k$, alors $\varphi(P) = \displaystyle\sum_{k=0}^na_kX^{n-k}\in\mathbb R_n[X]$. La linéarité est claire.</p>`],
   ["Q2 · Deux preuves", R`Une avec un polynôme annulateur, une avec la matrice.`, R`<p><b>Preuve 1.</b> $\varphi^2(X^k) = X^k$, donc $\varphi^2 = \mathrm{Id}$. Le polynôme $(X-1)(X+1)$ est scindé à racines simples et annule $\varphi$.</p><p><b>Preuve 2.</b> Dans la base $(1,X,\dots,X^n)$, la matrice de $\varphi$ a des $1$ sur l'autre diagonale et des $0$ ailleurs. Elle est symétrique réelle, donc diagonalisable.</p>`, ["o-r-annul-diag", "spectral"]],
   ["Q3 · Base de vecteurs propres", R`Regroupe $X^k$ et $X^{n-k}$.`, R`<p>Pour $k\lt\dfrac n2$ : $X^k+X^{n-k}$ est propre pour $1$, et $X^k-X^{n-k}$ est propre pour $-1$. Si $n$ est pair, $X^{n/2}$ est propre pour $1$.</p><p>Ces polynômes engendrent tous les $X^k$, et il y en a $n+1$.</p><div class="sbox">Ils forment une base de vecteurs propres.</div>`]],
  R`Pour $n$ pair, il ne faut pas oublier $X^{n/2}$.`, R`$\varphi^2 = \mathrm{Id}$ : $P+\varphi(P)$ et $P-\varphi(P)$ sont propres (ou nuls).`),

X(49, 2, "mp", 2, "15 min", "Approcher t³ par un polynôme de degré 2",
  R`<p>Soit $n\geqslant3$, $E = \mathbb R_n[X]$ et $\varphi(P,Q) = \displaystyle\int_{-1}^1P(t)Q(t)\,\mathrm dt$.</p><ol><li>Montrer que $\varphi$ est un produit scalaire sur $E$.</li><li>Déterminer $\displaystyle\inf_{a,b,c\in\mathbb R}\int_{-1}^1(t^3-at^2-bt-c)^2\,\mathrm dt$.</li></ol>`,
  [R`$1$ et $X^2$ sont pairs, $X$ et $X^3$ sont impairs.`], R`Calculer une distance avec une projection orthogonale.`,
  [["Q1 · Produit scalaire", R`Le seul point délicat : $\varphi(P,P) = 0$.`, R`<p>$\varphi$ est bilinéaire, symétrique et positive. Si $\displaystyle\int_{-1}^1P^2 = 0$, comme $P^2$ est continue et positive, $P$ est nul sur $[-1,1]$. Il a une infinité de racines, donc $P = 0$.</p>`, ["o-b-ps", "o-a-int-nulle"]],
   ["Q2 · Projection", R`Projette $X^3$ sur $\mathbb R_2[X]$. Utilise la parité.`, R`<p>On cherche $d(X^3,\mathbb R_2[X])^2$. $X^3$ est orthogonal à $1$ et à $X^2$ (fonctions impaires). Le projeté est donc de la forme $bX$, avec :</p>$$b = \frac{\langle X^3,X\rangle}{\|X\|^2} = \frac{2/5}{2/3} = \frac35.$$<p>$X^3-\frac35X$ est bien orthogonal à $1$, $X$ et $X^2$. Donc :</p>$$d^2 = \|X^3\|^2-\Big\|\frac35X\Big\|^2 = \frac27-\frac9{25}\cdot\frac23.$$<div class="sbox">$$\inf = \frac27-\frac6{25} = \frac8{175}.$$</div><p>Il est atteint pour $a = c = 0$ et $b = \frac35$.</p>`, ["o-b-proj-orth"]]],
  R`$1$ et $X^2$ ne sont pas orthogonaux entre eux. Ici, cela ne gêne pas.`, R`Borne inférieure d'une intégrale de carré : distance à un sous-espace.`),

X(50, 10, "mp", 3, "30 min", "Série entière des intégrales de Wallis",
  R`<p>Pour $n\in\mathbb N$, soit $w_n = \displaystyle\int_0^{\pi/2}\cos^nt\,\mathrm dt$.</p><ol><li>Montrer que $n\,w_n = (n-1)\,w_{n-2}$ pour $n\geqslant2$.</li><li>Montrer que $\dfrac1{n+1}\leqslant w_n\leqslant\dfrac\pi2$.</li><li>Déterminer le rayon de convergence de $\sum w_nx^n$.</li><li>Calculer sa somme avec la relation de la question 1, puis $\displaystyle\int_0^{\pi/2}\frac{\mathrm dt}{1-x\cos t}$.</li></ol>`,
  [R`$w_0 = \dfrac\pi2$ et $w_1 = 1$.`], R`Transformer une récurrence en équation différentielle.`,
  [["Q1 · Relation", R`Intègre par parties $\cos t\cdot\cos^{n-1}t$.`, R`$$w_n = \big[\sin t\cos^{n-1}t\big]_0^{\pi/2}+(n-1)\int_0^{\pi/2}\sin^2t\cos^{n-2}t\,\mathrm dt = (n-1)(w_{n-2}-w_n).$$<div class="sbox">$$n\,w_n = (n-1)\,w_{n-2}.$$</div>`],
   ["Q2 et Q3 · Encadrement et rayon", R`$\cos$ est concave sur $[0,\frac\pi2]$ : $\cos t\geqslant1-\frac{2t}\pi$.`, R`<p>$0\leqslant\cos^nt\leqslant1$ donne $w_n\leqslant\dfrac\pi2$. Par concavité, $\cos t\geqslant1-\dfrac{2t}\pi\geqslant0$ :</p>$$w_n\geqslant\int_0^{\pi/2}\Big(1-\frac{2t}\pi\Big)^n\,\mathrm dt = \frac\pi{2(n+1)}\geqslant\frac1{n+1}.$$<p>Les séries $\sum\dfrac{x^n}{n+1}$ et $\sum\dfrac\pi2x^n$ ont pour rayon $1$ :</p><div class="sbox">$$R = 1.$$</div>`, ["o-a-rayon-outils"]],
   ["Q4 · Équation différentielle", R`Multiplie la relation par $x^{n-1}$ et somme.`, R`<p>Soit $S$ la somme. On multiplie par $x^{n-1}$ et on somme pour $n\geqslant2$ :</p>$$S'(x)-1 = \sum_{m=0}^{+\infty}(m+1)w_mx^{m+1} = x\big(xS(x)\big)' = x^2S'(x)+xS(x).$$<p>Donc $(1-x^2)S'-xS = 1$. On divise par $\sqrt{1-x^2}$ :</p>$$\Big(\sqrt{1-x^2}\,S(x)\Big)' = \frac1{\sqrt{1-x^2}}.$$<p>Avec $S(0) = \dfrac\pi2$ :</p><div class="sbox">$$S(x) = \frac{\frac\pi2+\operatorname{Arcsin}x}{\sqrt{1-x^2}},\quad|x|\lt1.$$</div>`, ["o-a-edl1", "o-a-se-derivation"]],
   ["Q4 · L'intégrale", R`Développe $\frac1{1-x\cos t}$ en série géométrique.`, R`<p>Pour $|x|\lt1$, $\dfrac1{1-x\cos t} = \displaystyle\sum_{n=0}^{+\infty}x^n\cos^nt$. La convergence est normale en $t$, car $|x\cos t|^n\leqslant|x|^n$. On intègre terme à terme :</p><div class="sbox">$$\int_0^{\pi/2}\frac{\mathrm dt}{1-x\cos t} = S(x).$$</div>`, ["o-a-cvu-int", "serie-geometrique"]]],
  R`La somme commence à $n = 2$ : il faut retirer $w_1 = 1$ de $S'$.`, R`Récurrence avec des facteurs $n$ : ils viennent d'une dérivation.`),

X(51, 8, "mp", 4, "20 min", "L'inégalité de Hardy",
  R`<p>Soit $f : \mathbb R_+\to\mathbb R$ continue telle que $\displaystyle\int_0^{+\infty}f^2$ converge, et $g(x) = \displaystyle\int_0^xf(t)\,\mathrm dt$. Étudier la convergence de $\displaystyle\int_0^{+\infty}\frac{g(x)^2}{x^2}\,\mathrm dx$.</p>`,
  [R`$g' = f$ et $g(0) = 0$.`], R`Intégrer par parties, puis Cauchy-Schwarz.`,
  [["En 0", R`Quelle est la limite de $\frac{g(x)}x$ ?`, R`<p>$\dfrac{g(x)}x\to g'(0) = f(0)$. L'intégrande se prolonge par continuité en $0$ : pas de problème en $0$. De plus, $\dfrac{g(x)^2}x = x\Big(\dfrac{g(x)}x\Big)^2\to0$.</p>`],
   ["Intégration par parties", R`Dérive $g^2$ et intègre $\frac1{x^2}$.`, R`<p>Pour $X\gt0$ :</p>$$\int_0^X\frac{g^2}{x^2}\,\mathrm dx = \Big[-\frac{g(x)^2}x\Big]_0^X+2\int_0^X\frac{g(x)}xf(x)\,\mathrm dx\leqslant2\int_0^X\frac{g(x)}xf(x)\,\mathrm dx.$$`],
   ["Cauchy-Schwarz", R`L'intégrale cherchée apparaît des deux côtés.`, R`<p>On note $A(X) = \displaystyle\int_0^X\frac{g^2}{x^2}$ et $B = \displaystyle\int_0^{+\infty}f^2$. Cauchy-Schwarz donne :</p>$$A(X)\leqslant2\sqrt{A(X)}\,\sqrt B,\quad\text{donc }A(X)\leqslant4B.$$<p>$A$ est croissante et majorée, donc elle a une limite finie.</p><div class="sbox">L'intégrale converge, et $\displaystyle\int_0^{+\infty}\frac{g(x)^2}{x^2}\,\mathrm dx\leqslant4\int_0^{+\infty}f(x)^2\,\mathrm dx$.</div>`, ["o-a-cs"]]],
  R`Une majoration directe $|g(x)|\leqslant\sqrt{x}\sqrt B$ donne $\frac{g^2}{x^2}\leqslant\frac Bx$ : cela ne suffit pas.`, R`Inégalité du type $A\leqslant2\sqrt{AB}$ : on simplifie par $\sqrt A$.`),

X(52, 1, "mp", 3, "15 min", "Diagonalisable grâce à trois relations",
  R`<p>Soit $E$ un $\mathbb K$-espace vectoriel de dimension finie, $f,u,v\in\mathcal L(E)$ et $\lambda,\mu\in\mathbb K$ tels que $f = \lambda u+\mu v$, $f^2 = \lambda^2u+\mu^2v$ et $f^3 = \lambda^3u+\mu^3v$. Montrer que $f$ est diagonalisable.</p>`,
  [R`$\lambda$ et $\mu$ sont racines de $X^2-(\lambda+\mu)X+\lambda\mu$.`], R`Trouver un polynôme annulateur, puis traiter les cas particuliers.`,
  [["Un polynôme annulateur", R`Calcule $f^3-(\lambda+\mu)f^2+\lambda\mu f$.`, R`<p>Le coefficient de $u$ est $\lambda^3-(\lambda+\mu)\lambda^2+\lambda\mu\lambda = 0$. Celui de $v$ est nul aussi. Donc :</p>$$f\circ(f-\lambda\,\mathrm{Id})\circ(f-\mu\,\mathrm{Id}) = 0.$$<p>Si $0,\lambda,\mu$ sont distincts, le polynôme $X(X-\lambda)(X-\mu)$ est scindé à racines simples : $f$ est diagonalisable.</p>`, ["o-r-annul-diag"]],
   ["Cas particuliers", R`$\lambda = \mu$, puis $\lambda = 0$ ou $\mu = 0$.`, R`<ul><li>$\lambda = \mu\neq0$ : $f = \lambda(u+v)$ et $f^2 = \lambda^2(u+v) = \lambda f$. $X(X-\lambda)$ annule $f$.</li><li>$\lambda = 0$, $\mu\neq0$ : $f = \mu v$ et $f^2 = \mu^2v = \mu f$. $X(X-\mu)$ annule $f$. De même si $\mu = 0$, $\lambda\neq0$.</li><li>$\lambda = \mu = 0$ : $f = 0$.</li></ul><p>À chaque fois, le polynôme est scindé à racines simples (ou $f = 0$).</p><div class="sbox">$f$ est diagonalisable dans tous les cas.</div>`]],
  R`Le cas général ne suffit pas : si deux des nombres $0,\lambda,\mu$ sont égaux, il y a une racine double.`, R`Relations sur les puissances : chercher un polynôme annulateur.`),

X(53, 7, "mp", 4, "25 min", "Approcher une fonction en contrôlant la dérivée n-ième",
  R`<p>Soit $S$ un segment non réduit à un point, $m\gt0$, $n\geqslant1$ et $f : S\to\mathbb R$ de classe $\mathcal C^n$ telle que $|f^{(n)}(t)|\lt m$ pour tout $t\in S$. Soit $\varepsilon\gt0$. Montrer qu'il existe un polynôme $P$ tel que, pour tout $t\in S$ : $|P^{(n)}(t)|\lt m$ et $|f(t)-P(t)|\lt\varepsilon$.</p>`,
  [R`$f^{(n)}$ est continue sur un segment.`], R`Approcher $f^{(n)}$ par un polynôme, puis intégrer $n$ fois.`,
  [["Un peu de marge", R`Le maximum de $|f^{(n)}|$ est atteint.`, R`<p>On note $S = [a,b]$. $|f^{(n)}|$ est continue sur un segment : elle atteint son maximum $m'$, et $m'\lt m$. On choisit $\eta\gt0$ tel que $\eta\lt m-m'$ et $\eta\,\dfrac{(b-a)^n}{n!}\lt\varepsilon$.</p>`, ["o-a-bornes"]],
   ["Théorème de Weierstrass", R`Applique-le à $f^{(n)}$, pas à $f$.`, R`<p>Il existe un polynôme $Q$ tel que $|f^{(n)}(t)-Q(t)|\leqslant\eta$ sur $S$. Donc $|Q(t)|\leqslant m'+\eta\lt m$.</p><p>Soit $P$ le polynôme tel que $P^{(n)} = Q$ et $P^{(k)}(a) = f^{(k)}(a)$ pour $0\leqslant k\leqslant n-1$ (on intègre $n$ fois).</p>`, ["o-a-weierstrass"]],
   ["Conclusion", R`Formule de Taylor avec reste intégral pour $f-P$.`, R`<p>$h = f-P$ a ses $n-1$ premières dérivées nulles en $a$, et $h(a) = 0$. La formule de Taylor avec reste intégral donne :</p>⟦$$|h(t)| = \Big|\int_a^t\frac{(t-s)^{n-1}}{(n-1)!}\,h^{(n)}(s)\,\mathrm ds\Big|\leqslant\eta\,\frac{(b-a)^n}{n!}\lt\varepsilon.$$¦¤tay¤ $h^{(k)}(a) = 0$ pour $k\leqslant n-1$ : il ne reste que l'intégrale. $|h^{(n)}|\leqslant\eta$ et $\int_a^t\frac{(t-s)^{n-1}}{(n-1)!}\,\mathrm ds = \frac{(t-a)^n}{n!}$.⟧<div class="sbox">$P$ convient : $|P^{(n)}|\lt m$ et $|f-P|\lt\varepsilon$ sur $S$.</div>`]],
  R`Approcher directement $f$ par un polynôme ne contrôle pas les dérivées.`, R`Approcher une fonction et sa dérivée : approcher la dérivée, puis intégrer.`),

X(54, 16, "mp", 3, "20 min", "Puissances de variables géométriques",
  R`<p>Soient $p,q\in\,]0,1[$ et $r\in\mathbb R$. Soient $X\sim\mathcal G(p)$ et $Y\sim\mathcal G(q)$ indépendantes. On pose $\widetilde X = r^X$ et $\widetilde Y = r^Y$.</p><ol><li>Donner une condition nécessaire et suffisante pour que $\widetilde X$ et $\widetilde Y$ aient une variance.</li><li>Calculer $\mathbb E(r^{X+Y})$ quand elle existe, et déterminer la loi de $X+Y$.</li></ol>`,
  [R`$\widetilde X$ a une variance si et seulement si $\mathbb E(r^{2X})$ est finie.`], R`Tout ramener à des séries géométriques.`,
  [["Q1 · Condition", R`Transfert : $\mathbb E(r^{2X}) = \sum r^{2k}p(1-p)^{k-1}$.`, R`<p>La série $\sum r^{2k}p(1-p)^{k-1}$ est géométrique, de raison $r^2(1-p)$. Elle converge si et seulement si $r^2(1-p)\lt1$. De même pour $Y$.</p><div class="sbox">$$r^2\lt\min\Big(\frac1{1-p},\frac1{1-q}\Big).$$</div>`, ["serie-geometrique"]],
   ["Q2 · Espérance", R`Indépendance : l'espérance du produit est le produit.`, R`<p>Si $|r|(1-p)\lt1$ et $|r|(1-q)\lt1$ :</p>$$\mathbb E(r^X) = \sum_{k=1}^{+\infty}p(1-p)^{k-1}r^k = \frac{pr}{1-(1-p)r}.$$<div class="sbox">$$\mathbb E(r^{X+Y}) = \frac{pr}{1-(1-p)r}\cdot\frac{qr}{1-(1-q)r}.$$</div>`],
   ["Q2 · Loi de X + Y", R`Somme sur la valeur de $X$. Sépare $p\neq q$ et $p = q$.`, R`<p>Pour $n\geqslant2$ :</p>$$\mathbb P(X+Y = n) = pq\sum_{k=1}^{n-1}(1-p)^{k-1}(1-q)^{n-1-k}.$$<div class="sbox">$$p\neq q :\quad\mathbb P(X+Y = n) = pq\,\frac{(1-p)^{n-1}-(1-q)^{n-1}}{q-p}$$$$p = q :\quad\mathbb P(X+Y = n) = (n-1)p^2(1-p)^{n-2}.$$</div>`]],
  R`$(1-p)-(1-q) = q-p$ : attention au signe.`, R`Loi d'une somme : $\sum_k\mathbb P(X = k)\mathbb P(Y = n-k)$.`),

X(55, 1, "c1", 3, "25 min", "Polynôme caractéristique d'une matrice de permutation",
  R`<p>Soit $n\in\mathbb N^*$. Pour $\sigma\in S_n$, on pose $P_\sigma = (\delta_{i,\sigma(j)})_{1\leqslant i,j\leqslant n}$.</p><ol><li>Montrer que toute permutation est un produit de transpositions.</li><li>On écrit $\sigma = c_1\cdots c_p$, où les $c_i$ sont des cycles à supports disjoints, de longueurs $\ell_i$ avec $\displaystyle\sum_{i=1}^p\ell_i = n$ (on accepte les cycles de longueur $1$). Calculer $\chi_{P_\sigma}$, puis $\det(I_n+P_\sigma)$.</li></ol>`,
  [R`$P_\sigma e_j = e_{\sigma(j)}$.`], R`Ranger la base canonique cycle par cycle.`,
  [["Q1 · Transpositions", R`Récurrence sur $n$ : ramène $\sigma(n)$ à $n$.`, R`<p>C'est vrai pour $n = 1$ (produit vide). Supposons-le vrai au rang $n-1$, et soit $\sigma\in S_n$.</p><p>Si $\sigma(n) = n$, $\sigma$ est une permutation de $\{1,\dots,n-1\}$ : on conclut. Sinon, soit $\tau = (n\ \sigma(n))$. Alors $\tau\sigma(n) = n$, donc $\tau\sigma$ est un produit de transpositions, et $\sigma = \tau(\tau\sigma)$ aussi.</p>`, ["recurrence"]],
   ["Q2 · Cas d'un cycle", R`Quel polynôme annule la matrice d'un cycle de longueur $\ell$ ?`, R`<p>Soit $C$ la matrice du cycle $(1\ 2\ \dots\ \ell)$, de taille $\ell$. $C^\ell = I_\ell$, donc $X^\ell-1$ annule $C$. Si $Q = \displaystyle\sum_{k=0}^{\ell-1}q_kX^k$ annule $C$, alors $Q(C)e_1 = \displaystyle\sum q_ke_{k+1} = 0$, donc $Q = 0$. Le polynôme minimal est $X^\ell-1$, de degré $\ell$ :</p><div class="sbox">$$\chi_C = X^\ell-1.$$</div>`, ["o-r-cayley"]],
   ["Q2 · Cas général", R`$P_\sigma$ est semblable à une matrice diagonale par blocs.`, R`<p>On range la base canonique en mettant ensemble les éléments d'un même cycle. $P_\sigma$ devient diagonale par blocs, un bloc par cycle :</p><div class="sbox">$$\chi_{P_\sigma} = \prod_{i=1}^p(X^{\ell_i}-1).$$</div><p>$\det(I_n+P_\sigma) = (-1)^n\det(-I_n-P_\sigma) = (-1)^n\chi_{P_\sigma}(-1)$. Comme $\sum\ell_i = n$ :</p>$$\det(I_n+P_\sigma) = \prod_{i=1}^p\big(1-(-1)^{\ell_i}\big).$$<div class="sbox">$\det(I_n+P_\sigma) = 2^p$ si tous les cycles sont de longueur impaire, et $0$ sinon.</div>`]],
  R`Il faut compter les points fixes comme des cycles de longueur $1$.`, R`Matrice d'une permutation : raisonner cycle par cycle.`),

X(56, 1, "c1", 5, "40 min", "Surjectivité de l'exponentielle de matrices",
  R`<ol><li><ol type="a"><li>Rappeler la définition de $\exp(A)$. Montrer que $\exp(Q^{-1}AQ) = Q^{-1}\exp(A)Q$.</li><li>Montrer que toute matrice diagonalisable inversible de $\mathcal M_n(\mathbb C)$ est l'exponentielle d'une matrice.</li><li>Soit $M$ une telle matrice. Montrer qu'il existe un polynôme $P$ tel que $M = \exp(P(M))$.</li></ol></li><li><ol type="a"><li>Même question que 1c pour $M = I_n+A$, avec $A$ nilpotente.</li><li>Même question pour $M = \lambda I_n+A$, avec $A$ nilpotente et $\lambda\in\mathbb C^*$.</li></ol></li><li>Montrer que $\exp : \mathcal M_n(\mathbb C)\to GL_n(\mathbb C)$ est surjective.</li></ol>`,
  [R`Tout nombre complexe non nul s'écrit $\mathrm e^\mu$.`], R`Construire un logarithme, bloc par bloc.`,
  [["Q1 · Cas diagonalisable", R`Logarithme de chaque valeur propre, puis Lagrange.`, R`<p><b>a.</b> $\exp(A) = \displaystyle\sum_{k=0}^{+\infty}\frac{A^k}{k!}$. $(Q^{-1}AQ)^k = Q^{-1}A^kQ$, et $B\mapsto Q^{-1}BQ$ est continue : on passe à la limite des sommes partielles.</p><p><b>b.</b> $M = QDQ^{-1}$ avec $D = \operatorname{diag}(\lambda_i)$, $\lambda_i\neq0$. On choisit $\mu_i$ tel que $\mathrm e^{\mu_i} = \lambda_i$, avec le même $\mu$ pour des $\lambda$ égaux. Alors $M = \exp\big(Q\operatorname{diag}(\mu_i)Q^{-1}\big)$.</p><p><b>c.</b> Le polynôme de Lagrange $P$ tel que $P(\lambda_i) = \mu_i$ donne $P(M) = Q\operatorname{diag}(\mu_i)Q^{-1}$.</p><div class="sbox">$$M = \exp(P(M)).$$</div>`, ["o-r-exp-diag", "o-r-lagrange"]],
   ["Q2 a · Cas I + A", R`Remplace $x$ par $A$ dans $\ln(1+x)$. Dérive par rapport à $t$ pour vérifier.`, R`<p>$A^n = 0$. Pour $t\in\mathbb R$, on pose $L(t) = \displaystyle\sum_{k=1}^{n-1}\frac{(-1)^{k-1}}kt^kA^k$. Alors :</p>$$L'(t) = \sum_{k=1}^{n-1}(-1)^{k-1}t^{k-1}A^k = A(I_n+tA)^{-1}.$$<p>Toutes ces matrices sont des polynômes en $A$ : elles commutent. Soit $\Psi(t) = (I_n+tA)^{-1}\exp(L(t))$ :</p>$$\Psi'(t) = \big(-A(I_n+tA)^{-1}+L'(t)\big)\Psi(t) = 0.$$<p>Donc $\Psi(1) = \Psi(0) = I_n$, soit $\exp(L(1)) = I_n+A$. $L(1)$ est un polynôme en $A = M-I_n$, donc en $M$.</p>`, ["o-r-nilp-dim"]],
   ["Q2 b · Cas λI + A", R`Factorise par $\lambda$.`, R`<p>$M = \lambda\Big(I_n+\dfrac1\lambda A\Big)$, et $\dfrac1\lambda A$ est nilpotente. Q2 a donne $B$, polynôme en $A$, tel que $\exp(B) = I_n+\dfrac1\lambda A$. Avec $\mathrm e^\mu = \lambda$, $\mu I_n$ et $B$ commutent :</p>$$\exp(\mu I_n+B) = \lambda\Big(I_n+\frac1\lambda A\Big) = M.$$<p>$\mu I_n+B$ est un polynôme en $M$.</p>`],
   ["Q3 · Cas général", R`Lemme des noyaux avec $\chi_M$.`, R`<p>L'exponentielle est toujours inversible, d'inverse $\exp(-A)$. Soit $M\in GL_n(\mathbb C)$, avec $\chi_M = \displaystyle\prod_i(X-\lambda_i)^{m_i}$ et $\lambda_i\neq0$. Le lemme des noyaux et Cayley-Hamilton donnent :</p>$$\mathbb C^n = \bigoplus_i\ker(M-\lambda_iI_n)^{m_i}.$$<p>Dans une base adaptée, $M$ est semblable à une matrice diagonale par blocs, avec des blocs $\lambda_iI+N_i$, $N_i$ nilpotente. Par Q2 b, chaque bloc est $\exp(B_i)$. La matrice diagonale par blocs $B$ formée des $B_i$ vérifie $\exp(B) = Q^{-1}MQ$, donc $M = \exp(QBQ^{-1})$.</p><div class="sbox">$$\exp : \mathcal M_n(\mathbb C)\to GL_n(\mathbb C)\text{ est surjective.}$$</div>`, ["o-r-noyaux", "o-r-cayley"]]],
  R`$\exp(A+B) = \exp(A)\exp(B)$ demande que $A$ et $B$ commutent.`, R`Construire une matrice : cas diagonalisable, cas « scalaire + nilpotente », puis blocs.`),

X(57, 2, "c1", 3, "25 min", "Décomposition OT et inégalité de Hadamard",
  R`<ol><li>Rappeler le procédé d'orthonormalisation de Gram-Schmidt.</li><li>Soit $M\in GL_n(\mathbb R)$, de colonnes $m_1,\dots,m_n$.<ol type="a"><li>Montrer qu'il existe $O$ orthogonale et $T$ triangulaire supérieure telles que $M = OT$.</li><li>Montrer que $|\det M|\leqslant\displaystyle\prod_{i=1}^n\|m_i\|$ (norme euclidienne).</li></ol></li><li>Caractériser le cas d'égalité.</li></ol>`,
  [R`Les colonnes de $M$ forment une base de $\mathbb R^n$.`], R`Lire Gram-Schmidt comme un produit de matrices.`,
  [["Q1 · Gram-Schmidt", R`On enlève la projection sur les vecteurs précédents, puis on norme.`, R`<p>Soit $(m_1,\dots,m_n)$ libre. On pose $e_1 = \dfrac{m_1}{\|m_1\|}$, puis pour $k\geqslant2$ :</p>$$v_k = m_k-\sum_{i=1}^{k-1}\langle m_k,e_i\rangle e_i,\qquad e_k = \frac{v_k}{\|v_k\|}.$$<p>$(e_1,\dots,e_n)$ est orthonormée et $\operatorname{Vect}(e_1,\dots,e_k) = \operatorname{Vect}(m_1,\dots,m_k)$ pour tout $k$.</p>`],
   ["Q2 a · Décomposition", R`Écris $m_k$ dans la base $(e_i)$.`, R`<p>$m_k\in\operatorname{Vect}(e_1,\dots,e_k)$, donc $m_k = \displaystyle\sum_{i=1}^kt_{i,k}e_i$. Soit $O$ la matrice de colonnes $e_i$ : elle est orthogonale. $T = (t_{i,k})$ est triangulaire supérieure.</p><div class="sbox">$$M = OT.$$</div>`],
   ["Q2 b · Inégalité", R`$|\det M| = |\det T|$.`, R`<p>$|\det O| = 1$, donc $|\det M| = \displaystyle\prod_{k=1}^n|t_{k,k}|$. Et $(e_i)$ est orthonormée :</p>$$\|m_k\|^2 = \sum_{i=1}^kt_{i,k}^2\geqslant t_{k,k}^2.$$<div class="sbox">$$|\det M|\leqslant\prod_{k=1}^n\|m_k\|.$$</div>`],
   ["Q3 · Égalité", R`Quand a-t-on $\|m_k\| = |t_{k,k}|$ pour tout $k$ ?`, R`<p>Aucun des facteurs n'est nul. Il y a égalité si et seulement si $t_{i,k} = 0$ pour tous $i\lt k$, c'est-à-dire si $T$ est diagonale. Alors $m_k = t_{k,k}e_k$.</p><div class="sbox">Il y a égalité si et seulement si les colonnes de $M$ sont deux à deux orthogonales.</div><p>En dimension $3$ : le volume d'un parallélépipède est au plus le produit des trois côtés.</p>`]],
  R`Si $M$ n'est pas inversible, l'inégalité est évidente, mais l'égalité a lieu aussi quand une colonne est nulle.`, R`Déterminant et normes : se ramener à une matrice triangulaire.`),

X(58, 3, "c1", 4, "30 min", "Adjoint et valeurs singulières d'une matrice rectangulaire",
  R`<p>Soient $E,F$ deux espaces euclidiens et $u\in\mathcal L(E,F)$.</p><ol><li>Montrer qu'il existe une unique application $u^* : F\to E$ telle que $\langle u(x)|y\rangle_F = \langle x|u^*(y)\rangle_E$ pour tous $x\in E$, $y\in F$. Montrer que $u^*\in\mathcal L(F,E)$ et que $(u^*)^* = u$.</li><li>Montrer que $u^*\circ u$ est autoadjoint positif.</li><li>Soit $M\in\mathcal M_{m,n}(\mathbb R)$ de rang $r$. Montrer qu'il existe $P\in O_m(\mathbb R)$, $Q\in O_n(\mathbb R)$ et $\sigma_1,\dots,\sigma_r\gt0$ tels que $M = PDQ$, où $D\in\mathcal M_{m,n}(\mathbb R)$ a pour seuls coefficients non nuls $d_{i,i} = \sigma_i$, $1\leqslant i\leqslant r$.</li></ol>`,
  [R`Théorème de représentation : toute forme linéaire sur $E$ s'écrit $x\mapsto\langle x|a\rangle$.`], R`Généraliser l'adjoint, puis diagonaliser $M^\top M$.`,
  [["Q1 · Adjoint", R`Fixe $y$ et représente la forme linéaire $x\mapsto\langle u(x)|y\rangle_F$.`, R`<p>Pour $y\in F$ fixé, $x\mapsto\langle u(x)|y\rangle_F$ est une forme linéaire sur $E$. Il existe un unique $a\in E$ tel qu'elle soit $x\mapsto\langle x|a\rangle_E$. On pose $u^*(y) = a$ : existence et unicité.</p><p><b>Linéarité.</b> $\langle x|u^*(\lambda y+z)\rangle = \langle u(x)|\lambda y+z\rangle = \langle x|\lambda u^*(y)+u^*(z)\rangle$ pour tout $x$, donc les deux vecteurs sont égaux.</p><p><b>Double adjoint.</b> $\langle u^*(y)|x\rangle_E = \langle y|u(x)\rangle_F$ : $u$ vérifie la définition de $(u^*)^*$.</p>`, ["o-b-adjoint"]],
   ["Q2 · Autoadjoint positif", R`Calcule $\langle u^*u(x)|x\rangle$.`, R`<p>$\langle u^*u(x)|y\rangle = \langle u(x)|u(y)\rangle = \langle x|u^*u(y)\rangle$ : autoadjoint. Et $\langle u^*u(x)|x\rangle = \|u(x)\|^2\geqslant0$.</p>`],
   ["Q3 · Deux bases orthonormées", R`Diagonalise $M^\top M$. Pose $f_i = \frac1{\sigma_i}Me_i$.`, R`<p>$M^\top M$ est symétrique positive. Soit $(e_1,\dots,e_n)$ une base orthonormée de vecteurs propres, de valeurs propres $\lambda_i\geqslant0$. $\ker M^\top M = \ker M$ (car $\|MX\|^2 = X^\top M^\top MX$), donc exactement $r$ valeurs propres sont non nulles. On les met en premier, et $\sigma_i = \sqrt{\lambda_i}$.</p><p>Pour $i\leqslant r$, $f_i = \dfrac1{\sigma_i}Me_i\in\mathbb R^m$. On a $\langle f_i|f_j\rangle = \dfrac{e_i^\top M^\top Me_j}{\sigma_i\sigma_j} = \delta_{i,j}$. On complète en une base orthonormée $(f_1,\dots,f_m)$ de $\mathbb R^m$.</p>`, ["spectral"]],
   ["Q3 · Conclusion", R`$Me_i = \sigma_if_i$ ou $0$.`, R`<p>Soient $P$ et $W$ les matrices orthogonales de colonnes $f_i$ et $e_i$. $Me_i = \sigma_if_i$ si $i\leqslant r$, et $0$ sinon : $MW = PD$. Avec $Q = W^\top$ :</p><div class="sbox">$$M = PDQ.$$</div>`]],
  R`$P$ et $Q$ n'ont pas la même taille : $m\times m$ et $n\times n$.`, R`Matrice rectangulaire : passer par $M^\top M$, qui est carrée et symétrique.`),

X(59, 9, "c1", 2, "15 min", "Les dérivées de sin(x)/x sont bornées",
  R`<p>Soit $f(x) = \dfrac{\sin x}x$ pour $x\neq0$.</p><ol><li><ol type="a"><li>Montrer que $f$ se prolonge par continuité en $0$.</li><li>Montrer que le prolongement est de classe $\mathcal C^\infty$ sur $\mathbb R$.</li></ol></li><li>Montrer que toutes les dérivées de $f$ sont bornées.</li></ol>`,
  [R`$\displaystyle\int_0^1\cos(xt)\,\mathrm dt = \frac{\sin x}x$.`], R`Écrire $f$ comme une intégrale.`,
  [["Q1 · Prolongement", R`Limite en $0$, puis série entière.`, R`<p>$\sin x\sim x$, donc $f(x)\to1$ en $0$. On pose $f(0) = 1$.</p><p>Pour tout $x\in\mathbb R$ : $f(x) = \displaystyle\sum_{n=0}^{+\infty}\frac{(-1)^nx^{2n}}{(2n+1)!}$. Le rayon est infini.</p><div class="sbox">$f$ est de classe $\mathcal C^\infty$ sur $\mathbb R$.</div>`, ["o-a-dse-usuels"]],
   ["Q2 · Dérivées bornées", R`Dérive sous l'intégrale.`, R`<p>Pour tout $x\in\mathbb R$ (même $x = 0$) : $f(x) = \displaystyle\int_0^1\cos(xt)\,\mathrm dt$. La dérivée $k$-ième de l'intégrande par rapport à $x$ est $t^k\cos\Big(xt+\dfrac{k\pi}2\Big)$, majorée par $1$ sur le segment $[0,1]$. Donc :</p>$$f^{(k)}(x) = \int_0^1t^k\cos\Big(xt+\frac{k\pi}2\Big)\,\mathrm dt.$$<div class="sbox">$$\forall x\in\mathbb R,\quad|f^{(k)}(x)|\leqslant\int_0^1t^k\,\mathrm dt = \frac1{k+1}.$$</div>`, ["o-a-param-der"]]],
  R`Avec la formule de Leibniz, on obtient des termes en $\frac1{x^j}$ : c'est difficile près de $0$.`, R`Quotient $\frac{g(x)}x$ avec $g(0) = 0$ : $\int_0^1g'(xt)\,\mathrm dt$.`),

X(60, 12, "c1", 4, "35 min", "Théorème de Rolle à l'infini et racines d'une suite de polynômes",
  R`<ol><li><ol type="a"><li>Énoncer le théorème de Rolle.</li><li>Soit $-\infty\leqslant a\lt b\leqslant+\infty$ et $f$ dérivable sur $]a,b[$, qui a la même limite finie en $a$ et en $b$. Montrer qu'il existe $c\in\,]a,b[$ tel que $f'(c) = 0$.</li></ol></li><li>Soit $f(x) = \exp\Big(\dfrac1{1-x^2}\Big)$. Montrer que, pour tout $n\in\mathbb N$, il existe $P_n\in\mathbb R[X]$ tel que $f^{(n)}(x) = \dfrac{P_n(x)}{(1-x^2)^{2n}}f(x)$ pour $x\neq\pm1$. Quel est le degré de $P_n$ ?</li><li>Montrer que, pour $n\geqslant1$, $P_n$ a au moins $2n-2$ racines distinctes si $n$ est pair, et au moins $2n-1$ si $n$ est impair.</li></ol>`,
  [R`$f$ est paire.`], R`Appliquer Rolle plusieurs fois sur $]1,+\infty[$.`,
  [["Q1 · Rolle généralisé", R`Si $f$ n'est pas constante, elle prend une valeur différente de la limite.`, R`<p><b>a.</b> Si $f$ est continue sur $[a,b]$, dérivable sur $]a,b[$ et $f(a) = f(b)$, il existe $c\in\,]a,b[$ tel que $f'(c) = 0$.</p><p><b>b.</b> Soit $\ell$ la limite commune. Si $f$ est constante, c'est clair. Sinon, il existe $x_0$ avec $f(x_0)\neq\ell$, par exemple $f(x_0)\gt\ell$. Soit $m$ entre $\ell$ et $f(x_0)$. Par le théorème des valeurs intermédiaires, $f$ prend la valeur $m$ en un point $\alpha\lt x_0$ et en un point $\beta\gt x_0$. On applique Rolle sur $[\alpha,\beta]$.</p>`, ["tvi"]],
   ["Q2 · Les polynômes Pₙ", R`Récurrence : dérive l'expression.`, R`<p>$P_0 = 1$. On dérive $\dfrac{P_n}{(1-x^2)^{2n}}f$, avec $f'(x) = \dfrac{2x}{(1-x^2)^2}f(x)$. On obtient la formule au rang $n+1$ avec :</p><div class="sbox">$$P_{n+1} = (1-X^2)^2P_n'+4nX(1-X^2)P_n+2XP_n.$$</div><p><b>Degré.</b> $P_1 = 2X$. Si $P_n$ est de degré $d$ et de coefficient dominant $c$, le terme de degré $d+3$ de $P_{n+1}$ est $(d-4n)c$. Si $d = 3n-2$, alors $d-4n = -n-2\neq0$. Donc, par récurrence, $\deg P_n = 3n-2$ pour $n\geqslant1$ (et $0$ pour $n = 0$).</p>`, ["recurrence"]],
   ["Q3 · Limites des dérivées", R`Étudie $f^{(n)}$ en $1^+$ et en $+\infty$.`, R`<p>Soit $n\geqslant1$. Quand $x\to1^+$, $\dfrac1{1-x^2}\to-\infty$ : l'exponentielle l'emporte et $f^{(n)}(x)\to0$.</p><p>Quand $x\to+\infty$ : $f(x)\to1$, et $\deg P_n = 3n-2\lt4n$, donc $f^{(n)}(x)\to0$.</p>`, ["croissances-comparees"]],
   ["Q3 · Nombre de racines", R`Si $f^{(n)}$ a $k$ racines sur $]1,+\infty[$, combien en a $f^{(n+1)}$ ?`, R`<p>On montre par récurrence que $f^{(n)}$ a au moins $n-1$ racines dans $]1,+\infty[$. C'est clair pour $n = 1$.</p><p>Si $f^{(n)}$ a $n-1$ racines dans $]1,+\infty[$, elles découpent cet intervalle en $n$ morceaux. $f^{(n)}$ a pour limite $0$ aux bornes de chaque morceau. Rolle (Q1 b) donne une racine de $f^{(n+1)}$ dans chacun, donc $n$ racines.</p><p>$f$ est paire : il y a aussi $n-1$ racines dans $]-\infty,-1[$. Cela fait $2n-2$. Si $n$ est impair, $f^{(n)}$ est impaire, donc $0$ est aussi une racine.</p><div class="sbox">Au moins $2n-2$ racines si $n$ est pair, et $2n-1$ si $n$ est impair.</div>`]],
  R`Il faut $n\geqslant1$ : $f$ elle-même tend vers $1$ en $+\infty$ et vers $0$ en $1^+$.`, R`Compter les racines d'une dérivée : Rolle entre deux racines, et aussi avec les limites aux bornes.`),

X(61, 4, "c1", 4, "35 min", "Racines de l'unité d'ordre une puissance de q",
  R`<ol><li>Soient $G_1,G_2$ deux groupes, $H_2$ un sous-groupe de $G_2$ et $\varphi : G_1\to G_2$ un morphisme. Montrer que $\varphi^{-1}(H_2)$ est un sous-groupe de $G_1$.</li></ol><p>Soit $q\geqslant2$ un entier et $H = \{x\in\mathbb C\mid\exists k\in\mathbb N,\ x^{q^k} = 1\}$.</p><ol start="2"><li>Montrer que $H$ est un sous-groupe de $\mathbb C^*$, dense dans le cercle unité $\mathbb U$.</li><li>Montrer que les sous-groupes stricts de $H$ sont tous finis si et seulement si $q$ est une puissance d'un nombre premier.</li></ol>`,
  [R`$H = \displaystyle\bigcup_{k}\mathbb U_{q^k}$, réunion croissante.`], R`Étudier les ordres des éléments de $H$.`,
  [["Q1 · Image réciproque", R`Vérifie les trois points.`, R`<p>$\varphi(e_1) = e_2\in H_2$, donc $e_1\in\varphi^{-1}(H_2)$. Si $x,y\in\varphi^{-1}(H_2)$, alors $\varphi(xy^{-1}) = \varphi(x)\varphi(y)^{-1}\in H_2$, donc $xy^{-1}\in\varphi^{-1}(H_2)$.</p>`],
   ["Q2 · Sous-groupe dense", R`Approche un angle par $\frac{2m\pi}{q^k}$.`, R`<p>$1\in H$. Si $x\in\mathbb U_{q^k}$ et $y\in\mathbb U_{q^l}$ avec $k\leqslant l$, alors $x,y\in\mathbb U_{q^l}$, donc $xy^{-1}\in\mathbb U_{q^l}\subset H$. C'est un sous-groupe de $\mathbb C^*$.</p><p>Soit $z = \mathrm e^{2i\pi\theta}$, $\theta\in[0,1[$. On pose $m_k = \lfloor q^k\theta\rfloor$. Alors $\dfrac{m_k}{q^k}\to\theta$, donc $\mathrm e^{2i\pi m_k/q^k}\to z$, et ces nombres sont dans $H$.</p><div class="sbox">$H$ est dense dans $\mathbb U$.</div>`],
   ["Q3 · Si q est une puissance de p premier", R`Un sous-groupe infini contient des éléments d'ordre $p^k$ aussi grand que l'on veut.`, R`<p>Si $q = p^a$, alors $H = \displaystyle\bigcup_k\mathbb U_{p^k}$, et tout élément de $H$ a pour ordre une puissance de $p$.</p><p>Soit $K$ un sous-groupe infini de $H$. Chaque $\mathbb U_{p^k}$ est fini, donc $K$ contient des éléments d'ordre $p^j$ avec $j$ aussi grand que l'on veut. Un élément d'ordre $p^j$ engendre $\mathbb U_{p^j}$. Donc $K$ contient $\mathbb U_{p^j}$ pour des $j$ aussi grands que l'on veut, donc tous les $\mathbb U_{p^k}$ : $K = H$.</p><p>Les sous-groupes stricts sont donc finis.</p>`],
   ["Q3 · Réciproque", R`Si $q$ a deux facteurs premiers, n'en garde qu'un.`, R`<p>Si $q$ n'est pas une puissance d'un nombre premier, il a au moins deux facteurs premiers $p$ et $p'$. Soit $K = \displaystyle\bigcup_k\mathbb U_{p^k}$. $p^k$ divise $q^k$, donc $K\subset H$. $K$ est un sous-groupe infini.</p><p>$\mathrm e^{2i\pi/p'}\in H$, car $p'$ divise $q$. Mais il n'est pas dans $K$, car son ordre $p'$ n'est pas une puissance de $p$. Donc $K$ est un sous-groupe strict et infini de $H$.</p><div class="sbox">Équivalence démontrée.</div>`]],
  R`Une réunion de sous-groupes n'est pas toujours un sous-groupe. Ici, la réunion est croissante.`, R`Sous-groupes de racines de l'unité : regarder l'ordre des éléments.`),

X(62, 14, "c1", 5, "40 min", "Les lois de groupe régulières sur ℝ",
  R`<ol><li><ol type="a"><li>Définir un groupe $(G,*)$.</li><li>Soit $f : \mathbb R^2\to\mathbb R$. Définir la différentiabilité de $f$ en un point $a$. Quel est le lien entre « $f$ est $\mathcal C^1$ » et les dérivées partielles ?</li></ol></li><li>Soit $(\mathbb R,*)$ un groupe de neutre $e$. On suppose que $f(x,y) = x*y$ est différentiable. On note $\partial_2f$ la dérivée partielle par rapport à la seconde variable.<ol type="a"><li>Montrer que $\partial_2f(x*y,e) = \partial_2f(x,y)\cdot\partial_2f(y,e)$.</li><li>Montrer que $\partial_2f(y,e)\gt0$.</li></ol></li><li>On suppose de plus que $f$ est de classe $\mathcal C^1$. Déterminer toutes ces lois de groupe.</li></ol>`,
  [R`$(x*y)*z = x*(y*z)$ et $f(e,z) = z$.`], R`Trouver une fonction $\varphi$ telle que $\varphi(x*y) = \varphi(x)+\varphi(y)$.`,
  [["Q1 · Définitions", R`Quatre axiomes pour un groupe.`, R`<p><b>a.</b> $*$ est une loi interne sur $G$, associative, avec un neutre, et tout élément a un symétrique.</p><p><b>b.</b> $f$ est différentiable en $a$ s'il existe une application linéaire $L$ telle que $f(a+h) = f(a)+L(h)+o(\|h\|)$. $f$ est $\mathcal C^1$ si et seulement si ses dérivées partielles existent et sont continues sur $\mathbb R^2$.</p>`, ["o-a-diff-def", "o-a-c1-2var"]],
   ["Q2 a · Relation", R`Dérive l'associativité par rapport à $z$, en $z = e$.`, R`<p>On fixe $x,y$. L'égalité $f(x*y,z) = f\big(x,f(y,z)\big)$ se dérive par rapport à $z$ :</p>$$\partial_2f(x*y,z) = \partial_2f\big(x,f(y,z)\big)\cdot\partial_2f(y,z).$$<p>On prend $z = e$, avec $f(y,e) = y$ : c'est la relation demandée.</p>`],
   ["Q2 b · Signe", R`Montre d'abord que ce nombre n'est pas nul. Puis étudie la translation $z\mapsto y*z$.`, R`<p>On note $g(y) = \partial_2f(y,e)$. $f(e,z) = z$, donc $g(e) = 1$.</p><p><b>Non nul.</b> Avec $x = y^{-1}$ dans a. : $1 = g(e) = \partial_2f(y^{-1},y)\,g(y)$. Donc $g(y)\neq0$.</p><p><b>Positif.</b> Soit $\tau_y(z) = y*z$. C'est une bijection continue de $\mathbb R$, donc elle est strictement monotone. Supposons qu'elle soit décroissante. Alors $\tau_y(z)-z$ est continue, strictement décroissante, de limites $\pm\infty$ : elle s'annule. Il existe $z$ avec $y*z = z$, donc $y = e$. Mais $\tau_e = \mathrm{Id}$ est croissante : contradiction.</p><p>$\tau_y$ est croissante, donc $g(y) = \tau_y'(e)\geqslant0$.</p><div class="sbox">$$\partial_2f(y,e)\gt0.$$</div>`, ["injective-monotone"]],
   ["Q3 · Un morphisme vers (ℝ, +)", R`Pose $\varphi(x) = \int_e^x\frac{\mathrm dt}{g(t)}$.`, R`<p>$f$ est $\mathcal C^1$, donc $g$ est continue et strictement positive. On pose $\varphi(x) = \displaystyle\int_e^x\frac{\mathrm dt}{g(t)}$. Pour $x$ fixé, on dérive par rapport à $y$, avec Q2 a :</p>⟦$$\frac{\mathrm d}{\mathrm dy}\varphi(x*y) = \frac{\partial_2f(x,y)}{g(x*y)} = \frac1{g(y)} = \varphi'(y).$$¦¤cmp¤ $\varphi' = \frac1g$. Question 2 a : $g(x*y) = \partial_2f(x,y)\,g(y)$.⟧<p>Donc $\varphi(x*y) = \varphi(y)+C$. Avec $y = e$ : $C = \varphi(x)$.</p>$$\varphi(x*y) = \varphi(x)+\varphi(y).$$`],
   ["Q3 · Conclusion", R`Quelle est l'image de $\varphi$ ?`, R`<p>$\varphi$ est $\mathcal C^1$, $\varphi'\gt0$ : elle est strictement croissante. Son image est un intervalle ouvert, et un sous-groupe de $(\mathbb R,+)$ non réduit à $\{0\}$. C'est donc $\mathbb R$.</p><div class="sbox">$$x*y = \varphi^{-1}\big(\varphi(x)+\varphi(y)\big),$$ avec $\varphi : \mathbb R\to\mathbb R$ bijective, $\mathcal C^1$ et $\varphi'\gt0$.</div><p>Réciproquement, toute fonction $\varphi$ de ce type donne une loi de groupe $\mathcal C^1$. Toutes ces lois sont commutatives, et isomorphes à l'addition.</p>`]],
  R`$\tau_y$ est une bijection parce que $y$ a un symétrique. Sans cela, elle pourrait être constante.`, R`Loi de groupe régulière : dériver l'associativité.`),

X(63, 13, "c2", 5, "50 min", "Comportement à l'infini d'une fonction de Bessel",
  R`<p>Soit $J(x) = \displaystyle\int_0^{2\pi}\cos(x\sin t)\,\mathrm dt$. On veut montrer que $J(x) = \dfrac\lambda{\sqrt x}\cos(x-\varphi)+O\big(x^{-3/2}\big)$ en $+\infty$.</p><ol><li>(Python)<ol type="a"><li>Calculer $J(x)$ et tracer sa courbe sur $[0,100]$.</li><li>Estimer $\lambda$ et $\varphi$.</li></ol></li><li>Montrer que $J$ est de classe $\mathcal C^\infty$ et solution de $(E)$ : $xy''+y'+xy = 0$.</li><li>Soit $y$ une solution de $(E)$ sur $]0,+\infty[$ et $z(x) = \sqrt x\,y(x)$.<ol type="a"><li>Montrer que $z''+\Big(1+\dfrac1{4x^2}\Big)z = 0$.</li><li>Montrer que $z$ est bornée sur $[1,+\infty[$. On pourra multiplier par $z'$.</li><li>Démontrer le résultat annoncé.</li></ol></li></ol>`,
  [R`À l'infini, l'équation en $z$ ressemble à $z''+z = 0$.`], R`Comparer $z$ à une solution de $z''+z = 0$.`,
  [["Q1 · Programme", R`Trace $\sqrt x\,J(x)$ : l'amplitude devient constante.`, `<pre><code>import numpy as np
import matplotlib.pyplot as plt
from scipy.integrate import quad

def J(x):
    return quad(lambda t: np.cos(x*np.sin(t)), 0, 2*np.pi, limit=500)[0]

x = np.linspace(0, 100, 1500)
y = np.array([J(u) for u in x])
plt.plot(x, y)
plt.show()

z = np.sqrt(x)*y
fin = x > 60
print(max(z[fin]))                      # lambda
print(x[fin][np.argmax(z[fin])] % (2*np.pi))   # phi</code></pre>` + R`<p>On lit $\lambda\approx5{,}01$ et $\varphi\approx0{,}8$. Les valeurs exactes sont $\lambda = 2\sqrt{2\pi}\approx5{,}013$ et $\varphi = \dfrac\pi4\approx0{,}785$.</p>`],
   ["Q2 · Équation différentielle", R`Calcule $x(J+J'')$ et intègre par parties.`, R`<p>Toutes les dérivées de $\cos(x\sin t)$ par rapport à $x$ sont bornées par $1$ sur le segment $[0,2\pi]$ : $J$ est $\mathcal C^\infty$. On a $J'(x) = -\displaystyle\int_0^{2\pi}\sin t\sin(x\sin t)\,\mathrm dt$ et $J''(x) = -\displaystyle\int_0^{2\pi}\sin^2t\cos(x\sin t)\,\mathrm dt$. Donc :</p>$$x(J+J'')(x) = \int_0^{2\pi}\cos t\cdot x\cos t\cos(x\sin t)\,\mathrm dt.$$<p>$x\cos t\cos(x\sin t)$ est la dérivée de $\sin(x\sin t)$. Par parties, le crochet est nul :</p>$$x(J+J'')(x) = \int_0^{2\pi}\sin t\sin(x\sin t)\,\mathrm dt = -J'(x).$$`, ["o-a-param-der"]],
   ["Q3 a · Équation en z", R`$y = x^{-1/2}z$.`, R`<p>$y = x^{-1/2}z$ donne :</p>$$y' = x^{-1/2}z'-\tfrac12x^{-3/2}z,\qquad y'' = x^{-1/2}z''-x^{-3/2}z'+\tfrac34x^{-5/2}z.$$<p>On remplace dans $(E)$ et on divise par $\sqrt x$ : $z''+z+\Big(\dfrac34-\dfrac12\Big)\dfrac z{x^2} = 0$.</p>`],
   ["Q3 b · z est bornée", R`Une « énergie » décroissante.`, R`<p>On pose $\mathcal E(x) = z'^2+\Big(1+\dfrac1{4x^2}\Big)z^2$. On dérive, avec l'équation :</p>$$\mathcal E'(x) = 2z'\Big(z''+z+\frac z{4x^2}\Big)-\frac{z^2}{2x^3} = -\frac{z^2}{2x^3}\leqslant0.$$<p>$\mathcal E$ est décroissante, donc $z(x)^2\leqslant\mathcal E(x)\leqslant\mathcal E(1)$ pour $x\geqslant1$.</p><div class="sbox">$z$ est bornée sur $[1,+\infty[$.</div>`],
   ["Q3 c · Conclusion", R`Écris $z''+z = h$ avec $h = -\frac z{4x^2}$, puis variation des constantes.`, R`<p>$z''+z = h$, avec $h(x) = -\dfrac{z(x)}{4x^2} = O\Big(\dfrac1{x^2}\Big)$, intégrable sur $[1,+\infty[$. La fonction</p>$$w(x) = -\int_x^{+\infty}\sin(x-s)h(s)\,\mathrm ds$$<p>est une solution particulière, et $|w(x)|\leqslant\displaystyle\int_x^{+\infty}|h| = O\Big(\frac1x\Big)$. Donc $z(x) = A\cos x+B\sin x+w(x) = \lambda\cos(x-\varphi)+O\Big(\dfrac1x\Big)$. On divise par $\sqrt x$ :</p><div class="sbox">$$J(x) = \frac\lambda{\sqrt x}\cos(x-\varphi)+O\big(x^{-3/2}\big).$$</div>`, ["o-a-var-const"]]],
  R`On ne peut pas dire « $\frac1{4x^2}\to0$, donc $z$ se comporte comme une solution de $z''+z = 0$ ». Il faut l'intégrabilité de $\frac1{x^2}$.`, R`Équation presque à coefficients constants : mettre la petite partie au second membre.`),

X(64, 1, "c2", 5, "50 min", "La somme des tr(Aᵏ)/k et le déterminant de I − A",
  R`<p>Soit $A\in\mathcal M_n(\mathbb C)$ et $S = \displaystyle\sum_{k=1}^{+\infty}\frac{\operatorname{tr}(A^k)}k$ si la série converge. On veut montrer que $\mathrm e^S = \dfrac1{\det(I_n-A)}$. On pose $P_A(u) = \det(I_n-uA)$ et $\rho(A) = \max\{|\lambda|,\ \lambda\in\operatorname{Sp}(A)\}$.</p><ol><li>(Python) Écrire <code>sommePartielle(A, m)</code>, qui renvoie $\displaystyle\sum_{k=1}^m\frac{\operatorname{tr}(A^k)}k$. Tester la formule sur une matrice de petit rayon spectral.</li><li>(Python) Tracer, pour $u\in[0{,}1\,;0{,}9]$, la fonction $u\mapsto\exp\Big(\displaystyle\sum_{k\geqslant1}\frac{\operatorname{tr}((uA)^k)}k\Big)\cdot P_A(u)$.</li><li>On suppose $A$ nilpotente. Démontrer la formule.</li><li>On suppose $\rho(A)\leqslant1$ et $1\notin\operatorname{Sp}(A)$. Montrer que la série converge et que $S = -\displaystyle\int_0^1\frac{P_A'(t)}{P_A(t)}\,\mathrm dt$.</li><li>On suppose que la série converge. Montrer que $\rho(A)\leqslant1$ et que $1\notin\operatorname{Sp}(A)$. En déduire la formule.</li></ol>`,
  [R`$P_A(u) = \displaystyle\prod_{i=1}^n(1-\lambda_iu)$.`], R`Travailler sur chaque valeur propre séparément.`,
  [["Q1 et Q2 · Programmes", R`Garde la puissance $A^k$ d'une étape à l'autre.`, `<pre><code>import numpy as np
import matplotlib.pyplot as plt

def sommePartielle(A, m):
    P, s = np.eye(len(A)), 0
    for k in range(1, m + 1):
        P = P @ A
        s += np.trace(P) / k
    return s

A = np.array([[0.2, 0.5j, 0.1], [0.3, -0.4, 0.2], [0.1j, 0.2, 0.3]])
I = np.eye(3)
print(np.exp(sommePartielle(A, 200)), 1 / np.linalg.det(I - A))

U = np.linspace(0.1, 0.9, 50)
V = np.array([np.exp(sommePartielle(u*A, 200)) * np.linalg.det(I - u*A) for u in U])
ax = plt.figure().add_subplot(projection='3d')
ax.plot(U, V.real, V.imag)
plt.show()</code></pre><p>Les deux nombres sont égaux. La courbe est un segment : la fonction est constante, égale à 1.</p>`],
   ["Q3 · Cas nilpotent", R`Que valent les traces ? Et le déterminant ?`, R`<p>Toutes les valeurs propres sont nulles. Donc $\operatorname{tr}(A^k) = 0$ pour $k\geqslant1$, et $S = 0$. Et $\det(I_n-A) = \displaystyle\prod(1-0) = 1$. La formule est vraie : $\mathrm e^0 = 1$.</p>`, ["o-r-trace-vp"]],
   ["Q4 · Convergence", R`Pour une valeur propre $\lambda$, écris $\frac{\lambda^k}k = \int_0^1\lambda^kt^{k-1}\,\mathrm dt$.`, R`<p>Soit $\lambda\in\operatorname{Sp}(A)$ : $|\lambda|\leqslant1$ et $\lambda\neq1$. Pour $t\in[0,1]$, $1-\lambda t\neq0$. Une somme géométrique donne :</p>$$\sum_{k=1}^N\frac{\lambda^k}k = \int_0^1\frac{\lambda\,(1-(\lambda t)^N)}{1-\lambda t}\,\mathrm dt.$$<p>$|1-\lambda t|$ est continue et ne s'annule pas sur $[0,1]$, donc elle est minorée par un $c\gt0$. Le terme en $(\lambda t)^N$ est majoré par $\dfrac1c\displaystyle\int_0^1t^N\,\mathrm dt\to0$. Donc :</p>$$\sum_{k=1}^{+\infty}\frac{\lambda^k}k = \int_0^1\frac\lambda{1-\lambda t}\,\mathrm dt.$$<p>On somme sur les valeurs propres. Or $\dfrac{P_A'(t)}{P_A(t)} = \displaystyle\sum_i\frac{-\lambda_i}{1-\lambda_it}$ :</p><div class="sbox">$$S = -\int_0^1\frac{P_A'(t)}{P_A(t)}\,\mathrm dt.$$</div><p><b>Remarque.</b> Le signe $-$ manque dans l'énoncé d'origine.</p>`],
   ["Q5 · Conditions nécessaires", R`Utilise la série entière $\sum\operatorname{tr}(A^k)x^k$. Puis le théorème d'Abel radial.`, R`<p><b>Rayon.</b> On suppose que la série converge. La série entière $\sum\dfrac{\operatorname{tr}(A^k)}kx^k$ converge en $1$, donc son rayon est $\geqslant1$. Celui de $\sum\operatorname{tr}(A^k)x^k$ aussi. Or ce rayon est $\dfrac1{\rho(A)}$, car la somme $\displaystyle\sum_i\frac1{1-\lambda_ix}$ n'est pas bornée près de $\dfrac1\lambda$, avec $|\lambda| = \rho(A)$. Donc $\rho(A)\leqslant1$.</p><p><b>1 n'est pas valeur propre.</b> Sinon, soit $m\geqslant1$ sa multiplicité. Pour $x\in[0,1[$, on prend le logarithme du module :</p>$$\begin{aligned}\operatorname{Re}\sum_{k=1}^{+\infty}\frac{\operatorname{tr}(A^k)}kx^k&= -m\ln(1-x)\\&\quad-\sum_{\lambda_i\neq1}\ln|1-\lambda_ix|.\end{aligned}$$<p>Quand $x\to1^-$, cela tend vers $+\infty$.</p><p>Mais le théorème d'Abel radial dit que cette somme tend vers $\operatorname{Re}S$ : contradiction.</p>`],
   ["Q5 · La formule", R`Dérive $(1-\lambda x)\exp\big(\int_0^x\frac\lambda{1-\lambda t}\,\mathrm dt\big)$.`, R`<p>Pour chaque $\lambda$, la fonction $h(x) = (1-\lambda x)\exp\Big(\displaystyle\int_0^x\frac\lambda{1-\lambda t}\,\mathrm dt\Big)$ a une dérivée nulle, donc $h(1) = h(0) = 1$. On fait le produit sur toutes les valeurs propres :</p><div class="sbox">$$\mathrm e^S = \prod_{i=1}^n\frac1{1-\lambda_i} = \frac1{\det(I_n-A)}.$$</div>`]],
  R`Il n'y a pas de logarithme simple dans $\mathbb C$. On passe par une dérivée nulle, ou par le module.`, R`Formule avec la trace et le déterminant : la vérifier valeur propre par valeur propre.`),

X(65, 10, "c2", 5, "60 min", "Points entiers dans un disque et intégrale de Gauss",
  R`<p>Soient $(a_n)$ une suite complexe et $(b_n)$ une suite de réels strictement positifs, avec $\dfrac{a_n}{b_n}\to\ell$. On note $R$ et $R'$ les rayons de $\sum a_nx^n$ et $\sum b_nx^n$, et $f$, $g$ leurs sommes. On munit $\mathbb R^2$ de la norme euclidienne et on pose $q(x) = \operatorname{Card}\{a\in\mathbb Z^2,\ \|a\|\leqslant x\}$ et $q_+(x) = \operatorname{Card}\{a\in\mathbb N^2,\ \|a\|\leqslant x\}$.</p><ol><li>(Python)<ol type="a"><li>Conjecturer la limite en $1^-$ de $(1-x)^{p+1}\displaystyle\sum_{n=0}^{+\infty}n^px^n$, pour $p\in\mathbb N$.</li><li>Programmer $q$ et $q_+$.</li><li>Tracer $x\mapsto\dfrac{q(x)}{x^2}$. Conjecturer un équivalent.</li></ol></li><li>Montrer que $R\geqslant R'$. Donner une condition suffisante pour avoir l'égalité.</li><li>On suppose $R' = 1$ et $\sum b_n$ divergente.<ol type="a"><li>Montrer que $g(x)\to+\infty$ en $1^-$.</li><li>Montrer que si $\ell\neq0$, alors $f(x)\sim\ell\,g(x)$ en $1^-$.</li></ol></li><li><ol type="a"><li>Démontrer l'équivalent conjecturé en 1c.</li><li>Soit $Q(x) = \displaystyle\sum_{n=0}^{+\infty}q_+(\sqrt n)\,x^n$. Donner son rayon et un équivalent en $1^-$.</li><li>Montrer que $Q(x) = \dfrac1{1-x}\Big(\displaystyle\sum_{n=0}^{+\infty}x^{n^2}\Big)^2$ pour $|x|\lt1$.</li><li>En déduire la valeur de $\displaystyle\int_0^{+\infty}\mathrm e^{-u^2/2}\,\mathrm du$.</li></ol></li></ol>`,
  [R`$q_+(\sqrt n)$ compte les couples $(i,j)\in\mathbb N^2$ avec $i^2+j^2\leqslant n$.`], R`Compter des points de deux façons pour calculer une intégrale.`,
  [["Q1 · Programmes", R`Pour $q_+$, compte les $j$ possibles pour chaque $i$.`, `<pre><code>import numpy as np
import matplotlib.pyplot as plt
from math import isqrt, factorial

def essai(p, x, N=200000):
    n = np.arange(N, dtype=float)
    return (1 - x)**(p + 1) * np.sum(n**p * x**n)

for p in range(5):
    print(p, essai(p, 0.9995), factorial(p))

def q_plus(x):
    r = int(x*x + 1e-9)          # i^2 + j^2 <= x^2
    return sum(isqrt(r - i*i) + 1 for i in range(isqrt(r) + 1))

def q(x):
    r = int(x*x + 1e-9)
    m = isqrt(r)
    return sum(2*isqrt(r - i*i) + 1 for i in range(-m, m + 1))

X = np.linspace(1, 100, 500)
plt.plot(X, [q(x)/x**2 for x in X])
plt.axhline(np.pi)
plt.show()</code></pre>` + R`<p>On conjecture que la limite de a. est $p!$, et que $q(x)\sim\pi x^2$.</p>`],
   ["Q2 et Q3 · Comparaison de séries entières", R`Pour 3b, sépare les premiers termes des autres.`, R`<p><b>Q2.</b> $a_n = O(b_n)$, donc $R\geqslant R'$. Si $\ell\neq0$, on a aussi $b_n = O(a_n)$, donc $R = R'$.</p><p><b>Q3 a.</b> $b_n\gt0$ : pour tout $N$, $g(x)\geqslant\displaystyle\sum_{n=0}^Nb_nx^n\to\sum_{n=0}^Nb_n$ en $1^-$. Cette somme est aussi grande que l'on veut. Donc $g(x)\to+\infty$.</p><p><b>Q3 b.</b> Soit $\varepsilon\gt0$. Il existe $N$ tel que $|a_n-\ell b_n|\leqslant\varepsilon b_n$ pour $n\geqslant N$. Pour $x\in[0,1[$ :</p>$$|f(x)-\ell g(x)|\leqslant\sum_{n\lt N}|a_n-\ell b_n|+\varepsilon g(x).$$<p>La première somme est fixe et $g(x)\to+\infty$ : elle est $\leqslant\varepsilon g(x)$ près de $1$. Donc $f-\ell g = o(g)$.</p><div class="sbox">$$f(x)\underset{1^-}\sim\ell\,g(x).$$</div>`, ["o-a-rayon-outils"]],
   ["Q4 a · Nombre de points", R`Pose un carré de côté $1$ sur chaque point.`, R`<p>On centre un carré de côté $1$ sur chaque point entier du disque de rayon $x$. Leur réunion a pour aire $q(x)$. Elle est contenue dans le disque de rayon $x+\frac1{\sqrt2}$ et contient le disque de rayon $x-\frac1{\sqrt2}$ :</p>$$\pi\Big(x-\frac1{\sqrt2}\Big)^2\leqslant q(x)\leqslant\pi\Big(x+\frac1{\sqrt2}\Big)^2.$$<div class="sbox">$$q(x)\sim\pi x^2.$$</div><p>Pour $q_+$, on prend les carrés $[i,i+1]\times[j,j+1]$ : $\dfrac{\pi x^2}4\leqslant q_+(x)\leqslant\dfrac{\pi(x+\sqrt2)^2}4$. Donc $q_+(x)\sim\dfrac{\pi x^2}4$.</p>`],
   ["Q4 b et c · La fonction Q", R`$q_+(\sqrt n)\sim\frac{\pi n}4$. Pour c, fais un produit de Cauchy avec $\frac1{1-x}$.`, R`<p><b>b.</b> $q_+(\sqrt n)\sim\dfrac\pi4n$ : le rayon est $1$. $\displaystyle\sum nx^n = \frac x{(1-x)^2}$ et $\sum n$ diverge. Q3 b donne :</p><div class="sbox">$$Q(x)\underset{1^-}\sim\frac\pi{4(1-x)^2}.$$</div><p><b>c.</b> Le carré de $\displaystyle\sum x^{i^2}$ est $\displaystyle\sum_nr(n)x^n$, où $r(n)$ est le nombre de couples $(i,j)\in\mathbb N^2$ avec $i^2+j^2 = n$. Multiplier par $\dfrac1{1-x}$ remplace les coefficients par leurs sommes partielles : $r(0)+\dots+r(n) = q_+(\sqrt n)$.</p>`, ["o-a-cauchy-se"]],
   ["Q4 d · L'intégrale de Gauss", R`Pose $x = \mathrm e^{-h^2/2}$ et compare la somme à une intégrale.`, R`<p>b. et c. donnent $\Big(\displaystyle\sum x^{n^2}\Big)^2\sim\dfrac\pi{4(1-x)}$, donc $\displaystyle\sum_{n=0}^{+\infty}x^{n^2}\sim\frac{\sqrt\pi}{2\sqrt{1-x}}$.</p><p>On pose $x = \mathrm e^{-h^2/2}$ avec $h\to0^+$. $1-x\sim\dfrac{h^2}2$, donc :</p>$$h\sum_{n=0}^{+\infty}\mathrm e^{-(nh)^2/2}\to\frac{\sqrt\pi}2\cdot\sqrt2 = \sqrt{\frac\pi2}.$$<p>$u\mapsto\mathrm e^{-u^2/2}$ est décroissante. Une comparaison série-intégrale montre que le membre de gauche est compris entre $\displaystyle\int_0^{+\infty}\mathrm e^{-u^2/2}\,\mathrm du$ et cette intégrale plus $h$.</p><div class="sbox">$$\int_0^{+\infty}\mathrm e^{-u^2/2}\,\mathrm du = \sqrt{\frac\pi2}.$$</div>`, ["o-a-serie-integrale", "o-a-gauss"]]],
  R`En Q3 b, un équivalent des coefficients ne suffit pas : il faut aussi que $\sum b_n$ diverge.`, R`Compter une même quantité de deux façons : aire et produit de Cauchy.`),

X(66, 13, "c2", 4, "40 min", "Un opérateur intégral et une équation différentielle",
  R`<p>Soit $I = \big[0,\frac\pi2\big]$ et $E = \mathcal C(I,\mathbb R)$. On pose $K(x,y) = \cos x\sin y$ si $x\leqslant y$, et $K(x,y) = \sin x\cos y$ sinon. Pour $f\in E$, soit $L(f)(x) = \displaystyle\int_0^{\pi/2}K(x,y)f(y)\,\mathrm dy$.</p><ol><li>Montrer que $L$ est un endomorphisme de $E$.</li><li>(Python) Écrire une fonction d'arguments $f$ et $x$ qui renvoie une valeur approchée de $L(f)(x)$ par la méthode des rectangles, avec $N = 100$.</li><li>Soit $f\in E$. Montrer que $L(f)$ est solution d'une équation différentielle linéaire.</li><li>$L$ est-il injectif ? surjectif ?</li></ol>`,
  [R`On coupe l'intégrale en $y = x$.`], R`Dériver deux fois $L(f)$.`,
  [["Q1 · Endomorphisme", R`Coupe l'intégrale et sors les fonctions de $x$.`, R`$$L(f)(x) = \sin x\int_0^x\cos y\,f(y)\,\mathrm dy+\cos x\int_x^{\pi/2}\sin y\,f(y)\,\mathrm dy.$$<p>Les deux intégrales sont des fonctions $\mathcal C^1$ de $x$. Donc $L(f)$ est $\mathcal C^1$, donc continue. La linéarité est claire.</p>`],
   ["Q2 · Programme", R`Pas $h = \frac\pi{2N}$.`, `<pre><code>from math import sin, cos, pi

def L(f, x, N=100):
    h, s = pi/(2*N), 0
    for k in range(N):
        y = (k + 0.5)*h
        K = cos(x)*sin(y) if x <= y else sin(x)*cos(y)
        s += K*f(y)
    return h*s

print(L(lambda y: 1, 0.7))</code></pre><p>Pour f constante égale à 1, on trouve 1 (environ).</p>`],
   ["Q3 · Équation différentielle", R`Les termes en $f(x)$ se simplifient dans la première dérivée.`, R`<p>On note $g = L(f)$. On dérive. Les termes $\sin x\cos x\,f(x)$ se simplifient :</p>$$g'(x) = \cos x\int_0^x\cos y\,f(y)\,\mathrm dy-\sin x\int_x^{\pi/2}\sin y\,f(y)\,\mathrm dy.$$<p>On dérive encore :</p>$$g''(x) = -g(x)+(\cos^2x+\sin^2x)f(x).$$<div class="sbox">$$g''+g = f,\qquad g'(0) = g'\Big(\frac\pi2\Big) = 0.$$</div>`],
   ["Q4 · Injectif, pas surjectif", R`Si $L(f) = 0$, que vaut $f$ ? Quelles conditions vérifie $L(f)$ ?`, R`<p><b>Injectif.</b> Si $g = L(f) = 0$, alors $f = g''+g = 0$.</p><p><b>Pas surjectif.</b> $L(f)$ est toujours $\mathcal C^2$ avec $g'(0) = 0$. Donc $x\mapsto x$ n'a pas d'antécédent.</p><p><b>Image exacte.</b> Soit $g\in\mathcal C^2(I)$ avec $g'(0) = g'(\frac\pi2) = 0$. On pose $f = g''+g$ et $h = L(f)-g$. Alors $h''+h = 0$ et $h'(0) = 0$, donc $h = a\cos$. Puis $h'(\frac\pi2) = -a = 0$, donc $h = 0$ et $g = L(f)$.</p><div class="sbox">$$\operatorname{Im}L = \Big\{g\in\mathcal C^2(I),\ g'(0) = g'\Big(\frac\pi2\Big) = 0\Big\}.$$</div>`, ["o-a-structure-edl"]]],
  R`En dimension infinie, injectif n'entraîne pas surjectif.`, R`Opérateur à noyau : couper l'intégrale et dériver jusqu'à retrouver $f$.`),

X(67, 1, "c2", 3, "35 min", "Matrices dont une puissance vaut l'identité",
  R`<p>Pour $n\in\mathbb N^*$, soit $\mathcal C_n = \{M\in\mathcal M_n(\mathbb C)\mid\exists p\in\mathbb N^*,\ M^p = I_n\}$. Pour $M\in\mathcal C_n$, $h(M)$ est le plus petit $p\in\mathbb N^*$ tel que $M^p = I_n$. Soit $A_1 = \begin{pmatrix}\mathrm e^{i\pi/3}&0&0\\\mathrm e^{i\pi/3}-i&i&0\\0&0&i\end{pmatrix}$. On note $\|A\| = \sqrt{\sum|a_{i,j}|^2}$.</p><ol><li>(Python)<ol type="a"><li>Écrire une fonction <code>norme(A)</code>.</li><li>Vérifier que $A_1\in\mathcal C_3$ et calculer $h(A_1)$.</li><li>Déterminer les valeurs propres de $A_1$. Pour chacune, donner le plus petit $q$ tel que $\lambda^q = 1$. Quel lien avec $h(A_1)$ ?</li></ol></li><li><ol type="a"><li>Soit $A\in\mathcal C_n$ et $p = h(A)$. Montrer que $A$ est diagonalisable et que $\operatorname{Sp}(A)\subset\mathbb U_p$.</li><li>Soit $M$ diagonalisable avec $\operatorname{Sp}(M)\subset\mathbb U_p$. Montrer que $M\in\mathcal C_n$.</li></ol></li><li>Soit $A\in\mathcal C_n$.<ol type="a"><li>Montrer que $|\det A| = 1$ et $|\operatorname{tr}A|\leqslant n$.</li><li>Que dire si $\operatorname{tr}A = n$ ? si $|\operatorname{tr}A| = n$ ?</li></ol></li></ol>`,
  [R`$X^p-1$ est scindé à racines simples dans $\mathbb C$.`], R`Tout lire sur les valeurs propres.`,
  [["Q1 · Programme", R`Les calculs sont approchés : teste $\|A^p-I\|\lt10^{-9}$.`, `<pre><code>import numpy as np

def norme(A):
    return np.sqrt(np.sum(abs(A)**2))

def h(A, pmax=1000):
    P = np.eye(len(A))
    for p in range(1, pmax + 1):
        P = P @ A
        if norme(P - np.eye(len(A))) < 1e-9:
            return p

a = np.exp(1j*np.pi/3)
A1 = np.array([[a, 0, 0], [a - 1j, 1j, 0], [0, 0, 1j]])
print(h(A1), np.linalg.eigvals(A1))</code></pre>` + R`<p>On trouve $h(A_1) = 12$. Les valeurs propres sont $\mathrm e^{i\pi/3}$ (avec $q = 6$) et $i$ (avec $q = 4$).</p><p><b>Conjecture.</b> $h(A)$ est le PPCM de ces entiers : ici, $6\vee4 = 12$.</p>`],
   ["Q2 · Caractérisation", R`Polynôme annulateur, puis diagonalisation.`, R`<p><b>a.</b> $X^p-1$ annule $A$, et il est scindé à racines simples : $A$ est diagonalisable. Toute valeur propre vérifie $\lambda^p = 1$.</p><p><b>b.</b> $M = PDP^{-1}$ avec $D^p = I_n$, car chaque $\lambda_i^p = 1$. Donc $M^p = I_n$ et $M\in\mathcal C_n$.</p><p><b>Preuve de la conjecture.</b> $A^m = I_n$ équivaut à $\lambda^m = 1$ pour toute valeur propre, donc à : l'ordre de chaque valeur propre divise $m$. Le plus petit $m$ est le PPCM des ordres.</p>`, ["o-r-annul-diag"]],
   ["Q3 a · Déterminant et trace", R`Toutes les valeurs propres sont de module $1$.`, R`<p>$|\det A| = \displaystyle\prod|\lambda_i| = 1$ et $|\operatorname{tr}A| = \Big|\displaystyle\sum\lambda_i\Big|\leqslant\sum|\lambda_i| = n$.</p>`, ["o-r-trace-vp"]],
   ["Q3 b · Cas d'égalité", R`Quand a-t-on égalité dans l'inégalité triangulaire ?`, R`<p>Si $|\operatorname{tr}A| = n$, il y a égalité dans l'inégalité triangulaire : tous les $\lambda_i$ ont le même argument. Ils sont de module $1$, donc ils sont tous égaux à un même $\lambda$. $A$ est diagonalisable :</p><div class="sbox">$$|\operatorname{tr}A| = n\iff A = \lambda I_n,\ \lambda\text{ racine de l'unité}$$$$\operatorname{tr}A = n\iff A = I_n.$$</div>`]],
  R`Sur ordinateur, on ne teste jamais une égalité exacte entre nombres à virgule.`, R`$M^p = I$ : diagonalisable, et valeurs propres racines de l'unité.`),

X(68, 11, "c2", 3, "35 min", "La méthode de Jacobi pour un système linéaire",
  R`<p>Soit $A\in\mathcal M_n(\mathbb C)$ et $b\in\mathcal M_{n,1}(\mathbb C)$. On écrit $A = D-E-F$, avec $D$ diagonale, $E$ strictement triangulaire inférieure et $F$ strictement triangulaire supérieure. Si $D$ est inversible, on définit $X^{(k+1)} = D^{-1}(E+F)X^{(k)}+D^{-1}b$.</p><ol><li>(Python)<ol type="a"><li>Écrire <code>decomp(A)</code>, qui renvoie $D^{-1},E,F$ sans utiliser de fonction d'inversion.</li><li>Écrire <code>jacobi(A, X0, b, N)</code>, qui renvoie $X^{(N)}$.</li></ol></li></ol><p>On suppose maintenant que $|a_{i,i}|\gt\displaystyle\sum_{j\neq i}|a_{i,j}|$ pour tout $i$.</p><ol start="2"><li><ol type="a"><li>Montrer que $D$ est inversible.</li><li>Montrer que $A$ est inversible. On note $Y$ la solution de $AX = b$.</li><li>Montrer que $X^{(k+1)}-Y = M(X^{(k)}-Y)$, avec $M$ à préciser.</li><li>Montrer qu'il existe $\rho\in\,]0,1[$ tel que $\|X^{(k+1)}-Y\|_\infty\leqslant\rho\,\|X^{(k)}-Y\|_\infty$. Conclure.</li></ol></li></ol>`,
  [R`$AX = b\iff DX = (E+F)X+b$.`], R`Montrer que l'erreur est multipliée par moins de $1$ à chaque étape.`,
  [["Q1 · Programme", R`L'inverse d'une matrice diagonale se calcule coefficient par coefficient.`, `<pre><code>import numpy as np

def decomp(A):
    d = np.diag(A)
    return np.diag(1/d), -np.tril(A, -1), -np.triu(A, 1)

def jacobi(A, X0, b, N):
    Di, E, F = decomp(A)
    X = X0
    for _ in range(N):
        X = Di @ ((E + F) @ X + b)
    return X

A = np.array([[4., 1, 1], [1, 5, -2], [0, 2, 6]])
b = np.array([[6.], [4], [8]])
print(jacobi(A, np.zeros((3, 1)), b, 50))
print(np.linalg.solve(A, b))</code></pre><p>Les deux résultats sont égaux.</p>`],
   ["Q2 a et b · D et A sont inversibles", R`Pour $A$ : un vecteur du noyau, et sa plus grande coordonnée.`, R`<p><b>a.</b> $|a_{i,i}|\gt0$ pour tout $i$, donc $D$ est inversible.</p><p><b>b.</b> Supposons $AX = 0$ avec $X\neq0$. Soit $i$ tel que $|x_i| = \|X\|_\infty\gt0$. La ligne $i$ donne :</p>$$|a_{i,i}|\,|x_i| = \Big|\sum_{j\neq i}a_{i,j}x_j\Big|\leqslant|x_i|\sum_{j\neq i}|a_{i,j}|.$$<p>On simplifie par $|x_i|$ : contradiction. Donc $\ker A = \{0\}$, et $A$ est inversible.</p>`],
   ["Q2 c · Relation sur l'erreur", R`$Y$ vérifie la même relation que la suite.`, R`<p>$AY = b$ donne $Y = D^{-1}(E+F)Y+D^{-1}b$. On soustrait :</p><div class="sbox">$$X^{(k+1)}-Y = M\,(X^{(k)}-Y),\quad M = D^{-1}(E+F).$$</div>`],
   ["Q2 d · Convergence", R`Majore chaque coordonnée de $MZ$.`, R`<p>Les coefficients de $M$ sont $0$ sur la diagonale et $-\dfrac{a_{i,j}}{a_{i,i}}$ ailleurs. Pour tout $Z$ :</p>$$|(MZ)_i|\leqslant\Big(\sum_{j\neq i}\frac{|a_{i,j}|}{|a_{i,i}|}\Big)\|Z\|_\infty.$$<p>Chacune de ces $n$ parenthèses est $\lt1$. Soit $\rho\in\,]0,1[$ plus grand que toutes. Alors $\|MZ\|_\infty\leqslant\rho\|Z\|_\infty$, et par récurrence :</p>$$\|X^{(k)}-Y\|_\infty\leqslant\rho^k\,\|X^{(0)}-Y\|_\infty\to0.$$<div class="sbox">$$X^{(k)}\to Y,\text{ la solution de }AX = b.$$</div>`]],
  R`Sans l'hypothèse sur la diagonale, la suite peut diverger.`, R`Suite $X^{(k+1)} = MX^{(k)}+c$ : soustraire le point fixe et chercher une norme où $M$ contracte.`),

X(69, 10, "c2", 4, "40 min", "La réciproque de x·exp(−x) et une série entière",
  R`<ol><li>Résoudre $y'+y = \mathrm e^{-x}$.</li><li>(Python) Tracer la courbe de $p : x\mapsto x\,\mathrm e^{-x}$.</li><li>Montrer que $p$ est une bijection de $]-\infty,1]$ sur un intervalle à préciser. On note $\varphi$ sa réciproque.</li><li>Soit $S(x) = \displaystyle\sum_{n=1}^{+\infty}n^{n-1}\frac{x^n}{n!}$ et $S_N$ sa somme partielle de rang $N$.<ol type="a"><li>Déterminer le rayon de convergence.</li><li>(Python) Programmer $S_N(x)$.</li><li>(Python) Tracer $x\mapsto S_N(p(x))$ sur $\big[0,\frac13\big]$. Quelle conjecture peut-on faire ?</li></ol></li><li><ol type="a"><li>Soit $\lambda\in\mathbb R$. Résoudre $\left\{\begin{aligned}x'&= \lambda x+y\\y'&= \lambda y\end{aligned}\right.$ avec $x(0) = x_0$ et $y(0) = y_0$.</li><li>On suppose $\lambda y_0\neq0$. Exprimer, avec $\varphi$, une fonction $f$ telle que $y(t) = f(x(t))$ pour $t$ dans un intervalle à préciser.</li></ol></li></ol>`,
  [R`$p'(x) = (1-x)\mathrm e^{-x}$.`], R`Voir que $S$ et $\varphi$ sont la même fonction, puis s'en servir.`,
  [["Q1 à Q3 · La fonction p", R`Équation d'ordre 1, puis tableau de variations.`, R`<p><b>Q1.</b> $(\mathrm e^xy)' = 1$, donc $y(x) = (x+C)\mathrm e^{-x}$.</p><p><b>Q3.</b> $p'(x) = (1-x)\mathrm e^{-x}\gt0$ sur $]-\infty,1[$. $p$ est continue, strictement croissante, de limite $-\infty$ en $-\infty$, et $p(1) = \dfrac1{\mathrm e}$.</p><div class="sbox">$$p : \,]-\infty,1]\to\,\Big]-\infty,\frac1{\mathrm e}\Big]\text{ est bijective.}$$</div>`, ["o-a-edl1", "bijection-continue"]],
   ["Q2 et Q4 · Série et programme", R`D'Alembert : $\big(\frac{n+1}n\big)^{n-1}\to\mathrm e$.`, R`<p><b>Rayon.</b> Le quotient de deux coefficients vaut $\dfrac{(n+1)^n}{(n+1)!}\cdot\dfrac{n!}{n^{n-1}} = \Big(1+\dfrac1n\Big)^{n-1}\to\mathrm e$.</p><div class="sbox">$$R = \frac1{\mathrm e}.$$</div>` + `<pre><code>import numpy as np
import matplotlib.pyplot as plt

def p(x):
    return x*np.exp(-x)

def S(x, N):
    s, c = 0, 1.0                # c = n^(n-1) / n!
    for n in range(1, N + 1):
        s = s + c*x**n
        c = c*(1 + 1/n)**(n - 1)
    return s

x = np.linspace(-1, 5, 300)
plt.plot(x, p(x))
plt.show()
x = np.linspace(0, 1/3, 100)
plt.plot(x, S(p(x), 60))
plt.plot(x, x, '--')
plt.show()</code></pre>` + R`<p>Les deux courbes se superposent. <b>Conjecture :</b> $S(p(x)) = x$, donc $S = \varphi$ près de $0$.</p>`, ["dalembert-se"]],
   ["Q5 a · Système", R`Résous d'abord en $y$.`, R`<p>$y(t) = y_0\mathrm e^{\lambda t}$. Puis $x'-\lambda x = y_0\mathrm e^{\lambda t}$, donc $(\mathrm e^{-\lambda t}x)' = y_0$ :</p><div class="sbox">$$x(t) = (x_0+y_0t)\,\mathrm e^{\lambda t},\qquad y(t) = y_0\,\mathrm e^{\lambda t}.$$</div>`],
   ["Q5 b · Éliminer t", R`Pose $w = -\lambda\frac{x(t)}{y(t)}$ et cherche une relation $w\,\mathrm e^{-w} = \dots$`, R`<p>On pose $w = -\lambda\dfrac{x(t)}{y(t)} = -\lambda\Big(\dfrac{x_0}{y_0}+t\Big)$. Alors $\mathrm e^{-w} = \mathrm e^{\lambda x_0/y_0}\,\mathrm e^{\lambda t}$, et :</p>$$\begin{aligned}p(w)&= w\,\mathrm e^{-w}\\&= -\frac{\lambda x(t)}{y_0\,\mathrm e^{\lambda t}}\,\mathrm e^{\lambda x_0/y_0}\,\mathrm e^{\lambda t}\\&= -\frac\lambda{y_0}\,\mathrm e^{\lambda x_0/y_0}\,x(t).\end{aligned}$$<p>Tant que $w\leqslant1$, c'est-à-dire $-\lambda\Big(\dfrac{x_0}{y_0}+t\Big)\leqslant1$, on peut écrire $w = \varphi(\dots)$. Et $y(t) = y_0\mathrm e^{\lambda t} = y_0\,\mathrm e^{-\lambda x_0/y_0}\,\mathrm e^{-w}$ :</p><div class="sbox">$$y(t) = f(x(t)),\quad f(x) = \frac{y_0}c\,\mathrm e^{-\varphi(-\lambda cx/y_0)}$$$$\text{avec }c = \mathrm e^{\lambda x_0/y_0}.$$</div>`]],
  R`$\varphi$ n'est la réciproque de $p$ que sur $]-\infty,1]$ : il faut vérifier que $w\leqslant1$.`, R`Équation du type $w\,\mathrm e^{-w} = c$ : introduire la réciproque de $p$.`),

X(70, 3, "c2", 3, "35 min", "La transformation de Cayley",
  R`<p>Soit $\mathcal E$ l'ensemble des matrices de $\mathcal M_n(\mathbb R)$ qui n'ont pas $-1$ pour valeur propre. Pour $M\in\mathcal E$, on pose $f(M) = (I-M)(I+M)^{-1}$, où $I$ est la matrice identité.</p><ol><li>(Python)<ol type="a"><li>Programmer $f$.</li><li>Soit $G = \begin{pmatrix}0&-1&1\\1&0&-1\\-1&1&0\end{pmatrix}$. Calculer $f(G)$. Montrer que c'est une matrice de rotation et donner son axe.</li><li>Écrire une fonction qui donne une matrice $M\in\mathcal M_3(\mathbb R)$ au hasard. Comparer $M$ et $f(f(M))$. Que conjecturer ?</li></ol></li><li><ol type="a"><li>Montrer que $f$ est une bijection de $\mathcal E$ dans $\mathcal E$.</li><li>Exprimer $f(M^\top)$, et $f(M^{-1})$ si $M$ est inversible, en fonction de $f(M)$.</li></ol></li></ol>`,
  [R`Toutes les matrices écrites avec $M$ et $I$ commutent.`], R`Montrer que $f\circ f = \mathrm{Id}$.`,
  [["Q1 · Programme", R`Une matrice prise au hasard est presque toujours dans $\mathcal E$.`, `<pre><code>import numpy as np

I = np.eye(3)
def f(M):
    return (I - M) @ np.linalg.inv(I + M)

G = np.array([[0, -1, 1], [1, 0, -1], [-1, 1, 0]])
print(f(G))

for _ in range(5):
    M = np.random.uniform(-3, 3, (3, 3))
    print(abs(f(f(M)) - M).max())</code></pre>` + R`<p>Le programme affiche des nombres très proches de $0$. <b>Conjecture :</b> $f(f(M)) = M$.</p>`],
   ["Q1 b · La rotation", R`$G$ est antisymétrique. Calcule $f(G)^\top f(G)$.`, R`<p>$G^\top = -G$. Une valeur propre réelle d'une matrice antisymétrique est nulle, donc $G\in\mathcal E$. Et :</p>$$f(G)^\top = (I-G)^{-1}(I+G),\quad f(G)^\top f(G) = (I-G)^{-1}(I+G)(I-G)(I+G)^{-1} = I.$$<p>De plus, $\det(I-G) = \det\big((I+G)^\top\big) = \det(I+G)$, donc $\det f(G) = 1$ : c'est une rotation.</p><p>$G(1,1,1)^\top = 0$, donc $f(G)$ fixe $(1,1,1)$. On calcule :</p><div class="sbox">$$f(G) = \begin{pmatrix}0&1&0\\0&0&1\\1&0&0\end{pmatrix}.$$</div><p>L'axe est dirigé par $(1,1,1)$. La trace vaut $0 = 1+2\cos\theta$ : l'angle est $\dfrac{2\pi}3$ (au signe près).</p>`, ["o-b-isometrie"]],
   ["Q2 a · Bijection", R`Calcule $I+f(M)$ et $I-f(M)$.`, R`$$I+f(M) = \big((I+M)+(I-M)\big)(I+M)^{-1} = 2(I+M)^{-1}.$$<p>Cette matrice est inversible, donc $-1$ n'est pas valeur propre de $f(M)$ : $f(M)\in\mathcal E$. De même $I-f(M) = 2M(I+M)^{-1}$. Donc :</p>$$f(f(M)) = 2M(I+M)^{-1}\cdot\frac12(I+M) = M.$$<div class="sbox">$f\circ f = \mathrm{Id}_{\mathcal E}$, donc $f$ est bijective et $f^{-1} = f$.</div>`],
   ["Q2 b · Transposée et inverse", R`Pour l'inverse, multiplie en haut et en bas par $M$.`, R`<p>$f(M)$ s'écrit dans les deux ordres, car les facteurs commutent :</p><div class="sbox">$$f(M^\top) = f(M)^\top.$$</div><p>Si $M$ est inversible, $-1$ n'est pas valeur propre de $M^{-1}$, et :</p>$$f(M^{-1}) = (I-M^{-1})(I+M^{-1})^{-1} = (M-I)(M+I)^{-1}.$$<div class="sbox">$$f(M^{-1}) = -f(M).$$</div>`]],
  R`On a le droit d'échanger $(I-M)$ et $(I+M)^{-1}$ parce que ce sont des polynômes en $M$ et leurs inverses.`, R`$f\circ f = \mathrm{Id}$ : c'est la façon la plus rapide de montrer qu'une application est bijective.`),

X(71, 6, "au", 3, "20 min", "La suite aₙ₊₁ = ln(1 + aₙ) (Saint-Cyr)",
  R`<p>Soit $a_0\gt0$ et $a_{n+1} = \ln(1+a_n)$.</p><ol><li>Quel est le rayon de convergence $R$ de $\sum a_nx^n$ ?</li><li>La série $\sum a_n(-R)^n$ converge-t-elle ?</li><li><ol type="a"><li>Trouver un équivalent de $u_n = \dfrac1{a_{n+1}}-\dfrac1{a_n}$. En déduire un équivalent de $a_n$.</li><li>Quelle est la nature de $\sum a_n$ ?</li></ol></li></ol>`,
  [R`$0\lt\ln(1+x)\lt x$ pour $x\gt0$.`], R`Passer à l'inverse pour utiliser Cesàro.`,
  [["Q1 et Q2 · Rayon", R`Montre que $a_n\to0$, puis calcule $\frac{a_{n+1}}{a_n}$.`, R`<p>Par récurrence, $a_n\gt0$, et $a_{n+1} = \ln(1+a_n)\lt a_n$. La suite est décroissante et positive : elle converge vers $\ell\geqslant0$ avec $\ell = \ln(1+\ell)$, donc $\ell = 0$.</p><p>$\dfrac{a_{n+1}}{a_n} = \dfrac{\ln(1+a_n)}{a_n}\to1$ :</p><div class="sbox">$$R = 1.$$</div><p>$(a_n)$ décroît vers $0$, donc $\sum(-1)^na_n$ converge (série alternée).</p>`, ["o-a-limite-pf", "dalembert-se", "o-a-alternee"]],
   ["Q3 a · Équivalent", R`Développe $\frac1{\ln(1+x)}-\frac1x$ en $0$.`, R`$$u_n = \frac{a_n-\ln(1+a_n)}{a_n\ln(1+a_n)}\sim\frac{a_n^2/2}{a_n^2} = \frac12.$$<p>D'après Cesàro, $\dfrac1n\Big(\dfrac1{a_n}-\dfrac1{a_0}\Big)\to\dfrac12$, donc $\dfrac1{a_n}\sim\dfrac n2$.</p><div class="sbox">$$a_n\sim\frac2n.$$</div>`, ["o-a-dl-usuels", "o25-cesaro"]],
   ["Q3 b · Nature", R`Compare à $\sum\frac1n$.`, R`<p>$a_n\sim\dfrac2n$ et $\sum\dfrac1n$ diverge.</p><div class="sbox">$\sum a_n$ diverge.</div>`, ["o-a-equiv-series"]]],
  R`En $-1$, la série converge, mais pas absolument.`, R`Suite récurrente qui tend vers $0$ lentement : étudier $\frac1{a_{n+1}}-\frac1{a_n}$.`),

X(72, 13, "au", 2, "20 min", "Un système différentiel triangulaire (Saint-Cyr)",
  R`<p>Résoudre $\left\{\begin{aligned}x'&= 2x+2t\\y'&= x+3y+3t+2\\z'&= 2x+8y+z\end{aligned}\right.$</p>`,
  [R`La première équation ne contient que $x$.`], R`Résoudre les équations l'une après l'autre.`,
  [["Équation en x", R`Solution particulière affine.`, R`<p>On cherche $x = at+b$ : $a = 2at+2b+2t$ donne $a = -1$ et $b = -\frac12$.</p><div class="sbox">$$x(t) = A\mathrm e^{2t}-t-\frac12.$$</div>`, ["edo1"]],
   ["Équation en y", R`Remplace $x$, puis cherche une solution particulière pour chaque morceau.`, R`<p>$y' = 3y+A\mathrm e^{2t}+2t+\dfrac32$. Pour $A\mathrm e^{2t}$ : $-A\mathrm e^{2t}$. Pour $2t+\dfrac32$ : $-\dfrac23t-\dfrac{13}{18}$.</p><div class="sbox">$$y(t) = B\mathrm e^{3t}-A\mathrm e^{2t}-\frac23t-\frac{13}{18}.$$</div>`],
   ["Équation en z", R`Même méthode.`, R`<p>$z' = z+8B\mathrm e^{3t}-6A\mathrm e^{2t}-\dfrac{22}3t-\dfrac{61}9$. Les solutions particulières sont $4B\mathrm e^{3t}$, $-6A\mathrm e^{2t}$ et $\dfrac{22}3t+\dfrac{127}9$.</p><div class="sbox">$$z(t) = C\mathrm e^t+4B\mathrm e^{3t}-6A\mathrm e^{2t}+\frac{22}3t+\frac{127}9.$$</div><p>$A,B,C$ sont des réels quelconques.</p>`]],
  R`Les constantes $A$ et $B$ des premières équations se retrouvent dans les suivantes.`, R`Système triangulaire : pas besoin de réduire la matrice.`),

X(73, 16, "au", 2, "20 min", "Une poignée de boules et une covariance (Saint-Cyr)",
  R`<p>Une urne contient $2n$ boules : $n$ boules portent le numéro $0$, les $n$ autres sont numérotées de $1$ à $n$. On tire une poignée de $n$ boules. Pour $i\in\{1,\dots,n\}$, $X_i$ vaut $1$ si la boule $i$ est dans la poignée, et $0$ sinon.</p><ol><li>(Python) Simuler les $X_i$.</li><li>Déterminer la loi de $X_i$.</li><li>Calculer la covariance de $X_i$ et $X_j$ pour $i\neq j$.</li><li>Soit $S$ la somme des numéros de la poignée. Exprimer $S$ avec les $X_i$ et calculer son espérance.</li><li>(Python) Faire $100$ simulations.</li></ol>`,
  [R`Il y a $\dbinom{2n}n$ poignées possibles, de même probabilité.`], R`Utiliser des variables de Bernoulli et la linéarité.`,
  [["Q1 et Q5 · Programme", R`<code>random.sample</code> tire sans remise.`, `<pre><code>from random import sample

def poignee(n):
    urne = [0]*n + list(range(1, n + 1))
    return sample(urne, n)

def X(i, P):
    return 1 if i in P else 0

n = 10
val = [sum(poignee(n)) for _ in range(100)]
print(sum(val)/100, n*(n + 1)/4)</code></pre><p>La moyenne est proche de l'espérance calculée à la question 4.</p>`],
   ["Q2 · Loi de Xᵢ", R`Compte les poignées qui contiennent la boule $i$.`, R`$$\mathbb P(X_i = 1) = \frac{\binom{2n-1}{n-1}}{\binom{2n}n} = \frac n{2n} = \frac12.$$<div class="sbox">$$X_i\sim\mathcal B\Big(\frac12\Big).$$</div>`],
   ["Q3 · Covariance", R`$X_iX_j$ est aussi une variable de Bernoulli.`, R`$$\mathbb E(X_iX_j) = \mathbb P(X_i = 1,X_j = 1) = \frac{\binom{2n-2}{n-2}}{\binom{2n}n} = \frac{n-1}{2(2n-1)}.$$<p>On retire $\mathbb E(X_i)\mathbb E(X_j) = \dfrac14$ :</p><div class="sbox">$$\operatorname{Cov}(X_i,X_j) = -\frac1{4(2n-1)}.$$</div><p>Elle est négative : si la boule $i$ est prise, il reste moins de place pour la boule $j$.</p>`],
   ["Q4 · Espérance de S", R`Linéarité.`, R`<p>$S = \displaystyle\sum_{i=1}^niX_i$, donc :</p><div class="sbox">$$\mathbb E(S) = \frac12\sum_{i=1}^ni = \frac{n(n+1)}4.$$</div>`]],
  R`Les $X_i$ ne sont pas indépendantes : le tirage est sans remise.`, R`Somme aléatoire : l'écrire avec des variables qui valent $0$ ou $1$.`),

X(74, 8, "au", 4, "30 min", "Deux familles de fonctions liées à ψ(0) (magistère de Rennes)",
  R`<ol><li><ol type="a"><li>Montrer qu'il existe une famille à un paramètre de fonctions $\varphi : \mathbb R^*\to\mathbb R$ continues et bornées telles que, pour toute $\psi : \mathbb R\to\mathbb R$ de classe $\mathcal C^1$ et nulle en dehors d'un segment : $-\displaystyle\int_{\mathbb R^*}\varphi(x)\psi'(x)\,\mathrm dx = \psi(0)$.</li><li>Vérifier qu'une seule est impaire.</li></ol></li><li><ol type="a"><li>Montrer qu'il existe une famille à deux paramètres de fonctions $\varphi : \mathbb R\to\mathbb R$ continues telles que, pour toute $\psi$ de classe $\mathcal C^2$ et nulle en dehors d'un segment : $\displaystyle\int_{\mathbb R}\varphi(x)\big(\psi(x)-\psi''(x)\big)\,\mathrm dx = \psi(0)$.</li><li>Vérifier qu'une seule tend vers $0$ en $\pm\infty$.</li></ol></li></ol>`,
  [R`$\psi$ et ses dérivées sont nulles loin de $0$ : les crochets à l'infini disparaissent.`], R`Chercher $\varphi$ sous une forme simple de chaque côté de $0$.`,
  [["Q1 · Fonctions constantes par morceaux", R`Essaie une constante à gauche et une autre à droite.`, R`<p>Soit $\varphi = c$ sur $\mathbb R_-^*$ et $\varphi = d$ sur $\mathbb R_+^*$ :</p>$$-\int_{-\infty}^0c\,\psi'-\int_0^{+\infty}d\,\psi' = -c\,\psi(0)+d\,\psi(0).$$<p>On veut $\psi(0)$ : il suffit de prendre $d = c+1$.</p><div class="sbox">$$\varphi_c = c\text{ sur }\mathbb R_-^*,\quad\varphi_c = c+1\text{ sur }\mathbb R_+^*,\quad c\in\mathbb R.$$</div><p><b>b.</b> $\varphi_c$ est impaire si et seulement si $c+1 = -c$, soit $c = -\frac12$.</p>`],
   ["Q2 a · Une première solution", R`Essaie $\frac12\mathrm e^{-|x|}$. Trouve une primitive de $\mathrm e^{-x}(\psi-\psi'')$.`, R`<p>La dérivée de $-\mathrm e^{-x}(\psi+\psi')$ est $\mathrm e^{-x}(\psi-\psi'')$. Donc :</p>$$\int_0^{+\infty}\mathrm e^{-x}(\psi-\psi'')\,\mathrm dx = \psi(0)+\psi'(0).$$<p>De même, la dérivée de $\mathrm e^x(\psi-\psi')$ est $\mathrm e^x(\psi-\psi'')$, donc $\displaystyle\int_{-\infty}^0\mathrm e^x(\psi-\psi'')\,\mathrm dx = \psi(0)-\psi'(0)$. La somme vaut $2\psi(0)$ : $\varphi_0(x) = \dfrac12\mathrm e^{-|x|}$ convient.</p>`],
   ["Q2 a · La famille", R`Quelles fonctions donnent toujours $0$ ?`, R`<p>Les mêmes primitives, sur $\mathbb R$ entier, donnent $\displaystyle\int_{\mathbb R}\mathrm e^{\pm x}(\psi-\psi'')\,\mathrm dx = 0$. On peut donc ajouter $\alpha\mathrm e^x+\beta\mathrm e^{-x}$ :</p><div class="sbox">$$\varphi_{\alpha,\beta}(x) = \frac12\mathrm e^{-|x|}+\alpha\mathrm e^x+\beta\mathrm e^{-x},\quad(\alpha,\beta)\in\mathbb R^2.$$</div>`],
   ["Q2 b · Limite nulle", R`Regarde en $+\infty$, puis en $-\infty$.`, R`<p>En $+\infty$, $\varphi_{\alpha,\beta}\to0$ impose $\alpha = 0$. En $-\infty$, $\beta = 0$. Dans cette famille, il reste seulement :</p><div class="sbox">$$\varphi_0(x) = \frac12\mathrm e^{-|x|}.$$</div>`]],
  R`$\varphi_0$ n'est pas dérivable en $0$ : c'est ce saut de dérivée qui produit $\psi(0)$.`, R`Intégrale qui doit donner $\psi(0)$ : créer un saut en $0$ et intégrer par parties.`),

X(75, 4, "au", 3, "30 min", "Les entiers de Gauss (magistère de Rennes)",
  R`<p>Soit $\mathbb Z[i] = \{n+im,\ (n,m)\in\mathbb Z^2\}$ et $N(z) = z\bar z = |z|^2$.</p><ol><li>Montrer que $\mathbb Z[i]$ est un sous-anneau de $\mathbb C$. Montrer que $z\in\mathbb Z[i]$ est inversible dans $\mathbb Z[i]$ si et seulement si $N(z) = 1$. Donner les éléments inversibles et la structure de ce groupe.</li><li>Montrer que si $a,b\in\mathbb Z[i]$ avec $b\neq0$, il existe $q,r\in\mathbb Z[i]$ tels que $a = bq+r$ et $N(r)\lt N(b)$. Comparer avec les entiers usuels.</li><li>Pour $n,k\geqslant1$, soit $s_n^{(k)} = \dfrac14\displaystyle\sum_{a\in\mathbb Z[i],\ N(a)=n}a^k$. Montrer que $s_n^{(k)}\in\mathbb Z$, et que $s_n^{(k)} = 0$ si $4$ ne divise pas $k$.</li></ol>`,
  [R`$N(zz') = N(z)N(z')$ et $N(z)\in\mathbb N$ pour $z\in\mathbb Z[i]$.`], R`Utiliser la géométrie du réseau carré.`,
  [["Q1 · Anneau et inversibles", R`Prends la norme de $zz' = 1$.`, R`<p>$1\in\mathbb Z[i]$, et $\mathbb Z[i]$ est stable par différence et par produit : $(n+im)(n'+im') = (nn'-mm')+i(nm'+mn')$.</p><p>Si $zz' = 1$ dans $\mathbb Z[i]$, alors $N(z)N(z') = 1$ avec des entiers naturels, donc $N(z) = 1$. Réciproquement, si $N(z) = z\bar z = 1$, l'inverse de $z$ est $\bar z\in\mathbb Z[i]$.</p><p>$n^2+m^2 = 1$ donne :</p><div class="sbox">$$\mathbb Z[i]^\times = \{1,i,-1,-i\},\text{ groupe cyclique d'ordre }4,\text{ engendré par }i.$$</div>`],
   ["Q2 · Division euclidienne", R`Approche $\frac ab$ par le point entier le plus proche.`, R`<p>On écrit $\dfrac ab = x+iy$ avec $x,y\in\mathbb R$. Soient $n,m$ des entiers tels que $|x-n|\leqslant\dfrac12$ et $|y-m|\leqslant\dfrac12$. On pose $q = n+im$ et $r = a-bq$ :</p>$$N(r) = N(b)\,\Big|\frac ab-q\Big|^2\leqslant N(b)\Big(\frac14+\frac14\Big)\lt N(b).$$<p>C'est une division euclidienne, comme dans $\mathbb Z$. Mais $q$ et $r$ ne sont pas toujours uniques. On en déduit, comme dans $\mathbb Z$, que tout idéal de $\mathbb Z[i]$ est de la forme $b\,\mathbb Z[i]$.</p>`],
   ["Q3 · Sommes de puissances", R`Regroupe $a,ia,-a,-ia$.`, R`<p>L'ensemble $\{N(a) = n\}$ est fini et stable par multiplication par $i$. Il se découpe en paquets $\{a,ia,-a,-ia\}$ de $4$ éléments distincts ($a\neq0$). La somme des puissances $k$-ièmes d'un paquet est :</p>$$a^k\big(1+i^k+i^{2k}+i^{3k}\big) = \left\{\begin{aligned}&4a^k&&\text{si }4\mid k\\&0&&\text{sinon.}\end{aligned}\right.$$<p>Donc $s_n^{(k)} = 0$ si $4$ ne divise pas $k$. Sinon, $s_n^{(k)}$ est la somme des $a^k$, un par paquet : elle est dans $\mathbb Z[i]$.</p><p>L'ensemble $\{N(a) = n\}$ est aussi stable par conjugaison, donc $s_n^{(k)}$ est égal à son conjugué : il est réel.</p><div class="sbox">$$s_n^{(k)}\in\mathbb Z[i]\cap\mathbb R = \mathbb Z.$$</div>`]],
  R`Dire que $s_n^{(k)}$ est réel ne suffit pas : il faut aussi qu'il soit dans $\mathbb Z[i]$.`, R`Somme sur un ensemble stable par une transformation : regrouper par paquets.`)
]);
})();
