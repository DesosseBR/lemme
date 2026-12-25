/* Du lycée à la prépa : sommes et séries. Énoncés reformulés, corrigés rédigés pour Lemme. */
(() => {
const R = String.raw;
/* « Q2 a · Titre » : question 2, titre « a. Titre ». Sans liste de questions, on numérote les étapes. */
const ET = ([t, h, b, rappels]) => { const m = t.match(/^Q(\d+)((?: et Q\d+)*) ?([^·]*)· (.*)$/); return { ...(m ? { q: m[1] } : {}), ...(m && m[2] ? { ql: m[1] + m[2].replace(/ et Q/g, "-") } : {}), t: m ? m[4] : t, h: `<p>${h}</p>`, b: !/\?$/.test(h) && (/^(Soit|Pose|Fixe|Suppose|Supposons|Prends|Choisis|Note|On (pose|prend|note|suppose|fixe)) /.test(h) && !b.includes((h.match(/\$([^$]+)\$/) || [])[1]) || /^(<[^>]+>)*(Donc|Alors|Ainsi|Cette|Ce|Ces|Cela|Elles?|Ils?|C'est|D'où|On obtient) /.test(b)) ? `<p>${h}</p>${b}` : b, rappels: rappels || [] }; };
const T = (n, chap, level, time, title, enonce, donnees, but, steps, piege, methode) => ({ id: "tr-" + n, subj: "maths", year: "mpsi", chap, level, time, title, qnav: /<ol/.test(enonce), side: true, enonce, decode: { donnees: [donnees], but, cles: {} }, steps: steps.map(ET), piege, methode });
LEMME.exercises([
T(253, 19, 4, "30 min", R`La série qui donne $\ln(1+x)$`,
  R`<p>Soit $n\in\mathbb N$.</p><ol><li>Montrer que, pour $t\neq-1$, $\displaystyle\sum_{k=0}^n(-1)^kt^k = \frac1{1+t}+(-1)^n\frac{t^{n+1}}{1+t}$.</li><li>En déduire que $\displaystyle\sum_{k=0}^n\frac{(-1)^k}{k+1}\to\ln2$ quand $n\to+\infty$.</li><li>Montrer que, pour $x\in[0,1]$, $\Big|\ln(1+x)-\displaystyle\sum_{k=0}^n\frac{(-1)^kx^{k+1}}{k+1}\Big|\leqslant\frac{x^{n+2}}{n+2}$.</li><li>Montrer que le résultat reste vrai à la limite pour $x\in\,]-1,0]$.</li></ol>`,
  R`Somme géométrique de raison $-t$.`, R`Intégrer l'égalité et majorer le reste.`,
  [["Q1 · Somme géométrique", R`$1-(-t) = 1+t$.`, R`<p>$\displaystyle\sum_{k=0}^n(-t)^k = \frac{1-(-t)^{n+1}}{1+t} = \frac1{1+t}+(-1)^n\frac{t^{n+1}}{1+t}$.</p>`, ["ca-geo"]],
   ["Q2 et Q3 · Intégrer sur [0, x]", R`$1+t\geqslant1$.`, R`<p>Pour $x\in[0,1]$ : $\displaystyle\sum_{k=0}^n\frac{(-1)^kx^{k+1}}{k+1} = \ln(1+x)+(-1)^n\int_0^x\frac{t^{n+1}}{1+t}\,\mathrm dt$, et $0\leqslant\displaystyle\int_0^x\frac{t^{n+1}}{1+t}\,\mathrm dt\leqslant\int_0^xt^{n+1}\,\mathrm dt = \frac{x^{n+2}}{n+2}$. C'est la question 3. Pour $x = 1$, le reste est au plus $\dfrac1{n+2}\to0$ : c'est la question 2.</p>`, ["encadrement"]],
   ["Q4 · Le cas x négatif", R`Si $-1\lt x\leqslant t\leqslant0$, $1+t\geqslant1+x\gt0$.`, R`<p>La même égalité est vraie sur $[x,0]$. Le reste est majoré en valeur absolue par $\dfrac1{1+x}\displaystyle\int_x^0|t|^{n+1}\,\mathrm dt = \frac{|x|^{n+2}}{(n+2)(1+x)}\to0$, car $|x|\lt1$.</p>`]],
  R`Pour $x\lt0$, $1+t$ n'est plus $\geqslant1$ : la majoration change.`, R`Limite d'une somme $\displaystyle\sum\frac{x^k}k$ : partir de la somme géométrique et intégrer.`),

T(254, 19, 4, "25 min", R`Une série qui donne $\frac\pi4$`,
  R`<ol><li>Montrer que $\displaystyle\int_0^{\tan x}\frac{\mathrm dt}{1+t^2} = x$ pour tout $x\in\Big]-\dfrac\pi2,\dfrac\pi2\Big[$. En déduire $\displaystyle\int_0^1\frac{\mathrm dt}{1+t^2}$.</li><li>Montrer que, pour $n\in\mathbb N$, $\dfrac\pi4 = \displaystyle\sum_{k=0}^n\frac{(-1)^k}{2k+1}+(-1)^{n+1}\int_0^1\frac{t^{2n+2}}{1+t^2}\,\mathrm dt$.</li><li>En déduire la limite de $\displaystyle\sum_{k=0}^n\frac{(-1)^k}{2k+1}$.</li></ol>`,
  R`$\tan' = 1+\tan^2$.`, R`Dériver, puis utiliser une somme géométrique de raison $-t^2$.`,
  [["Q1 · Dériver", R`Pose $g(x) = \displaystyle\int_0^{\tan x}\frac{\mathrm dt}{1+t^2}$.`, R`<p>$g'(x) = (1+\tan^2x)\cdot\dfrac1{1+\tan^2x} = 1$ et $g(0) = 0$ : $g(x) = x$. Avec $x = \dfrac\pi4$, $\tan x = 1$ : l'intégrale vaut $\dfrac\pi4$.</p>`],
   ["Q2 · Somme géométrique", R`$\displaystyle\sum_{k=0}^n(-t^2)^k = \frac{1+(-1)^nt^{2n+2}}{1+t^2}$.`, R`<p>Donc $\dfrac1{1+t^2} = \displaystyle\sum_{k=0}^n(-1)^kt^{2k}+(-1)^{n+1}\frac{t^{2n+2}}{1+t^2}$. On intègre sur $[0,1]$.</p>`, ["ca-geo"]],
   ["Q3 · Le reste", R`$1+t^2\geqslant1$.`, R`<p>$0\leqslant\displaystyle\int_0^1\frac{t^{2n+2}}{1+t^2}\,\mathrm dt\leqslant\frac1{2n+3}\to0$. La somme tend vers $\dfrac\pi4$.</p>`, ["encadrement"]]],
  R`La convergence est très lente : pour avoir $\pi$ avec trois décimales, il faut des centaines de termes.`, R`Série avec $\dfrac{(-1)^k}{2k+1}$ : penser à $\displaystyle\int_0^1t^{2k}\,\mathrm dt$.`),

T(255, 19, 3, "20 min", R`La série $\sum\frac{F_n}{2^n}$ avec les nombres de Fibonacci`,
  R`<p>Soit $F_0 = 0$, $F_1 = 1$ et $F_{n+2} = F_{n+1}+F_n$. Montrer que $\displaystyle\sum_{n=0}^{+\infty}\frac{F_n}{2^n} = 2$.</p>`,
  R`Montrer d'abord que $F_n\leqslant\Big(\dfrac74\Big)^n$.`, R`Trouver une formule pour la somme partielle.`,
  [["Une somme partielle", R`Pose $S_N = \displaystyle\sum_{n=0}^N\frac{F_n}{2^n}$ et montre que $S_N = 2-\dfrac{F_{N+3}}{2^N}$.`, R`<p>$N = 0$ : $S_0 = 0$ et $F_3 = 2$. C'est vrai. Si c'est vrai au rang $N$ : $S_{N+1} = 2-\dfrac{2F_{N+3}-F_{N+1}}{2^{N+1}}$, et $2F_{N+3}-F_{N+1} = F_{N+3}+F_{N+2} = F_{N+4}$.</p>`, ["ca-rec"]],
   ["Le reste tend vers 0", R`$\dfrac74+1 = \dfrac{44}{16}\lt\dfrac{49}{16}$.`, R`<p>$F_0\leqslant1$ et $F_1\leqslant\dfrac74$. Si $F_n\leqslant\Big(\dfrac74\Big)^n$ et $F_{n+1}\leqslant\Big(\dfrac74\Big)^{n+1}$, alors $F_{n+2}\leqslant\Big(\dfrac74\Big)^n\Big(\dfrac74+1\Big)\leqslant\Big(\dfrac74\Big)^{n+2}$. Donc $\dfrac{F_{N+3}}{2^N}\leqslant\Big(\dfrac74\Big)^3\Big(\dfrac78\Big)^N\to0$, et $S_N\to2$.</p>`, ["rc-double"]]],
  R`Écrire « $S = \dots$ » et résoudre une équation sur $S$ n'est correct que si on sait déjà que la série converge.`, R`Somme d'une série avec une suite récurrente : calculer les premières sommes partielles et deviner une formule.`),

T(256, 19, 3, "15 min", R`Une série pour $\ln\frac{1+x}{1-x}$`,
  R`<p>Soit $x\in\,]-1,1[$. Montrer que $\ln\dfrac{1+x}{1-x} = 2\displaystyle\sum_{k=0}^{+\infty}\frac{x^{2k+1}}{2k+1}$.</p>`,
  R`$\dfrac2{1-t^2}$ est la dérivée de $\ln\dfrac{1+t}{1-t}$.`, R`Somme géométrique de raison $t^2$, puis intégration.`,
  [["Intégrer", R`$\dfrac1{1-t^2} = \displaystyle\sum_{k=0}^nt^{2k}+\frac{t^{2n+2}}{1-t^2}$.`, R`<p>On multiplie par $2$ et on intègre entre $0$ et $x$ : $\ln\dfrac{1+x}{1-x} = 2\displaystyle\sum_{k=0}^n\frac{x^{2k+1}}{2k+1}+2\int_0^x\frac{t^{2n+2}}{1-t^2}\,\mathrm dt$.</p>`, ["ca-geo"]],
   ["Majorer le reste", R`$1-t^2\geqslant1-x^2$ entre $0$ et $x$.`, R`<p>Le reste est majoré en valeur absolue par $\dfrac2{1-x^2}\cdot\dfrac{|x|^{2n+3}}{2n+3}\to0$.</p><p>Avec $x = \dfrac13$, on obtient $\ln2$, avec une convergence rapide.</p>`, ["encadrement"]]],
  R`$1-t^2$ peut être proche de $0$ : la majoration dépend de $x$, qui est fixé.`, R`Fonction dont la dérivée est une fraction simple : développer la dérivée, puis intégrer.`),

T(257, 19, 3, "20 min", "Les séries de cosinus et de sinus",
  R`<p>Soit $x\in\mathbb R$. Montrer que $\cos x = \displaystyle\sum_{n=0}^{+\infty}\frac{(-1)^n}{(2n)!}x^{2n}$ et $\sin x = \displaystyle\sum_{n=0}^{+\infty}\frac{(-1)^n}{(2n+1)!}x^{2n+1}$.</p>`,
  R`Formule de Taylor avec reste intégral : $f(x) = \displaystyle\sum_{k=0}^m\frac{f^{(k)}(0)}{k!}x^k+\int_0^x\frac{(x-t)^m}{m!}f^{(m+1)}(t)\,\mathrm dt$.`, R`Majorer le reste.`,
  [["Les dérivées en 0", R`Les dérivées de $\cos$ sont $-\sin,-\cos,\sin,\cos,\dots$`, R`<p>Pour $\cos$ : $f^{(2n)}(0) = (-1)^n$ et $f^{(2n+1)}(0) = 0$. Pour $\sin$ : $f^{(2n)}(0) = 0$ et $f^{(2n+1)}(0) = (-1)^n$. Les sommes de Taylor sont donc celles de l'énoncé.</p>`],
   ["Le reste", R`Toutes les dérivées sont bornées par $1$.`, R`<p>Le reste est majoré en valeur absolue par $\Big|\displaystyle\int_0^x\frac{|x-t|^m}{m!}\,\mathrm dt\Big| = \frac{|x|^{m+1}}{(m+1)!}\to0$ quand $m\to+\infty$.</p>`, ["re-fact"]]],
  R`$x$ est en radians.`, R`Montrer qu'une fonction est la somme de sa série de Taylor : majorer le reste intégral.`),

T(258, 19, 2, "20 min", "Combien de chiffres a 100! ?",
  R`<ol><li>Montrer que, pour $n\geqslant1$, $n\ln n-n+1\leqslant\ln(n!)\leqslant n\ln n-n+1+\ln n$.</li><li>En déduire un encadrement du nombre de chiffres de $100!$.</li></ol>`,
  R`Un entier $N\geqslant1$ a $\lfloor\log_{10}N\rfloor+1$ chiffres. $\ln100\simeq4{,}6052$ et $\ln10\simeq2{,}3026$.`, R`Comparer $\displaystyle\sum\ln k$ et $\displaystyle\int\ln t\,\mathrm dt$.`,
  [["Q1 · Somme et intégrale", R`$\ln$ est croissante : $\displaystyle\int_{k-1}^k\ln t\,\mathrm dt\leqslant\ln k\leqslant\int_k^{k+1}\ln t\,\mathrm dt$.`, R`<p>À gauche, on additionne de $k = 2$ à $n$ : $\displaystyle\int_1^n\ln t\,\mathrm dt = n\ln n-n+1\leqslant\ln(n!)$. À droite, on additionne de $k = 1$ à $n-1$ : $\ln((n-1)!)\leqslant n\ln n-n+1$. On ajoute $\ln n$.</p>`],
   ["Q2 · Pour n = 100", R`Divise par $\ln10$.`, R`<p>$361{,}5\leqslant\ln(100!)\leqslant366{,}2$, donc $157{,}0\lt\log_{10}(100!)\lt159{,}1$. $100!$ a entre $158$ et $160$ chiffres. (La valeur exacte est $158$.)</p>`]],
  R`$157{,}0$ est ici un arrondi : il faut vérifier que le nombre dépasse bien $157$ ($361{,}517/2{,}30259\simeq157{,}004$).`, R`Taille d'une factorielle : comparer $\displaystyle\sum\ln k$ à une intégrale.`),

T(259, 19, 4, "35 min", R`Les sommes $\sum k^\alpha$ et $\sum\frac1{k^\alpha}$`,
  R`<p>Soit $\alpha\gt0$.</p><ol><li>Montrer que $\dfrac1{n^{\alpha+1}}\displaystyle\sum_{k=1}^nk^\alpha\to\frac1{\alpha+1}$.</li><li>On suppose $\alpha\gt1$ et on pose $S_n = \displaystyle\sum_{k=1}^n\frac1{k^\alpha}$. Montrer que $S_n\leqslant\dfrac\alpha{\alpha-1}$, puis que $(S_n)$ converge vers une limite comprise entre $\dfrac1{\alpha-1}$ et $\dfrac\alpha{\alpha-1}$.</li><li>Montrer que $S_n\to+\infty$ si $\alpha\leqslant1$.</li><li>Montrer que $\displaystyle\sum_{k=2}^n\frac1{k\ln k}\sim\ln(\ln n)$.</li></ol>`,
  R`Si $f$ est croissante, $\displaystyle\int_{k-1}^kf\leqslant f(k)\leqslant\int_k^{k+1}f$. Si $f$ est décroissante, les inégalités sont inversées.`, R`Encadrer chaque somme par deux intégrales.`,
  [["Q1 · Fonction croissante", R`$f(t) = t^\alpha$.`, R`<p>$\dfrac{n^{\alpha+1}}{\alpha+1} = \displaystyle\int_0^nt^\alpha\,\mathrm dt\leqslant\sum_{k=1}^nk^\alpha\leqslant\int_1^{n+1}t^\alpha\,\mathrm dt\leqslant\frac{(n+1)^{\alpha+1}}{\alpha+1}$. On divise par $n^{\alpha+1}$, et $\Big(\dfrac{n+1}n\Big)^{\alpha+1}\to1$.</p>`, ["encadrement"]],
   ["Q2 · Convergence", R`$f(t) = t^{-\alpha}$ est décroissante. Garde le terme $k = 1$ à part.`, R`<p>$S_n\leqslant1+\displaystyle\int_1^nt^{-\alpha}\,\mathrm dt\leqslant1+\frac1{\alpha-1} = \frac\alpha{\alpha-1}$. $(S_n)$ est croissante et majorée : elle converge. Et $S_n\geqslant\displaystyle\int_1^{n+1}t^{-\alpha}\,\mathrm dt = \frac{1-(n+1)^{1-\alpha}}{\alpha-1}\to\frac1{\alpha-1}$. On passe à la limite.</p>`, ["limite-monotone", "passage-limite"]],
   ["Q3 · Divergence", R`$\dfrac1{k^\alpha}\geqslant\dfrac1k$.`, R`<p>$S_n\geqslant\displaystyle\sum_{k=1}^n\frac1k\geqslant\int_1^{n+1}\frac{\mathrm dt}t = \ln(n+1)\to+\infty$.</p>`, ["minoration-infini"]],
   ["Q4 · Avec un logarithme", R`Une primitive de $\dfrac1{t\ln t}$ est $\ln(\ln t)$.`, R`<p>$t\mapsto\dfrac1{t\ln t}$ est décroissante sur $]1,+\infty[$. $\ln(\ln(n+1))-\ln(\ln2)\leqslant\displaystyle\sum_{k=2}^n\frac1{k\ln k}\leqslant\frac1{2\ln2}+\ln(\ln n)-\ln(\ln2)$. On divise par $\ln(\ln n)\to+\infty$ : les deux bords tendent vers $1$.</p>`]],
  R`Pour une fonction décroissante, l'intégrale de droite commence à $1$ : le terme $k = 1$ doit être mis à part.`, R`Somme sans formule : l'encadrer par des intégrales.`),

T(262, 19, 4, "20 min", "Quand une somme est équivalente à une intégrale",
  R`<p>Soit $f:[1,+\infty[\,\to\mathbb R_+^*$ continue et croissante. On pose $S_n = \displaystyle\sum_{k=1}^nf(k)$ et $J_n = \displaystyle\int_1^nf$.</p><ol><li>Montrer que si $\dfrac{f(n)}{J_n}\to0$, alors $\dfrac{S_n}{J_n}\to1$.</li><li>Calculer $S_n$, $J_n$ et la limite de $\dfrac{S_n}{J_n}$ pour $f = \exp$. Le résultat de la question 1 s'applique-t-il ?</li></ol>`,
  R`$f(k)\leqslant\displaystyle\int_k^{k+1}f\leqslant f(k+1)$.`, R`Encadrer $S_n-J_n$.`,
  [["Q1 · Encadrer", R`Additionne de $k = 1$ à $n-1$.`, R`<p>$S_n-f(n)\leqslant J_n\leqslant S_n-f(1)$. Donc $J_n\leqslant J_n+f(1)\leqslant S_n\leqslant J_n+f(n)$. On divise par $J_n\gt0$ : $1\leqslant\dfrac{S_n}{J_n}\leqslant1+\dfrac{f(n)}{J_n}\to1$.</p>`, ["encadrement"]],
   ["Q2 · L'exponentielle", R`Somme géométrique.`, R`<p>$S_n = \mathrm e\,\dfrac{\mathrm e^n-1}{\mathrm e-1}$ et $J_n = \mathrm e^n-\mathrm e$. $\dfrac{S_n}{J_n}\to\dfrac{\mathrm e}{\mathrm e-1}\neq1$. Ici $\dfrac{f(n)}{J_n}\to1$ : l'hypothèse n'est pas vérifiée.</p>`, ["ca-geo"]]],
  R`Pour une fonction qui grandit très vite, le dernier terme de la somme compte autant que tous les autres.`, R`Comparer une somme et une intégrale : l'écart est au plus $f(n)$.`),

T(263, 19, 3, "15 min", R`La suite $1+\frac12+\dots+\frac1n-\ln n$`,
  R`<p>Pour $n\geqslant1$, soit $u_n = \displaystyle\sum_{k=1}^n\frac1k-\ln n$. Montrer que $(u_n)$ est décroissante et converge.</p>`,
  R`$\dfrac1{n+1}\leqslant\displaystyle\int_n^{n+1}\frac{\mathrm dt}t\leqslant\frac1n$.`, R`Étudier $u_{n+1}-u_n$, puis minorer.`,
  [["Décroissante", R`$\ln(n+1)-\ln n = \displaystyle\int_n^{n+1}\frac{\mathrm dt}t$.`, R`<p>$u_{n+1}-u_n = \dfrac1{n+1}-\displaystyle\int_n^{n+1}\frac{\mathrm dt}t\leqslant0$.</p>`],
   ["Minorée", R`$\displaystyle\sum_{k=1}^n\frac1k\geqslant\ln(n+1)$.`, R`<p>$\displaystyle\sum_{k=1}^n\frac1k\geqslant\int_1^{n+1}\frac{\mathrm dt}t = \ln(n+1)\geqslant\ln n$ : $u_n\geqslant0$. $(u_n)$ est décroissante et minorée : elle converge. Sa limite est la constante d'Euler, proche de $0{,}577$.</p>`, ["limite-monotone", "su-comp"]]],
  R`Les deux morceaux tendent vers $+\infty$ : on ne peut pas calculer la limite de chacun.`, R`Différence de deux suites qui tendent vers $+\infty$ : étudier la monotonie de la différence.`),

T("p1", 19, 5, "45 min", R`Un calcul de $\sum\frac1{n^2}$`,
  R`<ol><li>Pour $n\in\mathbb N^*$, calculer $\displaystyle\int_0^\pi t\cos(nt)\,\mathrm dt$ et $\displaystyle\int_0^\pi t^2\cos(nt)\,\mathrm dt$. Trouver $a,b\in\mathbb R$ tels que $\displaystyle\int_0^\pi(at^2+bt)\cos(nt)\,\mathrm dt = \frac1{n^2}$ pour tout $n\in\mathbb N^*$.</li><li>Montrer que, pour $t\notin2\pi\mathbb Z$, $\displaystyle\sum_{k=1}^n\cos(kt) = -\frac12+\frac{\sin\big((n+\frac12)t\big)}{2\sin\frac t2}$.</li><li>En déduire que $\displaystyle\sum_{k=1}^n\frac1{k^2} = \frac{\pi^2}6+\int_0^\pi\varphi(t)\sin\Big(\Big(n+\frac12\Big)t\Big)\mathrm dt$, où $\varphi$ est une fonction continue sur $[0,\pi]$ à préciser.</li><li>On admet que $\varphi$ est de classe $\mathcal C^1$ sur $[0,\pi]$. Conclure.</li></ol>`,
  R`$2\sin\dfrac t2\cos(kt) = \sin\big((k+\tfrac12)t\big)-\sin\big((k-\tfrac12)t\big)$.`, R`Écrire la somme comme une seule intégrale, puis intégrer par parties.`,
  [["Q1 · Par parties", R`$\sin(n\pi) = 0$ et $\cos(n\pi) = (-1)^n$.`, R`<p>$\displaystyle\int_0^\pi t\cos(nt)\,\mathrm dt = -\frac1n\int_0^\pi\sin(nt)\,\mathrm dt = \frac{(-1)^n-1}{n^2}$. $\displaystyle\int_0^\pi t^2\cos(nt)\,\mathrm dt = -\frac2n\int_0^\pi t\sin(nt)\,\mathrm dt = \frac{2\pi(-1)^n}{n^2}$.</p><p>On veut $2\pi a(-1)^n+b(-1)^n-b = 1$ pour tout $n$ : $b = -1$ et $a = \dfrac1{2\pi}$.</p>`, ["k-ipp"]],
   ["Q2 · Télescoper", R`Multiplie par $2\sin\dfrac t2\neq0$.`, R`<p>$2\sin\dfrac t2\displaystyle\sum_{k=1}^n\cos(kt) = \sin\big((n+\tfrac12)t\big)-\sin\frac t2$. On divise par $2\sin\dfrac t2$.</p>`, ["ca-telesc"]],
   ["Q3 · Une seule intégrale", R`Avec $h(t) = \dfrac{t^2}{2\pi}-t$ : $\displaystyle\sum_{k=1}^n\frac1{k^2} = \int_0^\pi h(t)\sum_{k=1}^n\cos(kt)\,\mathrm dt$.`, R`<p>$-\dfrac12\displaystyle\int_0^\pi h = -\frac12\Big(\frac{\pi^2}6-\frac{\pi^2}2\Big) = \frac{\pi^2}6$. Et $\varphi(t) = \dfrac{h(t)}{2\sin(t/2)}$ pour $t\in\,]0,\pi]$. Quand $t\to0$, $\varphi(t) = \dfrac{t/2}{\sin(t/2)}\Big(\dfrac t{2\pi}-1\Big)\to-1$ : on pose $\varphi(0) = -1$.</p>`],
   ["Q4 · La limite", R`Intègre par parties avec $\lambda = n+\dfrac12$.`, R`<p>$\displaystyle\int_0^\pi\varphi(t)\sin(\lambda t)\,\mathrm dt = \frac1\lambda\Big(\varphi(0)-\varphi(\pi)\cos(\lambda\pi)+\int_0^\pi\varphi'(t)\cos(\lambda t)\,\mathrm dt\Big)$, majorée par une constante divisée par $\lambda$ : elle tend vers $0$.</p><div class="sbox">$$\sum_{k=1}^{+\infty}\frac1{k^2} = \frac{\pi^2}6.$$</div>`, ["k-ipp"]]],
  R`La formule de la question 2 n'est pas définie en $t = 0$ : c'est pour cela qu'il faut prolonger $\varphi$.`, R`Somme de $\dfrac1{k^2}$ : écrire $\dfrac1{k^2}$ comme une intégrale avec $\cos(kt)$.`)
]);
})();
