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

/* ---------- Physique 1 : gouttes et bulles ---------- */
LEMME.jury("centrale26-pcp1-p1", { src: SRC, gen: [
  ["Le cours d'abord", [R`Beaucoup de points se prennent en citant ou en appliquant le cours. Les réponses sont souvent trop vagues.`, R`La mécanique des fluides est mieux réussie que la thermodynamique et l'optique.`]],
  ["Lire le sujet", [R`Passe les premières minutes à lire tout le sujet, pour repérer les questions faciles.`, R`Relis chaque question avant de répondre : flux « reçu » ou « sortant », masse « entrante » ou « sortante ».`]],
  ["Les calculs", [R`Garde les notations de l'énoncé.`, R`Vérifie l'homogénéité. Va au bout du calcul. Fais les applications numériques.`, R`Un calcul faux qui arrive au résultat donné ne trompe pas le jury.`]],
  ["La copie", [R`Presque une copie sur cinq a reçu un malus : ratures, désordre, écriture illisible.`, R`Il vaut mieux traiter bien quelques questions que toutes les survoler.`]]
], q: {
  1: R`Plus de $20\,\%$ des candidats n'ont aucun point. Erreur fréquente : dire que $p_{sat}$ est proportionnelle à $T$ à cause de la loi des gaz parfaits. C'est faux.`,
  2: R`Peu de candidats disent que l'air est <b>isotrope</b>. C'est pourtant l'argument essentiel. La goutte est sphérique, mais les molécules d'eau ne le sont pas.`,
  3: R`Question bien traitée. Ne confonds pas « unité » et « dimension ».`,
  4: R`Écris $M_{eau}$ et pas $M$. Avec une autre notation que celle de l'énoncé, le point est perdu.`,
  5: R`« Il faut comparer $t_1$ et $t_2$ » ne suffit pas. Dis laquelle des deux durées doit être beaucoup plus grande que l'autre.`,
  6: R`Beaucoup supposent sans justifier que $c$ ou $p$ varie de façon affine avec $r$. C'est faux : il faut intégrer.`,
  8: R`Donne $r_g(t)$, pas $r_g(t)^2$. S'arrêter au carré ne rapporte aucun point.`,
  10: R`Question souvent mal traitée. Il faut penser à la diffusivité thermique et à la durée de diffusion de la chaleur dans la goutte.`,
  11: R`Une bonne réponse sans justification ne compte pas.`,
  12: R`Beaucoup confondent flux reçu et flux sortant, d'où des erreurs de signe.`,
  13: R`Bien traitée. Le jury aimerait voir écrit le premier principe : $\mathrm dH = \delta Q$.`,
  14: R`Presque $30\,\%$ des candidats la sautent, alors qu'elle est simple. Écris du vrai Python, pas une formule mathématique recopiée.`,
  18: R`Question ouverte, moins bien réussie que le reste de cette sous-partie.`,
  19: R`Écris le développement limité avec soin.`,
  22: R`Seulement $46$ candidats ont eu un point à cette question ouverte.`,
  23: R`Question de cours bien payée. Les forces sont <b>volumiques</b>. Dire « terme diffusif » pour la viscosité ne suffit pas.`,
  26: R`Un ordre de grandeur s'écrit avec $R_0$ et $h_0$, pas avec les variables $r$ et $z$.`,
  27: R`Même remarque : utilise les longueurs typiques du problème.`,
  28: R`On ne peut pas prendre n'importe quelle longueur. Demande-toi dans quelle direction la vitesse varie. Sache aussi quel terme on néglige quand $\mathrm{Re}\ll1$.`,
  29: R`Question très mal traitée. Compare l'accélération locale à la viscosité, ou calcule la durée de diffusion de la quantité de mouvement.`,
  31: R`Le jury a apprécié ceux qui parlent de la continuité de la force de cisaillement en $z = h$.`,
  35: R`Beaucoup confondent masse entrante et masse sortante.`,
  37: R`Il suffit de lire l'énoncé : la hauteur est uniforme, donc $\frac{\partial h}{\partial r} = 0$.`,
  38: R`On demande $r(t)$. S'arrêter à $r(t)^2$ ne rapporte aucun point.`,
  40: R`Question simple, très mal traitée. Peu pensent au condenseur. Les interféromètres de Michelson ou de Young n'ont rien à faire ici.`,
  41: R`Pas de réflexion totale quand la lumière entre dans un milieu <b>plus</b> réfringent.`,
  42: R`Question classique, très mal traitée. Le jury attend un schéma propre, avec toutes les distances utiles.`,
  45: R`Si tu écris $\varphi = 2p\pi$, dis ce qu'est $p$.`,
  48: R`L'énoncé dit $m\gg1$ : il faut simplifier $\arcsin\frac1{\sqrt m}$.`,
  49: R`Cette question et la suivante rapportent beaucoup de points, mais elles sont trop peu traitées.`,
  50: R`Même remarque : question peu traitée, mais bien payée.`
}});

