/* Rapport du jury Centrale-Supélec, filière PC, session 2026 : remarques reformulées, rangées par question. Même format que jury-centrale26.js. */
(() => {
const R = String.raw;
const SRC = R`D'après le rapport du jury Centrale-Supélec, filière PC, session 2026. Les remarques sont reformulées. Sous chaque question concernée, tu retrouves les erreurs relevées par le jury.`;

/* ---------- Mathématiques 1 : planète Neptune ---------- */
LEMME.jury("centrale26-pcm1-p1", { src: SRC, gen: [
  ["Les résultats", [R`Moyenne : environ $45\,\%$ des points. La meilleure copie dépasse $97\,\%$.`, R`Les bonnes notes viennent du cours et des calculs de base, plus que du nombre de questions traitées.`]],
  ["Le cours", [R`Des points de cours simples sont mal connus : condition pour diagonaliser, propriétés de la trace, solutions de $y''-\lambda y = 0$.`]],
  ["Rédiger", [R`Une suite de calculs ou de symboles n'est pas une réponse. Écris des phrases.`, R`Les signes $\Rightarrow$ et $\iff$ ne sont pas des abréviations.`, R`Déclare toutes tes variables : « soit $X$ un vecteur propre… ».`]],
  ["Être honnête", [R`Quand le résultat est donné, ne fais pas semblant d'y arriver. Le jury le voit toujours et le sanctionne.`, R`Si tu utilises la calculatrice, écris-le.`]],
  ["La copie", [R`Fautes de français, ratures et renvois d'une page à l'autre peuvent donner un malus.`]]
], q: {
  1: [R`Moins de la moitié des copies écrit une inégalité triangulaire correcte.`, R`La relation de Chasles concerne les <b>vecteurs</b>, pas les distances.`, R`La seconde inégalité, avec la valeur absolue, est très peu réussie.`],
  2: [R`Les valeurs absolues sont mal utilisées. La fonction $x\mapsto|x|$ n'est pas croissante sur $\mathbb R$.`, R`$M$ est un point quelconque du plan, pas forcément un point de l'ellipse.`],
  3: R`Question plutôt réussie. L'erreur : oublier un des deux sens de l'équivalence.`,
  4: R`Le résultat est donné : c'est donc la démarche qui compte. Les étapes doivent vraiment conduire au résultat.`,
  5: R`Beaucoup de calculs ne vont pas jusqu'au bout.`,
  6: [R`$f$ n'est pas dérivable en $a$. Beaucoup l'oublient.`, R`Le jury attend les équations des deux tangentes, avec une justification. Moins de $9\,\%$ des copies ont tout.`],
  7: R`La courbe doit respecter les deux tangentes. Trace les axes.`,
  8: [R`Explique comment passer de $\mathcal C_f$ à $\mathcal E$ : parité et symétries.`, R`Les foyers sont à l'intérieur de $[A'A]$. C'est très rarement justifié.`, R`Certains dessinent un losange ou une hyperbole, alors que l'énoncé dit que c'est une ellipse.`],
  10: R`Le jury attend une justification, même courte, pour les deux dessins.`,
  11: R`Dis que $B$ ne dépend pas de $t$. C'est ce qui permet de dériver.`,
  12: R`Question de cours. Un quart des copies ne donne pas d'énoncé correct. Le mot important est « trois valeurs propres <b>distinctes</b> ».`,
  13: R`Dis que $Q$ est à coefficients constants avant de dériver.`,
  14: R`Beaucoup d'erreurs sur le signe de $\lambda_i$, ou sur la forme des solutions. C'est pourtant un oscillateur harmonique.`,
  15: R`Attention : connaître une matrice semblable à $B^2$ ne donne pas une matrice semblable à $B$. Passe par le déterminant.`,
  16: [R`Question de cours réussie par la moitié des copies seulement.`, R`On ne peut pas permuter les matrices comme on veut : en général, $\operatorname{Tr}(ABC)\neq\operatorname{Tr}(BAC)$.`],
  20: R`Encore une question de cours mal réussie. Une réponse courte suffit. Il est inutile de calculer le polynôme caractéristique.`,
  21: R`Des copies se trompent dans les traces et « trouvent » quand même $R$. Le jury juge cela très sévèrement.`,
  22: R`La valeur propre $-2$ se lit directement sur la première colonne de $A$. Beaucoup ne l'ont pas vue.`,
  23: R`La calculatrice est autorisée et aide beaucoup. Écris que tu l'as utilisée.`,
  24: R`Question plutôt réussie. Justifie que $\lambda I_3-D$ est inversible.`,
  25: R`Le point important est de montrer que $U^\top X\neq0$. On ne peut pas utiliser l'équation $(E_t)$ ici : elle vient à la question suivante.`,
  27: R`Soigne le tableau. Cite le théorème utilisé (bijection ou valeurs intermédiaires) et vérifie ses hypothèses.`,
  29: R`Question difficile, très rarement réussie.`,
  30: R`Moins de la moitié des candidats a traité au moins une des questions 30 à 34.`
}});

/* ---------- Mathématiques 2 : le rapport commente un autre sujet ---------- */
LEMME.jury("centrale26-pcm2-p1", { src: R`Le rapport de la filière PC, session 2026, commente pour Mathématiques 2 un autre sujet (polynômes trigonométriques et théorème de Fejér). Il ne parle donc pas de ces questions. Voici seulement ses conseils généraux, reformulés : ils valent aussi ici.`, gen: [
  ["Les inégalités", [R`Beaucoup d'erreurs avec les inégalités et les valeurs absolues, dès les premières questions.`, R`Les bornes supérieures sont manipulées sans rigueur.`]],
  ["Les intégrales", [R`Vérifie qu'une intégrale converge avant de l'utiliser. C'est très souvent oublié.`]],
  ["Les constantes", [R`Une constante « indépendante de $n$ » ne doit vraiment pas dépendre de $n$. Ici, c'est pareil : $C_K$ dépend de $K$, mais pas de $\varphi$.`]],
  ["La linéarité", [R`Une application qui donne une fonction ne se traite pas comme une application qui donne un nombre. Écris bien ce que sont le départ et l'arrivée.`]],
  ["Lire l'énoncé", [R`Beaucoup oublient trop vite ce qu'ils ont lu ou montré. Une question s'éclaire souvent avec la suite du sujet.`]],
  ["Rédiger", [R`Commente tes calculs, évite les abréviations, et fais des dessins. Il n'y en a presque jamais dans les copies.`]]
] });
})();
