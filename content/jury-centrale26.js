/* Rapport du jury Centrale-Supélec, filière MP, session 2026 : remarques reformulées, rangées par question.
   gen : [titre, remarques] affichées sous le corrigé ; q : remarques affichées à la fin d'une question. */
(() => {
const R = String.raw;
const SRC = R`D'après le rapport du jury Centrale-Supélec, filière MP, session 2026. Les remarques sont reformulées. Sous chaque question concernée, tu retrouves les erreurs relevées par le jury.`;
const COPIE = [R`Une copie qui ressemble à un brouillon reçoit un malus : ratures, écriture illisible, questions dans le désordre.`, R`N'invente pas d'abréviations. Le correcteur doit pouvoir te lire sans deviner.`];

/* ---------- Mathématiques 1 : irrationalité de ζ(2) ---------- */
LEMME.jury("cc25-m1-a", { src: SRC, gen: [
  ["Ce que le jury reproche le plus", [R`Beaucoup d'erreurs de calcul, surtout dans les majorations et les minorations.`, R`« D'après un théorème du cours » ne suffit pas. Nomme le théorème et vérifie ses hypothèses.`, R`Les questions faciles de la dernière partie sont rarement tentées, alors qu'elles sont abordables.`]],
  ["La copie", COPIE],
  ["Avant de commencer", [R`Lis le sujet en entier : tu sais alors où il va. Beaucoup de candidats ont été perturbés par le début.`, R`Révise aussi le cours de première année : arithmétique, idéaux de $\mathbb Z$, récurrences.`]],
  ["Une erreur dans l'énoncé", [R`À la question 9, il faut lire $\pi(n)\leqslant 4\,\dfrac{n}{\ln n}$. Presque tous les candidats l'ont vu.`]]
], q: {
  1: [R`La majoration est souvent réussie. La minoration pose problème : beaucoup essaient une récurrence, sans succès. Il faut le lemme de Gauss.`, R`Erreur vue plusieurs fois : écrire $(2n)!=2^n\,n!$. C'est faux.`],
  2: [R`Il faut une récurrence <b>forte</b>. Peu de candidats l'ont vu.`, R`Un produit sans aucun facteur vaut $1$, pas $0$.`],
  3: R`Question facile, à ne pas bâcler. Écris les deux arguments : $p$ est entier, donc $p\leqslant x\iff p\leqslant\lfloor x\rfloor$ ; et $t\mapsto 4^t$ est croissante.`,
  4: R`La majoration est souvent réussie, la minoration non. Une récurrence simple suffit pour la minoration.`,
  5: R`Question classique, mais rarement bien traitée. Apprends à la refaire.`,
  6: R`Question rarement faite. Elle découle de la question 5, avec $\lfloor 2x\rfloor-2\lfloor x\rfloor\in\{0,1\}$.`,
  7: R`Écris qu'un nombre premier est supérieur à $1$. Sans cela, on ne peut pas conclure.`,
  9: [R`Beaucoup d'erreurs de calcul. Il faut se ramener à l'étude de $t\mapsto\sqrt t-\ln t$.`, R`L'indication $\ln 4\lt 2$ donne seulement la constante $5$, pas $4$. Le jury en a tenu compte.`],
  10: R`Oubli fréquent : dire que $x\geqslant3$ donne $x\geqslant\lfloor x\rfloor\geqslant \mathrm e$. C'est ce qui permet d'utiliser la croissance.`,
  11: R`Question délicate : il faut penser à utiliser la question 6.`,
  12: [R`Beaucoup d'erreurs de calcul.`, R`$2^n\geqslant 2n$ doit être justifié. Trop de candidats l'écrivent sans rien dire.`],
  13: [R`Erreur fréquente : croire que $2\lfloor x\rfloor=\lfloor 2x\rfloor$. C'est faux en général.`, R`Utilise l'indication de l'énoncé.`],
  14: R`Il suffit de rappeler la structure des sous-groupes de $\mathbb Z$ (ou que $\mathbb Z$ est principal).`,
  15: R`Manque de rigueur. « $a$ divise $b$ donc $a\leqslant b$ » n'est vrai pour des entiers naturels que si $b\neq0$.`,
  17: R`Question peu faite. Le plus simple : montrer qu'un des deux nombres divise l'autre, puis majorer.`,
  19: R`Erreur grave et déjà signalée l'année d'avant : $f\sim g$ <b>n'entraîne pas</b> $\mathrm e^f\sim\mathrm e^g$.`,
  20: R`Question très peu traitée. Il suffit d'écrire la définition de $o(1/q_n)$, puis de dire qu'une suite d'entiers qui converge est stationnaire.`,
  21: R`L'existence de $\beta$ est souvent établie. Les erreurs viennent ensuite des calculs de puissances.`,
  22: R`La deuxième partie est souvent laissée. Il suffit de mettre toutes les fractions au même dénominateur, le PPCM.`,
  23: R`Question difficile, réussie seulement dans les bonnes copies.`,
  24: [R`Inutile d'étudier seulement les points $0$ et $1$.`, R`Une phrase suffit : quotient de fonctions continues sur $[0,1]$, dénominateur non nul car $y\lt1$, donc fonction continue sur un segment, donc intégrable.`],
  25: R`Le théorème de continuité est vu. C'est la domination qui manque : il faut une domination <b>locale</b>, sur un segment de $]0,1[$.`,
  26: R`Bien faite en général. Justifie vraiment l'échange de $\sum$ et $\int$.`,
  29: [R`« Par télescopage » ne suffit pas. Passe par les sommes partielles.`, R`N'écris pas la différence de deux séries divergentes.`],
  30: R`Question peu traitée : il faut se souvenir des résultats des questions d'avant.`,
  31: R`Question facile si le calcul est fait avec soin. Beaucoup de calculs faux.`,
  32: R`Question qui a fait peur. Il suffit de la linéarité de l'intégrale.`,
  33: R`Question peu traitée : elle rassemble plusieurs résultats d'avant.`,
  34: R`Oubli fréquent : dire que $0$ et $1$ sont racines de multiplicité $n$ de $X^n(1-X)^n$. C'est ce qui annule les termes de bord.`,
  36: R`Réussie dans deux ou trois copies seulement. Le jury attend : prolonger par $0$ au bord du carré, calculer les dérivées partielles, montrer $x=y$, finir le calcul.`,
  38: R`La majoration est facile. Peu de candidats ont justifié la minoration <b>stricte</b>.`,
  39: R`Il faut faire le lien avec la question 20.`,
  40: R`Raisonne par l'absurde. Dire « $x$ irrationnel donc $\sqrt x$ irrationnel » demande une justification.`
}});

/* ---------- Physique-chimie 1 ---------- */
LEMME.jury("centrale26-pc1-pa1", { src: SRC, gen: [
  ["Rédiger", [R`Un raisonnement court et précis. Chaque étape est annoncée et justifiée.`, R`Une question qualitative demande aussi un argument.`, R`Mets les résultats en évidence. Une copie peu soignée reçoit un malus.`]],
  ["Les questions ouvertes", [R`Le sujet en a deux. Elles ont été très peu tentées.`, R`Toute initiative est valorisée si tu expliques ta démarche et si tu critiques ton résultat.`]],
  ["La fin du sujet", [R`Quand le résultat est donné, beaucoup négligent la démonstration ou donnent des arguments faux.`]],
  ["Se préparer", [R`Le cours est indispensable : les questions de cours sont les mieux réussies.`, R`Entraîne-toi sur des questions non guidées pendant l'année.`]]
], q: {
  1: R`Question de cours : pas de long développement. Écris l'équation sans second membre, avec la pulsation propre donnée par l'énoncé.`,
  2: R`Le jury attend des énergies <b>moyennes</b>. Explique le lien entre $(\Delta x)^2$ et $\langle x^2\rangle$.`,
  3: R`Garde les notations de l'énoncé : $K_1$ et $K_2$ s'écrivent avec la masse $\mu$.`,
  4: [R`L'inégalité de Heisenberg doit être connue.`, R`Plusieurs méthodes sont acceptées. Le résultat doit ensuite être commenté.`],
  5: R`Question bien réussie. Écris le système d'équations en détail.`,
  6: R`La partie temporelle de la fonction d'onde et l'équation de Schrödinger indépendante du temps sont mal connues. Attention : ici le potentiel n'est pas nul.`,
  7: R`Plusieurs lignes de calcul à mener avec soin. Après le changement de variable, vérifie l'homogénéité.`,
  8: R`Oubli fréquent : la relation entre $\varepsilon$ et $n$ est trouvée, mais les énergies de vibration ne sont pas écrites.`,
  10: [R`Prends le temps de comprendre le lien entre une transition et une raie du spectre. Peu de candidats l'ont fait.`, R`Un intervalle s'écrit avec son unité.`],
  12: R`Peu d'arguments convaincants dans les copies. Il faut relier l'absence de raie aux transitions possibles.`,
  15: R`La divergence d'un champ de vecteurs est un <b>scalaire</b>. Son rotationnel est un <b>vecteur</b>. Les flèches doivent être cohérentes.`,
  16: R`Même remarque : écris bien un vecteur là où il y a un vecteur.`,
  18: [R`Une relation de passage est vectorielle. Dis quels sont les deux milieux et leurs propriétés, puis projette.`, R`La charge surfacique d'un conducteur parfait n'est pas nulle a priori.`],
  19: R`L'entier est un entier naturel <b>non nul</b>. L'énoncé le précise.`,
  20: R`Cette relation traduit la conservation de l'énergie. Il faut le dire.`,
  21: R`Attention aux signes dans cette question et les deux suivantes.`,
  22: R`La relation de passage sur le miroir $M_2$ est nécessaire.`,
  23: R`Donne le résultat avec les grandeurs imposées par l'énoncé.`,
  24: R`Le jury récompense ceux qui mènent le calcul jusqu'au bout avec rigueur.`,
  25: R`Compare les ordres de grandeur des termes. C'est ce qui justifie l'allure de la courbe demandée ensuite.`,
  26: [R`Un graphique a des axes nommés et des valeurs remarquables.`, R`Seules les valeurs positives de $kL$ comptent ici.`],
  28: R`Le calcul part de la demi-largeur à mi-hauteur.`,
  29: R`L'énoncé demande un avantage en <b>interférométrie</b>. Un avantage général ne répond pas à la question.`,
  30: R`Une vitesse de réaction est définie positive.`,
  31: R`Explique chaque signe : l'espèce est-elle réactif ou produit ?`,
  34: R`Rappelle qu'en régime stationnaire les dérivées par rapport au temps sont nulles.`,
  36: R`On se place du point de vue de <b>l'onde laser</b>, pas de la matière.`,
  37: R`Question très valorisée. Chaque terme du bilan doit être justifié, avec une rédaction soignée.`,
  39: [R`En régime permanent, la dérivée partielle devient une dérivée droite.`, R`Remets ta solution dans l'équation : tu évites les erreurs de signe.`],
  40: R`Il s'agit de relier deux résultats du sujet et de dire s'ils sont cohérents.`,
  41: R`Relie la couleur observée du colorant à celle de son maximum d'absorption.`,
  42: R`Le résultat est donné : beaucoup l'ont « justifié » par des arguments faux. Il faut reprendre les fréquences propres de la cavité et y introduire l'indice $n$.`,
  43: R`Il suffit d'une lecture du graphique et du résultat de la question 42.`,
  44: R`Le lien entre $\Delta\nu_c$ et $\Delta\lambda_c$ doit être établi avec rigueur.`,
  45: R`Réponse attendue : l'indice optique du colorant. Le jury a aussi accepté une grandeur directement liée, comme la vitesse de l'onde dans le milieu.`,
  46: R`Question ouverte presque jamais abordée, car elle est la dernière. Une réponse partielle mais argumentée rapporte des points.`
}});

/* ---------- Physique-chimie 2 ---------- */
LEMME.jury("centrale26-pc2-pa", { src: SRC, gen: [
  ["Les résultats", [R`Réussite moyenne : environ $30\,\%$. Les meilleures copies dépassent $80\,\%$.`]],
  ["La chimie", [R`C'est la partie où il y a le plus d'erreurs, alors qu'elle n'est pas difficile. Certains l'ont mal préparée.`]],
  ["La thermique", [R`Les bases sont bien connues. Les difficultés viennent quand la situation est moins familière.`, R`Peu de candidats vont de la mise en équation jusqu'à l'exploitation des mesures.`]],
  ["Les questions sur les mesures", [R`Elles font peur, mais elles sont très bien payées, même si la réponse est incomplète.`, R`Entraîne-toi à lire une courbe expérimentale pendant l'année.`]]
], q: {
  1: R`La règle de l'octet est impérative pour l'azote et pour l'oxygène.`,
  3: R`La dismutation est souvent connue, mais l'équation bilan est mal écrite. Pars des deux demi-équations redox.`,
  13: R`Le jury attend une démonstration claire, qui part du <b>premier principe</b>. Présente bien le système, la durée et chaque terme du bilan.`,
  19: R`La question qui a bloqué le plus de candidats. L'idée : en régime stationnaire et sans source, le flux thermique se conserve.`,
  21: R`Question subtile : le flux est discontinu en $x=0$. Le jury félicite ceux qui l'ont réussie.`,
  22: R`Même difficulté : le flux qui arrive en $x=0$ se partage. Il ne passe pas tout entier dans le filament.`,
  28: [R`Les courbes permettent de vérifier des résultats déjà trouvés et de prendre des points facilement. Prends quelques minutes pour les lire.`, R`Les étapes du raisonnement sont récompensées, même si le calcul n'est pas fini.`, R`Le rapport écrit « question 22 » pour ces remarques, mais il parle de courbes expérimentales : dans le sujet, c'est cette question.`],
  41: R`Peu de candidats arrivent à cette analyse des mesures. Elle est bien payée, même incomplète.`,
  42: R`Même remarque : une réponse partielle est récompensée.`,
  43: R`Souvent bien traitée. Le jury vérifie que tu as compris le rôle de l'impédance d'entrée du voltmètre : aucun courant n'y passe.`
}});

/* ---------- Sciences industrielles ---------- */
const SII = [
  ["Justifier", [R`Une réponse sans argument ne compte pas, même si elle est juste.`, R`Écris la démarche dans l'ordre. Annonce les hypothèses et justifie-les.`]],
  ["Les résultats", [R`Un résultat littéral est simplifié et écrit avec les paramètres demandés.`, R`Pour une application numérique, écris d'abord les valeurs dans la formule, puis le résultat.`, R`Un résultat sans unité, ou avec une mauvaise unité, est compté faux. Utilise les unités du Système international.`]],
  ["Valider une exigence", [R`Quatre étapes obligatoires : nommer l'exigence et sa valeur attendue ; donner la valeur obtenue ; comparer ; conclure.`, R`S'il en manque une, la réponse n'est pas valorisée.`]],
  ["La copie", [R`Réponses dans l'ordre, numéros visibles, résultats mis en évidence. Sinon, malus.`, R`Écris à l'encre foncée : la copie est scannée.`, R`Chercher seulement les « points faciles » ne marche pas. Il faut comprendre le problème posé.`]]
];
LEMME.jury("centrale26-si-p1", { src: SRC, gen: SII, q: {
  1: [R`La courbe est en général continue, mais beaucoup oublient que sa <b>pente</b> l'est aussi (pas d'angle).`, R`L'altitude ne descend jamais sous le niveau de départ : la nacelle part du sol.`],
  3: R`Une bonne intuition ne remplace pas une preuve. Énonce le roulement sans glissement, puis utilise la relation entre les vitesses de deux points d'un même solide.`,
  5: R`Notations souvent incomplètes. Écris toujours le point et les deux solides : $\overrightarrow{V}(M,i/j)$.`,
  6: R`Écris la composition des mouvements. Pas de raccourci sans commentaire.`,
  11: R`Certains ne connaissent pas l'énergie cinétique d'un solide en translation ou en rotation autour d'un axe fixe. C'est du cours.`,
  15: R`Des candidats oublient $g$ dans le poids : l'expression n'est plus homogène. Vérifier l'homogénéité permet de corriger l'erreur.`,
  16: [R`Le jury veut l'inventaire <b>complet</b> des puissances. Celles qui sont nulles doivent aussi être écrites.`, R`La puissance du poids peut être nulle pour des raisons différentes selon le mouvement : translation, ou rotation autour d'un axe fixe. Donne la bonne raison pour chaque solide.`],
  17: R`Réponses très inégales selon les copies. Cite les hypothèses une par une.`,
  18: R`Écris le théorème de l'énergie cinétique en entier, même si la puissance intérieure est nulle.`,
  20: R`La comparaison est bien faite. C'est la remise en cause de l'hypothèse qui est mal justifiée. L'énoncé demande de rester dans le tableau 3.`,
  21: R`Le calcul de $H_1(p)$ est réussi. La condition de stabilité est mal connue ou mal écrite. Ne récite pas une phrase du cours : applique-la à cette fonction de transfert.`,
  23: R`Les erreurs viennent du manque de rigueur au moment de l'identification.`,
  25: [R`Le théorème de la valeur finale ne s'applique que si le système est stable. C'est trop rarement dit.`, R`Écris les expressions dans le domaine de Laplace de l'entrée et des fonctions de transfert.`],
  26: [R`Ne confonds pas un pôle et une constante de temps : le pôle vaut $-\dfrac1T$. Attention au signe.`, R`Une constante de temps a une unité, la seconde. Beaucoup l'oublient.`],
  27: R`Il suffit de lire les courbes données. Un long calcul fait perdre du temps.`,
  28: R`Même remarque qu'à la question 25 : avant d'utiliser le théorème de la valeur finale, dis que le système est stable.`,
  29: [R`La figure 9 est un diagramme de Bode en boucle <b>fermée</b>. Beaucoup l'ont lue comme une boucle ouverte. Certains confondent aussi résonance et dépassement.`, R`Quatre étapes pour chaque performance : exigence et valeur attendue, valeur obtenue, comparaison, conclusion.`],
  30: R`Mêmes quatre étapes : s'il en manque une, la conclusion n'est pas valorisée.`,
  31: R`Le jury attend la conservation de l'énergie (cinétique et potentielle). Beaucoup confondent énergie et puissance.`,
  32: R`Les rendements sont donnés. La difficulté est de lire les bonnes valeurs sur les courbes.`,
  33: R`Précise les hypothèses simplificatrices avant de chiffrer le gain d'énergie. Les bonnes copies concluent avec un argument.`
}});
LEMME.jury("centrale25-si-p1", { src: R`Le rapport fourni est celui de la session 2026, qui portait sur un autre sujet (la tour i&#8288;360). Il ne commente donc pas ces questions. Voici ses conseils généraux pour l'épreuve de sciences industrielles, reformulés : ils valent aussi pour ce sujet.`, gen: SII.concat([
  ["Les erreurs qui reviennent", [R`Dans un théorème de dynamique ou d'énergie, l'inventaire des actions doit être complet, même quand certaines sont nulles.`, R`Le théorème de la valeur finale demande un système stable. Il faut le dire.`, R`Ne confonds pas pôle et constante de temps, ni boucle ouverte et boucle fermée.`]]]) });

/* ---------- Anglais ---------- */
LEMME.jury("centrale26-en-p1", { src: SRC, gen: [
  ["Ce que le jury note", [R`Cinq critères : la problématique, la restitution des idées, la synthèse, la richesse de la langue, la correction de la langue.`]],
  ["Les erreurs les plus fréquentes", [R`La photo est à peine citée. Or c'est la photo d'un portrait <b>en train d'être peint</b>, et ce portrait est exposé à Londres, pas à Washington.`, R`Tout est ramené à Trump et aux États-Unis, alors que le thème est le rôle des musées nationaux.`, R`Le candidat prend parti, pour ou contre l'art « woke ». Une synthèse ne prend jamais parti.`, R`Un plan tout fait, avec une troisième partie sur les « solutions ».`]],
  ["Ce qui est valorisé", [R`Distinguer censure et autocensure à propos d'Amy Sherald.`, R`Voir que la statue de la Liberté était déjà critiquée en 1886.`, R`Remarquer que cacher une œuvre peut la rendre plus visible.`]],
  ["Le nombre de mots", [R`Il est obligatoire. Un nom d'auteur ou de journal compte pour un seul mot.`, R`Un oubli ou une triche est pénalisé.`]]
], q: {
  1: [R`Repère qui parle : Kim Sajet est interviewée, elle n'est pas l'auteur de l'article.`, R`Le texte de Roger Kimball est un article d'opinion, clairement favorable à Trump. Il faut le dire.`],
  2: R`Une seule lecture ne suffit pas. Il faut du temps pour trouver les liens entre les documents, surtout avec la photo.`,
  3: [R`Le titre est obligatoire, précis et informatif. Pas de jeu de mots du type « Make Culture Great Again ».`, R`Ne pose pas la même question dans le titre et dans la problématique.`, R`Pas de question fermée, pas de <i>should</i>, pas deux questions enchaînées.`],
  4: [R`Prends l'accroche dans le dossier : la phrase de Picasso ou le décret de Trump. Un fait extérieur, comme le Met Gala, éloigne du sujet.`, R`Pas de « document 1 » ni de « the 2025 article ». Ton lecteur n'a pas le dossier.`, R`Ne recopie pas les titres des articles. Présente les documents avant de poser la question.`, R`N'annonce pas le plan : cela coûte des mots et crée des répétitions.`],
  5: [R`Chaque partie croise les documents. Une suite de résumés est la marque des copies les plus faibles.`, R`Tous les documents doivent revenir régulièrement, la photo aussi. Souligne les sources au brouillon pour vérifier.`, R`En lisant la question puis la première phrase de chaque partie, on doit comprendre toute la logique.`],
  6: [R`La conclusion n'est pas obligatoire. Elle ne doit apporter ni avis personnel, ni nouvelle question.`, R`Saute des lignes entre les parties. La copie doit être propre et lisible.`],
  8: [R`Les questions sont souvent mal construites, dès la problématique. C'est très visible.`, R`Trop de citations, surtout sans guillemets : le jury sanctionne. Reformule.`, R`<i>Although</i> ne s'emploie pas comme <i>however</i>.`, R`Un mot comme <i>furthermore</i> ne crée pas un lien logique à lui seul.`]
}});
})();