/* ---------- Physique 2 : télescope James Webb ---------- */
LEMME.jury("centrale26-pcp2-p1", { src: SRC, gen: [
  ["L'impression du jury", [R`Plutôt bonne. Le sujet est progressif : un candidat sérieux peut prendre des points dans chaque partie.`]],
  ["Les graphiques", [R`Trop de courbes sont incomplètes. Nomme les axes, place les zéros et les maximums, écris leurs abscisses ($\pi$, $2\pi$…).`, R`Respecte les tangentes horizontales, par exemple aux zéros d'un sinus cardinal au carré.`]],
  ["Le Python", [R`Beaucoup sautent ces questions. Ceux qui les traitent réussissent souvent.`]],
  ["Les calculs", [R`Beaucoup d'erreurs dans les applications numériques : unités fausses ou oubliées.`, R`Une analyse dimensionnelle n'est pas une démonstration.`]],
  ["Réviser", [R`Ne néglige pas le programme de première année.`]]
], q: {
  1: R`Beaucoup parlent de l'encombrement. Peu pensent au stigmatisme, aux aberrations et à la dispersion des lentilles.`,
  2: [R`Le théorème de Malus et le principe du retour inverse sont trop peu cités.`, R`Ne fais pas l'approximation des petits angles : elle est fausse avec un réseau.`],
  3: R`Beaucoup confondent notation réelle et notation complexe. $I = \underline s\,\underline s^*$, pas $\underline s^2$.`,
  4: R`Appuie-toi sur un schéma clair.`,
  5: [R`Confusion fréquente entre amplitude et intensité.`, R`La formule de Fresnel vaut seulement pour <b>deux</b> ondes.`],
  7: R`Question souvent commencée, mais pas finie.`,
  8: R`L'énoncé demande un schéma. Sans schéma, tu n'as pas tous les points.`,
  9: R`Souvent pas terminée, ou avec beaucoup d'erreurs.`,
  10: R`Question intéressante, mais souvent mal comprise.`,
  11: R`Même remarque.`,
  12: [R`Beaucoup dessinent des pointes aux zéros. La tangente doit y être horizontale.`, R`Le critère qui dit si la diffraction est visible est mal connu : il faut comparer $a$ et $\lambda$.`],
  13: R`Peu de candidats savent que l'ordre $0$ ne disperse pas la lumière.`,
  14: R`Beaucoup trop d'erreurs de trigonométrie.`,
  15: R`Question peu traitée.`,
  17: R`Beaucoup confondent la longueur du ressort et la position de ses extrémités.`,
  18: R`Trop d'erreurs de calcul, et des unités fausses ou absentes.`,
  19: R`Une analyse dimensionnelle ne démontre pas la formule. Il faut un développement limité.`,
  20: R`Le lien entre niveaux d'énergie quantifiés et longueurs d'onde absorbées est mal compris.`,
  23: R`Approche bien traitée, sauf un détail : la continuité de $\underline\phi'$ doit être justifiée par un saut <b>fini</b> du potentiel.`,
  24: R`Peu traitée, mais souvent bien quand elle l'est.`,
  25: R`Question peu traitée.`,
  26: R`Beaucoup d'erreurs de calcul. La surface d'une sphère, $4\pi R^2$, doit être connue.`,
  29: R`Écris du Python, pas un algorithme en français.`,
  30: R`Exagère l'indentation sur ta copie : le correcteur doit voir ce qui est dans la boucle.`,
  32: R`L'opérateur $(\vec v\cdot\overrightarrow{\mathrm{grad}})\,\vec v$ est souvent mal écrit, avec des parenthèses mal placées, ou oublié.`,
  35: R`L'équation est souvent juste, mais les conditions aux limites sont mal justifiées. Il faut partir de là : paroi immobile, donc vitesse nulle.`,
  37: R`L'hypothèse « gaz parfait » est trop souvent oubliée.`,
  38: R`Question très peu traitée. Pense à la dérivée logarithmique.`,
  40: R`Le diagramme est souvent juste, mais le sens de parcours est faux, ou les points sont mal placés.`,
  41: R`Question proche du cours, rarement bien traitée en entier.`,
  43: R`L'efficacité de Carnot est rarement calculée correctement.`
}});
})();
