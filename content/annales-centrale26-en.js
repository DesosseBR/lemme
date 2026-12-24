/* Annales · Centrale-Supélec 2026, Langues (anglais) : synthèse de documents. Consigne transcrite, documents résumés (textes complets dans le sujet PDF) ; méthode et synthèse rédigées pour Lemme. */
(() => {
const R = String.raw;
const P = { subj: "annales", year: "mp", chap: 78, kind: "probleme", side: true };
const S = (t, h, b, rappels) => ({ t, h, b, rappels });
const TAB = (h, r) => `<div style="overflow-x:auto"><table class="vals"><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>${r.map(l => `<tr>${l.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>`;

LEMME.rappels({
  "en-cs-format": { t: "L'épreuve d'anglais Centrale-Supélec", b: R`<ul><li>4 heures, sans dictionnaire.</li><li>Une seule question : une synthèse en anglais de $500$ mots, $\pm10\,\%$ (de $450$ à $550$ mots).</li><li>Un titre est obligatoire. Il compte dans le nombre de mots.</li><li>Le nombre de mots s'écrit à la fin.</li></ul>` },
  "en-cs-synthese": { t: "Méthode : synthèse de documents", b: R`<ul><li>Écrire pour un lecteur qui n'a pas lu le dossier.</li><li>Rendre les idées des documents, sans donner son avis.</li><li>Croiser les documents dans chaque partie. Ne pas les résumer l'un après l'autre.</li><li>Reformuler. Très peu de citations.</li><li>Utiliser tous les documents, plusieurs fois.</li></ul>` }
});

const PDF = `<a href="pdf/sujet-centrale-2026-mp-anglais.pdf" target="_blank" rel="noopener">sujet en PDF</a>`;
const E = R`<p class="pl-pre"><b>Synthèse de documents.</b> Rédiger en anglais et en 500 mots une synthèse des documents proposés, qui devra obligatoirement comporter un titre. Indiquer avec précision, à la fin du travail, le nombre de mots utilisés (titre inclus), un écart de 10 % en plus ou en moins sera accepté.</p>
<p>L'ordre des documents est arbitraire. L'usage de tout système électronique ou informatique est interdit.</p>
<p>Le dossier comporte quatre documents. Voici un résumé de chacun. Lis d'abord les textes complets dans le ` + PDF + R` (pages 1 à 4).</p>
<p><b>Document 1. Photographie de David Dawson, 2001</b> (National Portrait Gallery, Londres)</p>
<p>Le peintre Lucian Freud est de dos, une palette à la main. Il termine un portrait de la reine Elizabeth II. La toile est toute petite. À droite, la reine est assise et pose pour lui, avec sa couronne. Sur la toile, on voit seulement un visage dur et sombre.</p>
<p><b>Document 2. David Smith, <i>The Guardian</i>, 31 décembre 2024</b></p>
<p>L'article fait parler Kim Sajet, directrice de la National Portrait Gallery de Washington, un musée du Smithsonian. Pour elle, un portrait n'est jamais neutre : il dépend du modèle, de l'artiste, de celui qui paie et du public. Le musée expose les portraits de tous les présidents. Les textes affichés à côté doivent s'appuyer sur des faits historiques, sans donner d'opinion.</p>
<p><b>Document 3. Kelly Grovier, <i>BBC.com</i>, 1<sup>er</sup> août 2025</b></p>
<p>La peintre Amy Sherald a représenté la statue de la Liberté en femme noire et transgenre. Un décret de Donald Trump menace les financements des musées qui « divisent » les Américains. Les organisateurs hésitent à montrer le tableau, et l'artiste annule son exposition. L'auteur rappelle que la statue était déjà critiquée en 1886, par les suffragettes et par les conservateurs.</p>
<p><b>Document 4. Roger Kimball, <i>The Spectator</i>, 13 août 2025</b></p>
<p>C'est un texte d'opinion. L'auteur approuve le décret et le contrôle des musées du Smithsonian. Selon lui, ces musées ont été pris par une idéologie « woke ». Ils doivent revenir à leur mission de 1846, diffuser des connaissances utiles, et montrer ce qui unit les Américains.</p>`;

const INTRO = R`<p>“Art is a lie that makes us realise truth”: Picasso's paradox, recalled in <i>The Guardian</i>, has taken a political turn in the United States, where President Trump has ordered national museums to restore “truth” to American history. This corpus comprises a photograph by David Dawson showing Lucian Freud painting Elizabeth II, a <i>Guardian</i> feature on Kim Sajet, head of the National Portrait Gallery in Washington, a BBC article by Kelly Grovier on a contested version of the Statue of Liberty, and an opinion piece in <i>The Spectator</i> by Roger Kimball, a firm supporter of Trump. To what extent can national museums present a shared history when the symbols they display remain open to interpretation?</p>`;
const P1 = R`<p>Images of power are never neutral records of reality. Dawson's photograph makes this visible: the Queen poses calmly, whereas the tiny canvas shows a stern face weighed down by the crown. Sajet explains this gap by describing portraits as the joint creation of sitter, artist, patron and public. Even a selfie, she adds, is staged. Grovier extends the idea to monuments, since the Statue of Liberty blends Roman, Greek and Egyptian figures and has therefore never had a single meaning. A portrait or a statue thus says as much about its makers as about its subject. Kimball, by contrast, believes that objective facts exist and that ideology has distorted them.</p>`;
const P2 = R`<p>Because these symbols belong to the whole nation, museums become the place where rival stories collide. Sajet aims for balance: her team examines every complaint, and labels must rest on historical evidence, although she admits that all portraits have an agenda. The painter Amy Sherald openly challenges tradition, as Freud did with his unflattering Queen: by portraying Liberty as a black transgender woman, she makes room for people whom she considers ignored. Kimball sees such works as divisive and wants the Smithsonian to return to its founding mission of 1846, spreading useful knowledge, by celebrating what unites Americans ahead of their country's 250th anniversary. Yet the quarrel is hardly new. Grovier recalls that suffragettes and conservatives alike attacked the statue as early as 1886.</p>`;
const P3 = R`<p>Political leaders can put pressure on museums, but they cannot dictate what symbols mean. Kimball welcomes the official review of exhibitions, which covers labels, websites and the work of curators, convinced that reforming society requires taking control of its cultural institutions. As Grovier shows, this pressure also works indirectly: Sherald's painting was never formally banned, but the organisers feared for their funding and hesitated, so the artist cancelled her show and denounced a culture of censorship. The result was paradoxical, as hiding the work only made it more famous. Dawson's picture hints at the same limit: even a monarch who agrees to pose does not hold the brush. The last word, Sajet suggests, belongs to the audience, whose views never stop changing.</p>`;
const TITRE = "National museums and the impossible neutrality of cultural symbols";
const mots = h => h.replace(/<[^>]+>/g, "").trim().split(/\s+/).length;
const NB = mots(TITRE) + [INTRO, P1, P2, P3].reduce((a, x) => a + mots(x), 0);

LEMME.exercises([
{ id: "centrale26-en-p1", ...P, level: 3, time: "4 heures",
  title: "Synthèse : art, musées nationaux et pouvoir",
  enonce: E,
  decode: { donnees: [R`Une photo et trois articles. Un seul texte est clairement une opinion : celui de Roger Kimball.`, R`Le thème commun : qui décide de ce que montrent les musées nationaux ?`], but: R`Une synthèse de $450$ à $550$ mots, avec un titre, sans avis personnel.`, cles: {} },
  steps: [
    S("Lire chaque document", R`<p>Pour chaque document, pose trois questions : qui parle ? quel type de document ? quel point de vue ?</p>`, TAB(["Document", "Nature", "Point de vue", "Idée principale"], [
      ["David Dawson, 2001", "<i>a photograph</i>", "Celui du photographe. Il montre deux regards : celui du peintre et le sien.", "Un portrait n'est pas une copie de la réalité."],
      ["David Smith, <i>The Guardian</i>", "<i>a feature</i>, avec une interview", "Kim Sajet cherche la neutralité. Elle reconnaît que c'est difficile.", "Un portrait se fabrique à quatre : modèle, artiste, commanditaire, public."],
      ["Kelly Grovier, <i>BBC.com</i>", "<i>an analysis</i>", "Plutôt favorable à l'artiste.", "Le sens d'un symbole n'est jamais fixé, et on ne peut pas le contrôler."],
      ["Roger Kimball, <i>The Spectator</i>", "<i>an opinion piece</i>", "Très favorable à Trump.", "Il faut reprendre le contrôle des musées pour unir le pays."]
    ]) + R`<p><b>La photo.</b> Décris-la précisément. Le visage de la reine est calme, celui du tableau est dur. Le photographe montre les deux en même temps. Ce décalage sert dans toute la synthèse.</p>`, ["en-cs-format"]),
    S("Relier les documents", R`<p>Cherche des idées qui apparaissent dans au moins deux documents.</p>`, R`<p>Fais un tableau au brouillon : une ligne par idée, une colonne par document. Chaque ligne deviendra une partie.</p>` + TAB(["Idée", "Photo", "Guardian", "BBC", "Spectator"], [
      ["Une image de pouvoir n'est pas neutre", "La reine et son portrait ne se ressemblent pas", "Quatre personnes fabriquent un portrait", "La statue mélange plusieurs déesses et dieux", "Désaccord : il y a des faits objectifs"],
      ["Chacun veut raconter l'histoire du pays", "Un portrait peu flatteur, exposé dans un musée national", "Le musée cherche l'équilibre", "Amy Sherald change un symbole ; déjà des critiques en 1886", "Revenir à la mission de 1846"],
      ["Le pouvoir agit sur les musées, mais ne contrôle pas le sens", "La reine ne choisit pas le résultat", "Le public change sans arrêt d'avis", "Œuvre cachée, donc plus visible", "Contrôle officiel des expositions"]
    ]) + R`<p><b>Deux idées plus fines</b>, que peu de copies trouvent :</p><ul><li>Le tableau d'Amy Sherald n'a pas été interdit. Les organisateurs ont eu peur, puis l'artiste a annulé. C'est de l'<b>autocensure</b>.</li><li>Les disputes sur la statue de la Liberté existaient déjà en 1886. Le problème n'est donc pas né avec Trump.</li></ul>`, ["en-cs-synthese"]),
    S("Le titre et la problématique", R`<p>Le titre dit le thème. La problématique pose une question ouverte qui concerne les quatre documents.</p>`, R`<p><b>Le titre.</b> Un groupe de mots simple, avec les mots importants du dossier.</p><div class="sbox" style="background:var(--bg-2);border-color:var(--line)"><p style="margin:0"><i>` + TITRE + R`</i></p></div><p>Il annonce le lieu (les musées nationaux), l'objet (les symboles culturels) et le problème (la neutralité est impossible).</p><p><b>La problématique.</b></p><div class="sbox" style="background:var(--bg-2);border-color:var(--line)"><p style="margin:0"><i>To what extent can national museums present a shared history when the symbols they display remain open to interpretation?</i></p></div><p>Vérifie quatre points :</p><ul><li>la question est ouverte : on ne peut pas répondre par oui ou par non ;</li><li>elle ne contient pas <i>should</i> ni <i>must</i> ;</li><li>elle concerne les quatre documents, et pas seulement les États-Unis ;</li><li>elle ne répète pas le titre.</li></ul>`),
    S("L'introduction", R`<p>Quatre temps : une accroche prise dans le dossier, les documents, leur lien, la question.</p>`, `<div class="sbox" style="background:var(--bg-2);border-color:var(--line)">${INTRO.replace("<p>", '<p style="margin:0">')}</div>` + R`<p><b>Comment elle est construite :</b></p><ul><li><b>Accroche</b> : la phrase de Picasso, citée dans <i>The Guardian</i>, puis le décret de Trump. Les deux viennent du dossier.</li><li><b>Documents</b> : chacun est présenté par sa nature et son auteur. Le point de vue de Kimball est annoncé tout de suite.</li><li><b>Personne interviewée</b> : on dit qui est Kim Sajet, car le lecteur ne la connaît pas.</li><li><b>Question</b> : elle vient après les documents. Le plan n'est pas annoncé.</li></ul>`),
    S("Le plan et les phrases d'ouverture", R`<p>La première phrase de chaque partie doit répondre un peu à la question.</p>`, R`<p>On lit la problématique, puis les trois premières phrases. On doit comprendre toute la réponse :</p><ol><li><i>Images of power are never neutral records of reality.</i><br>Les images sont fabriquées.</li><li><i>Because these symbols belong to the whole nation, museums become the place where rival stories collide.</i><br>Donc chacun veut raconter l'histoire du pays.</li><li><i>Political leaders can put pressure on museums, but they cannot dictate what symbols mean.</i><br>Donc le pouvoir agit, mais il ne contrôle pas tout.</li></ol><p>Chaque partie a besoin de la précédente. C'est cela, la logique du plan.</p><p><b>À éviter</b> : causes, conséquences, solutions. Ce plan va avec tous les sujets, donc il ne dit rien de celui-ci. Ici, aucun document ne propose de « solution ».</p>`, ["en-cs-synthese"]),
    S(`La synthèse complète (${NB} mots)`, R`<p>Un paragraphe par partie, et les quatre documents dans chaque partie.</p>`, `<div class="sbox" style="background:var(--bg-2);border-color:var(--line)"><p style="margin:0 0 14px;text-align:center"><b>${TITRE}</b></p>${INTRO}${P1}${P2}${P3}<p style="margin:10px 0 0;text-align:right"><b>${NB} words</b></p></div>` + R`<p><b>Le compte.</b> On compte ici chaque mot séparé par un espace, titre compris. Le total est entre $450$ et $550$ : c'est bon. Le jury accepte aussi de compter un nom d'auteur ou de journal comme un seul mot.</p>`),
    S("Pourquoi cette synthèse répond aux attentes", R`<p>Relis ta copie avec cette liste.</p>`, TAB(["À vérifier", "Dans la synthèse"], [
      ["Tous les documents dans chaque partie", "La photo revient trois fois : le visage, le portrait peu flatteur, la reine qui ne tient pas le pinceau."],
      ["Les documents sont croisés", "<i>Sajet explains this gap…</i>, <i>Grovier extends the idea…</i>, <i>Kimball, by contrast…</i>"],
      ["Aucun avis personnel", "Chaque idée est rattachée à quelqu'un : <i>Kimball sees…</i>, <i>Sajet admits…</i>"],
      ["Pas de « document 1 »", "On cite l'auteur ou le journal."],
      ["Des idées fines", "<i>was never formally banned</i> (autocensure), <i>as early as 1886</i>, <i>hiding the work only made it more famous</i>"],
      ["Une fin sans avis ni nouvelle question", "La dernière phrase est encore rattachée à une source : <i>Sajet suggests</i>."]
    ])),
    S("Le vocabulaire et les fautes à éviter", R`<p>Les fautes les plus chères sont les plus simples : questions, accords, articles.</p>`, R`<p><b>Mots utiles pour ce dossier</b></p>` + TAB(["Français", "Anglais"], [
      ["un ensemble de documents", "<i>a corpus</i>, <i>a set of documents</i> (pas <i>a dossier</i>)"],
      ["un article d'opinion, un reportage", "<i>an opinion piece</i> ou <i>an op-ed</i>, <i>a feature</i>"],
      ["une photo, un photographe, la photographie", "<i>a photograph</i>, <i>a photographer</i>, <i>photography</i>"],
      ["le modèle, le commanditaire", "<i>the sitter</i>, <i>the patron</i>"],
      ["un décret", "<i>an executive order</i>"],
      ["un conservateur de musée", "<i>a curator</i>"],
      ["l'autocensure", "<i>self-censorship</i>"],
      ["être ouvert à l'interprétation", "<i>to be open to interpretation</i>"]
    ]) + R`<p><b>Fautes fréquentes</b></p>` + TAB(["Faux", "Juste", "Pourquoi"], [
      ["<i>In what extent</i> art is political?", "<i>To what extent</i> is art political?", "Préposition <i>to</i>, et inversion dans une question directe."],
      ["<i>politicals</i> views", "<i>political</i> views", "Un adjectif ne prend jamais de <i>s</i>."],
      ["<i>The art</i> is powerful", "<i>Art</i> is powerful", "Pas d'article pour une idée générale."],
      ["<i>much</i> portraits", "<i>many</i> portraits", "<i>Many</i> avec un nom que l'on peut compter."],
      ["an article <i>wrote</i> by", "an article <i>written</i> by", "<i>write, wrote, written</i>"],
      ["the statue, <i>who</i> was offered", "the statue, <i>which</i> was offered", "<i>Which</i> pour une chose, <i>who</i> pour une personne."],
      ["she must <i>trying</i>", "she must <i>try</i>", "Après un modal, la base verbale."],
      ["<i>Although,</i> he agrees.", "<i>However,</i> he agrees.", "<i>Although</i> relie deux morceaux d'une même phrase."]
    ]))
  ],
  piege: R`Faire une synthèse sur Trump. Le dossier parle des musées nationaux et de leurs symboles. La photo montre un portrait exposé à Londres : elle est là pour le rappeler.`,
  methode: R`Synthèse : lire deux fois, faire le tableau des idées croisées, écrire la question, puis une phrase d'ouverture par partie. On rédige seulement après. On garde 20 minutes pour compter les mots et relire.`
}
]);
if (NB < 450 || NB > 550) throw new Error("synthèse : " + NB + " mots");
})();
