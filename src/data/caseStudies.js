// ============================================================
//  Études de cas — SOURCE UNIQUE
// ============================================================
// Chaque étude de cas est décrite ici, dans un seul objet. La page
// /realisations/<slug> est GÉNÉRÉE à partir de ces données au build
// (voir src/case-study/generate.js + render.js). Pour AJOUTER UNE ÉTUDE :
// copier un bloc ci-dessous, changer les valeurs, mettre les images dans
// public/img/realisations/<slug>/, puis `git push`. Rien d'autre à toucher
// (la page, l'entrée du sitemap avec sa date et les liens « autres réalisations » se font
// tout seuls).
//
// Champs d'une entrée :
//   slug        : identifiant d'URL (/realisations/<slug>).
//   seo         : { title, description, ogImage, canonical }.
//   breadcrumb  : libellé de la page dans le fil d'Ariane.
//   cat         : catégorie affichée sur la carte de la page /realisations.
//   h1, intro   : titre principal + accroche.
//   hero        : { src, alt, width, height } (image principale).
//   facts[]     : { label, value } (repères).
//   live        : { url, label } (lien « voir le site en ligne »), optionnel.
//   sections[]  : blocs dans l'ordre d'affichage. type =
//                 "text"    → { heading, paragraphs[] }
//                 "cards"   → { heading, intro?, cards: [{ title, text }] }
//                 "gallery" → { images: [{ src, alt, width, height, full? }] }
//                 "quote"   → { heading, quote, author }
//                 "faq"     → { heading, label, items: [{ q, a }] }
//   cta         : { heading, text } (bloc d'appel final).
//
// Mise en page éditoriale (layout: "editorial", toutes les études de cas) :
//   kicker      : petite ligne au-dessus du titre.
//   hero.video  : film en tête à la place de l'image (+ poster, videoAlt).
//   sections[]  : "brief"   → { panels: [{ title, paragraphs | list + note | figures }],
//                               link?, images[] } (panneau collant + mosaïque)
//                 "chapter" → { num, label, heading, paragraphs[], images? (half: true = demi-largeur), palette?,
//                               tone?: "ink" | "blue" } (chapitre numéroté)
//                 "stats"   → { items: [{ value, label }] } (faits vérifiables seulement)
//   images      : { src, alt, width, height, full? | narrow?, video?, caption? }

export const caseStudies = [
  {
    slug: "duova",
    layout: "editorial",
    seo: {
      title: "Duova : nom, identité, interface et code d'un logiciel | Diurn Studio",
      description: "Duova, l'espace client des studios créatifs : le nom, le logo, la palette, l'interface, les films et le code, conçus et développés par Diurn Studio à Nice.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-duova.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/duova",
    },
    breadcrumb: "Duova",
    cat: "Projet du studio · Marque et logiciel",
    kicker: "Projet du studio · 2026",
    h1: "Duova : une marque et un logiciel, du nom jusqu'au code",
    intro: "Un projet de création se perd vite entre les mails, les WeTransfer et les messages&nbsp;: le client ne sait plus quoi valider, le studio ne sait plus ce qui a été dit. Duova rassemble tout dans un seul lien&nbsp;: c'est l'espace client des studios et agences créatives, où le client valide les pistes, signe le devis et suit chaque étape. C'est un projet de Diurn Studio, dont j'ai tout conçu&nbsp;: le nom, l'identité, l'interface, les films et le code.",
    hero: {
      src: "/img/realisations/duova/logo.webp",
      alt: "Le logo Duova, deux strates crème et le nom en minuscules, sur le bleu roi",
      width: 1800,
      height: 1125,
      video: "/img/realisations/duova/film-avion.mp4",
      poster: "/img/realisations/duova/film-avion-poster.webp",
      videoAlt: "Film d'animation : le logo Duova devient un ordinateur puis un dossier, les feuilles se plient en avion de papier qui revient se poser en logo sur le bleu roi",
    },
    facts: [
      { label: "Projet", value: "Duova, projet du studio" },
      { label: "Secteur", value: "Logiciel pour studios créatifs" },
      { label: "Prestations", value: "Nom · Identité · Interface · Développement · Films" },
      { label: "Période", value: "Septembre à novembre 2026" },
    ],
    live: { url: "https://duova.fr", label: "Voir duova.fr" },
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Un projet de création vit partout à la fois&nbsp;: les mails, les WeTransfer, les PDF annotés, les messages. Le client ne sait plus quoi valider, le studio ne sait plus ce qui a été dit.",
              "Duova rassemble tout dans un seul lien. Le studio propose, le client valide, pièce par pièce, et chacun voit où en est le projet.",
              "Il fallait une marque calme et nette, qui inspire confiance à un client qui n'est pas du métier, et un outil qui se prend en main sans mode d'emploi.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: [
              "Nom",
              "Positionnement",
              "Identité visuelle",
              "Direction artistique",
              "Design d'interface",
              "Développement",
              "Films d'animation",
              "Rédaction",
            ],
            note: "Tout, du nom au code, par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "11 jours", label: "entre la première ligne de code et la mise en ligne" },
              { value: "4 logos", label: "dessinés avant de trouver le bon" },
              { value: "8 sections", label: "dans chaque projet, de l'Univers au devis" },
              { value: "0 compte", label: "à créer pour le client : un lien suffit" },
            ],
          },
        ],
        link: { url: "https://duova.fr", label: "Voir duova.fr" },
        images: [
          { src: "/img/realisations/duova/logo.webp", alt: "Le logo Duova en crème sur le bleu roi", width: 1800, height: 1125, full: true },
          {
            src: "/img/realisations/duova/dash.webp",
            alt: "Le tableau de bord de Duova sur ordinateur : la semaine, l'avancement des projets et ce qui attend le studio",
            width: 1800,
            height: 1181,
            full: true,
          },
          {
            src: "/img/realisations/duova/phones2.webp",
            alt: "La discussion du projet, les fichiers à valider et le tableau de bord du studio sur téléphone",
            width: 1800,
            height: 1238,
            full: true,
          },
        ],
      },
      {
        type: "chapter",
        id: "constat",
        num: "01",
        label: "Le constat",
        heading: "Un projet client vit dans dix endroits à la fois.",
        paragraphs: [
          "Un studio envoie une piste de logo par mail, la version corrigée par WeTransfer, le devis en PDF, et le client répond par message. Trois semaines plus tard, personne ne sait quelle version a été validée.",
          "Les outils existants sont pensés pour les équipes, pas pour le client&nbsp;: il faut créer un compte, apprendre une interface, chercher le bon bouton. Pour un commerçant ou une cheffe, c'est déjà trop.",
          "Le cahier des charges tenait en une phrase&nbsp;: un lien par client, et tout ce qui le concerne au même endroit.",
        ],
        images: [
          {
            src: "/img/realisations/duova/constat.webp",
            alt: "Illustration : des mails, des fichiers « final_v7 » et des questions éparpillés",
            width: 1600,
            height: 900,
            full: true,
            caption: "Le point de départ, tel que le raconte le film de présentation.",
          },
        ],
      },
      {
        type: "chapter",
        id: "nom",
        num: "02",
        label: "Le nom",
        heading: "Duo, nova&nbsp;: le studio, son client, et ce qui naît entre les deux.",
        paragraphs: [
          "Le projet s'appelait d'abord Hub. Un mot générique, impossible à protéger et déjà pris par de grandes marques du logiciel.",
          "Duova assemble deux mots&nbsp;: <em>duo</em>, le studio et son client, et <em>nova</em>, ce qui naît de leur travail. Le nom est court, se prononce de la même façon en français et en anglais, et n'existait ni comme marque active ni comme adresse.",
          "Avant de le retenir, j'ai vérifié la base des marques de l'INPI et la disponibilité de l'adresse duova.fr.",
        ],
        images: [
          { src: "/img/realisations/duova/nom.webp", alt: "Planche du nom : duo plus nova donne duova", width: 1800, height: 1013, full: true },
        ],
      },
      {
        type: "chapter",
        id: "symbole",
        num: "03",
        label: "Le symbole",
        heading: "Deux bulles de message, une seule lettre.",
        paragraphs: [
          "Le symbole reprend la forme d'une bulle de message. Il écrit le D de Duova, mais aussi le décalage de deux messages dans une conversation sur téléphone&nbsp;: deux bulles, comme le studio qui parle à son client. Quand il s'anime, la strate du haut avance, comme un message qui part.",
          "Redressé, il dessine aussi une porte entrouverte, celle qu'on pousse pour entrer dans le logiciel.",
          "La construction est simple et se redessine à la main&nbsp;: un cercle de rayon r, un espace de r/5 entre les strates, un décalage de r/6. Le symbole vit en une seule couleur, ce qui le garde lisible de l'icône d'application à l'onglet du navigateur.",
          "Il a fallu quatre logos en deux semaines. Les deux premiers reposaient sur deux cercles qui se chevauchent, une image trop courante, déjà utilisée par d'autres marques. Le D en deux a ouvert la bonne piste&nbsp;; les deux strates l'ont simplifiée.",
          "Le symbole sert aussi au motion design&nbsp;: il se transforme en chacune des fonctions du logiciel.",
        ],
        images: [
          {
            src: "/img/realisations/duova/construction.webp",
            alt: "Construction du symbole Duova : un cercle de rayon r, un espace de r sur 5 et un décalage de r sur 6",
            width: 1800,
            height: 1125,
            full: true,
          },
          {
            src: "/img/realisations/duova/evolution.webp",
            alt: "Les quatre logos successifs de Duova, du 24 septembre au 8 octobre 2026",
            width: 1800,
            height: 855,
            full: true,
            caption: "Du 24 septembre au 8 octobre 2026 : le duo, le duo en aplats, le D en deux, puis les deux strates.",
          },
          {
            src: "/img/realisations/duova/icones.webp",
            alt: "L'icône Duova sur fond encre, bleu roi et crème, jusqu'à la taille d'un onglet",
            width: 1800,
            height: 1125,
            full: true,
          },
        ],
      },
      {
        type: "chapter",
        id: "couleurs",
        num: "04",
        label: "Couleurs et typographie",
        heading: "Trois couleurs, une seule famille de caractères.",
        paragraphs: [
          "L'encre, le crème et le bleu roi suffisent&nbsp;: l'encre pour la structure, le crème pour respirer, le bleu roi pour la seule action qui compte sur chaque écran. Le gris pierre ne sert qu'au décor, jamais à un texte, parce qu'il serait trop pâle pour être lu.",
          "La typographie est Archivo, en trois graisses&nbsp;: 600 pour les titres, 500 pour l'interface, 400 pour le texte. Une version condensée porte la promesse de la page d'accueil, et nulle part ailleurs.",
          "Dans l'application, chaque domaine a sa couleur&nbsp;: le bleu pour l'agenda, le vert pour l'avancement, l'orange pour ce qui attend une réponse, le violet pour les finances. On sait où l'on est avant d'avoir lu.",
        ],
        palette: [
          { name: "Encre", hex: "#0E0E0E", role: "Structure, textes", dark: true },
          { name: "Crème", hex: "#F3EBD8", role: "Fond, respiration" },
          { name: "Bleu roi", hex: "#1E3FC8", role: "L'action principale", dark: true },
          { name: "Pierre", hex: "#9A968C", role: "Décor seulement" },
        ],
        images: [
          {
            src: "/img/realisations/duova/typo.webp",
            alt: "Spécimen de la typographie Archivo : Aa, trois graisses et la version condensée",
            width: 1800,
            height: 1125,
            full: true,
          },
        ],
      },
      {
        type: "chapter",
        id: "interface",
        num: "05",
        label: "L'interface",
        heading: "Une action évidente par écran. La puissance se révèle, elle ne s'impose pas.",
        paragraphs: [
          "Chaque écran a un seul bouton principal. Les réglages avancés existent, mais jamais au premier regard. Les mots sont ceux du métier&nbsp;: Univers, Roadmap, Devis, jamais «&nbsp;Module 3&nbsp;» ou «&nbsp;Statut&nbsp;: review&nbsp;».",
          "Le tableau de bord dit au studio ce qui l'attend aujourd'hui. Chaque projet s'ouvre en tuiles&nbsp;: la prochaine action, l'avancement, les pistes de l'Univers, l'agenda, les fichiers. Une piste de logo se commente à l'endroit précis de l'image, comme sur une épreuve.",
          "Rien n'a été laissé vide&nbsp;: un écran sans contenu propose toujours l'action suivante.",
        ],
        images: [
          {
            src: "/img/realisations/duova/dossier.webp",
            alt: "Un projet ouvert en tuiles : prochaine action, avancement, Univers et agenda",
            width: 1800,
            height: 1181,
            full: true,
          },
          {
            src: "/img/realisations/duova/pistes.webp",
            alt: "Trois pistes de logo dans l'Univers créatif, avec leur état : validée, refusée, chez le client",
            width: 1800,
            height: 1215,
          },
          {
            src: "/img/realisations/duova/review.webp",
            alt: "Un commentaire épinglé sur le logo, avec la réponse du studio",
            width: 1800,
            height: 1181,
          },
        ],
      },
      {
        type: "chapter",
        id: "client",
        num: "06",
        label: "Côté client",
        heading: "Rien à installer, aucun compte à créer.",
        paragraphs: [
          "Le client reçoit un lien. Sur un nouvel appareil, il confirme un code reçu par e-mail, puis il retrouve tout son projet. En tête, une seule question&nbsp;: ce qui attend sa réponse, une chose à la fois.",
          "Il n'a que deux réponses à donner&nbsp;: «&nbsp;C'est bon&nbsp;» ou «&nbsp;À revoir&nbsp;». Il signe son devis en ligne, écrit au studio dans la discussion du projet et consulte ses fichiers depuis son téléphone.",
          "Les écrans ont été testés d'abord sur iPhone, à la largeur d'un petit téléphone, puis sur ordinateur.",
        ],
        tone: "blue",
        images: [
          {
            src: "/img/realisations/duova/phones.webp",
            alt: "Trois écrans vus par le client : ce qui attend sa réponse, une piste de logo à valider et le devis",
            width: 1800,
            height: 1238,
            full: true,
          },
        ],
      },
      {
        type: "chapter",
        id: "mouvement",
        num: "07",
        label: "Le mouvement",
        heading: "Deux films, dessinés et animés en code.",
        paragraphs: [
          "La page d'accueil raconte Duova en deux films&nbsp;: l'avion de papier, quinze secondes, et le film de présentation, trente-deux secondes, du désordre des projets à l'espace client.",
          "Les films ne sont pas des vidéos montées&nbsp;: chaque image est calculée dans le navigateur, à partir des formes du logo. Ils restent nets sur tous les écrans et ne pèsent presque rien.",
          "Le même geste revient partout&nbsp;: au chargement, les deux strates s'assemblent&nbsp;; dans l'onglet du navigateur, l'icône fait son entrée.",
        ],
        tone: "ink",
        images: [
          {
            video: "/img/realisations/duova/film-duova.mp4",
            src: "/img/realisations/duova/film-duova-poster.webp",
            alt: "Film de présentation de Duova : des projets éparpillés, balayés par les deux strates du logo, puis l'espace client, la visio, les étapes et les échanges",
            width: 1600,
            height: 900,
            full: true,
          },
        ],
      },
      {
        type: "chapter",
        id: "code",
        num: "08",
        label: "Le code",
        heading: "Dessiné et codé d'une même main.",
        paragraphs: [
          "Duova est une application web qui s'installe comme une application sur iPhone et sur Mac. Elle est hébergée en Europe&nbsp;; les données des studios sont chiffrées et la connexion peut passer par une double authentification.",
          "Elle compte une visio intégrée, la signature électronique des devis, l'envoi des factures sur le réseau officiel de la facture électronique et des relances automatiques. Le résumé des échanges est fait par une intelligence artificielle installée sur le serveur de Duova, sans envoyer les données ailleurs.",
          "Parce que la même personne dessine et code, rien ne se perd entre la maquette et l'écran&nbsp;: les marges, les mots et les animations sont ceux qui ont été dessinés.",
        ],
        images: [
          {
            src: "/img/realisations/duova/landing.webp",
            alt: "La page d'accueil de duova.fr sur ordinateur et sur téléphone",
            width: 1800,
            height: 1181,
            full: true,
          },
        ],
      },
      {
        type: "stats",
        label: "Duova en chiffres",
        items: [
          { value: "11", label: "jours de la première ligne de code à la mise en ligne" },
          { value: "4", label: "logos dessinés avant le bon" },
          { value: "8", label: "sections dans chaque projet" },
          { value: "1", label: "seule personne, du nom au code" },
        ],
      },
      {
        type: "chapter",
        id: "resultat",
        num: "09",
        label: "Le résultat",
        heading: "En ligne, en bêta ouverte, et au service des clients du studio.",
        paragraphs: [
          "Duova est en ligne sur <a href=\"https://duova.fr\" target=\"_blank\" rel=\"noopener\">duova.fr</a> depuis le 26 septembre 2026, en bêta ouverte et gratuite pendant le lancement. N'importe quel studio peut y créer son espace.",
          "Chaque nouveau client de Diurn Studio aura son espace Duova&nbsp;: les pistes à valider, le devis à signer, les étapes du projet, au même endroit.",
          "C'est aussi ce que Duova montre de la méthode du studio&nbsp;: un nom réfléchi, un symbole construit, une palette tenue, et un produit pensé jusqu'au dernier écran.",
        ],
      },
    ],
    related: [
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le studio", title: "Studio de design à Nice", href: "/studio-design-nice" },
      { kicker: "Le service", title: "Création de site internet", href: "/creation-site-internet-nice" },
    ],
    cta: {
      heading: "Votre marque mérite d'être pensée jusqu'au bout ?",
      text: "Le nom, le logo, les couleurs et le site : je les conçois ensemble, comme pour Duova. Parlons de votre projet lors d'un court appel.",
    },
  },
  {
    slug: "diurn-studio",
    layout: "editorial",
    seo: {
      title: "La marque Diurn Studio : le nom, le gypaète et le bleu | Diurn Studio",
      description: "Pourquoi Diurn Studio existe, pourquoi un gypaète, pourquoi ce bleu : l'identité du studio de design à Nice, dessinée et codée par son fondateur, Jérémy Bendenoun.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-diurn-studio-v3.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/diurn-studio",
    },
    breadcrumb: "Diurn Studio",
    cat: "Projet du studio · Identité de marque",
    kicker: "Projet du studio · 2026",
    h1: "Diurn Studio : la marque du studio, du nom jusqu'au bleu",
    intro: "De 2018 à 2026, j'ai travaillé comme graphiste indépendant, en parallèle d'un autre emploi. En lançant Diurn Studio pour en faire mon métier, il fallait une marque à la hauteur de ce que je propose aux autres&nbsp;: une marque qui fait ressentir quelque chose. J'ai tout repris&nbsp;: le nom, l'emblème, la lettre, le bleu et la matière. Voici pourquoi chacun est là.",
    hero: {
      src: "/img/realisations/diurn-studio/hero-v3.webp",
      alt: "Deux cartes de visite en papier coton bleu : le gypaète et Diurn Studio imprimés en crème au recto, les coordonnées au verso",
      width: 1536,
      height: 1024,
    },
    facts: [
      { label: "Projet", value: "Diurn Studio, projet du studio" },
      { label: "Secteur", value: "Studio de design, Nice" },
      { label: "Prestations", value: "Nom · Identité · Direction artistique · Site" },
      { label: "Période", value: "2026" },
    ],
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Pourquoi cette marque existe",
            paragraphs: [
              "Diurn Studio est né d'une envie de créer. Je dessine l'identité d'une marque et je code le site qui la porte, d'une même main&nbsp;: un seul interlocuteur, du premier échange à la mise en ligne.",
              "Je crois qu'une œuvre ne se juge pas à sa beauté, mais à ce qu'elle fait ressentir. Une marque, c'est pareil. La mienne devait le montrer la première.",
              "Elle devait parler de Nice, de mon parcours et de ce que l'art m'a appris, sans rien inventer.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: [
              "Nom",
              "Emblème",
              "Logotype",
              "Couleurs",
              "Typographie",
              "Direction artistique",
              "Site internet",
            ],
            note: "Tout, du nom au code, par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "9 planches", label: "de direction artistique" },
              { value: "5 couleurs", label: "dans la palette, toutes de la même famille" },
              { value: "1 oiseau", label: "le gypaète barbu, rapace des Alpes du Sud" },
              { value: "1 personne", label: "du nom jusqu'au code" },
            ],
          },
        ],
        images: [
          { src: "/img/realisations/diurn-studio/planche-couverture-v4.webp", alt: "Planche de couverture de la direction artistique : le gypaète et le nom Diurn Studio en crème sur le bleu papier", width: 1800, height: 1273, full: true },
          { src: "/img/realisations/diurn-studio/planche-declinaisons-v4.webp", alt: "Les déclinaisons du logo : principale, claire, nuit, horizontale, logo court, emblème seul, nom seul, gravure, avatar et favicon", width: 1800, height: 1273, full: true },
        ],
      },
      {
        type: "chapter",
        id: "pourquoi",
        num: "01",
        label: "Pourquoi",
        heading: "Le geste de l'atelier, l'œil du graphiste, la rigueur du code.",
        paragraphs: [
          "J'ai commencé par la menuiserie, et c'est là que j'ai compris que je voulais créer. Je suis passé par les Beaux-Arts de Toulon et l'École de Condé, à Nice, puis par le code, que j'enseigne aujourd'hui à l'ITECOM.",
          "Diurn Studio réunit ces métiers. Je dessine une marque comme on travaille une pièce à l'établi, je la regarde comme un graphiste, puis je la code moi-même pour que rien ne se perde entre le dessin et l'écran.",
          "Cette marque existe pour une raison simple&nbsp;: aider les marques de la Côte d'Azur à être reconnues, avec une identité qui leur ressemble et un site qui la porte.",
        ],
      },
      {
        type: "chapter",
        id: "nom",
        num: "02",
        label: "Le nom",
        heading: "Diurn&nbsp;: ce qui appartient au jour.",
        paragraphs: [
          "<em>Diurne</em> vient du latin <em>diurnus</em>, «&nbsp;du jour&nbsp;». On le dit des animaux actifs à la lumière, comme les rapaces diurnes.",
          "Le nom est né d'une envie de créer. Son image&nbsp;: le soleil qui éclaire la terre, le moment où la lumière se lève et rend les choses visibles. Diurn éclaire la créativité et fait naître le questionnement.",
          "Diurn est le nom court&nbsp;; Diurn Studio, le nom complet. Un studio qui travaille au grand jour, d'une même main du dessin jusqu'au code.",
        ],
        images: [
          { src: "/img/realisations/diurn-studio/planche-nom-v2.webp", alt: "Planche du nom : Diurn en Hello Paris, la définition de diurne et la course du soleil sur une journée", width: 1800, height: 1273, full: true },
        ],
      },
      {
        type: "chapter",
        id: "embleme",
        num: "03",
        label: "L'emblème",
        heading: "Pourquoi un gypaète.",
        paragraphs: [
          "Parce que c'est un rapace diurne. Le nom et l'oiseau disent la même chose&nbsp;: Diurn appartient au jour.",
          "Parce que c'est un oiseau d'ici. Le gypaète barbu avait disparu des Alpes au début du XXe&nbsp;siècle&nbsp;; un programme international l'y a réintroduit, et le Parc national du Mercantour, au-dessus de Nice, en est un des lieux importants. Un oiseau qui revient et qui dure&nbsp;: c'est ce qu'on attend d'une marque.",
          "Parce qu'il est posé, de profil, et qu'il observe longtemps avant d'agir. C'est la méthode du studio&nbsp;: comprendre la marque avant de la dessiner.",
          "Parce qu'il ne ressemble à aucun autre&nbsp;: la tête claire, le masque noir autour de l'œil et la barbe sous le bec. Et parce qu'en gravure, il a l'allure d'une planche de naturaliste, une figure faite pour durer.",
        ],
        images: [
          { src: "/img/realisations/diurn-studio/planche-embleme-v3.webp", alt: "Planche « Pourquoi un gypaète » : le gypaète barbu en gravure bleue et cinq raisons de ce choix", width: 1800, height: 1273, full: true },
        ],
      },
      {
        type: "chapter",
        id: "logo",
        num: "04",
        label: "Le logo",
        heading: "Le gypaète et son nom, en Hello Paris.",
        paragraphs: [
          "Sous l'emblème, le nom est écrit en Hello Paris Serif, la police de ce site. DiUrN et STudio sont serrés l'un contre l'autre&nbsp;: les capitales ornées du D, du U et du N, puis du S et du T, se répondent d'une ligne à l'autre.",
          "La boucle du D et la longue queue du N répondent au plumage&nbsp;: au-dessus, le trait gravé&nbsp;; en dessous, le trait calligraphié. Pour les petits formats, le logo court garde l'oiseau et DiUrN.",
          "Tout se mesure avec une seule unité, la hauteur des petites capitales. L'oiseau en fait quatre, il est séparé du nom par un tiers de cette unité, et une zone de cette taille reste vide tout autour du logo.",
        ],
        images: [
          { src: "/img/realisations/diurn-studio/planche-logo-v4.webp", alt: "Planche du logo : le gypaète et Diurn Studio, le logo principal, et Diurn, le logo court", width: 1800, height: 1273, full: true },
          { src: "/img/realisations/diurn-studio/planche-anatomie-v4.webp", alt: "Anatomie du logo : le module x, la zone de protection et les proportions entre le gypaète et le nom", width: 1800, height: 1273, full: true },
        ],
      },
      {
        type: "chapter",
        id: "bleu",
        num: "05",
        label: "La couleur",
        heading: "Une pause dans un monde où le beige persiste.",
        paragraphs: [
          "Nice est ma ville. Enfant, je marchais au bord de la mer, entre les chaises bleues de la Promenade des Anglais. Le bleu fait appel au rêve, à l'émotion, à la mer, à la tranquillité.",
          "Les œuvres d'Yves Klein, né à Nice, m'ont rendu ce bleu velours, réconfortant. Je me suis approprié cette couleur avec mon passé&nbsp;: c'est le bleu de Diurn.",
          "Plus sombre que le bleu Klein, plus profond qu'un bleu roi&nbsp;: un bleu qu'on peut regarder longtemps. Le blanc s'y lit à 14&nbsp;pour&nbsp;1.",
          "<span class=\"cs-inspired\">Ce qui m'a inspiré</span>Yves Klein et les chaises bleues de la Promenade des Anglais.",
        ],
        tone: "blue",
        palette: [
          { name: "Bleu Diurn", hex: "#010D94", role: "Le fond, la marque", dark: true },
          { name: "Crème", hex: "#EBE6DB", role: "Le papier" },
          { name: "Encre", hex: "#17193A", role: "Le texte sur crème", dark: true },
          { name: "Bleu nuit", hex: "#05063A", role: "Le voile des photos", dark: true },
          { name: "Bleu Klein", hex: "#002FA7", role: "L'accent, rare", dark: true },
        ],
        images: [
          { src: "/img/realisations/diurn-studio/planche-couleur.webp", alt: "Planche Bleu Diurn : pourquoi ce bleu, et ses valeurs, #010D94 en RVB et CMJN", width: 1800, height: 1273, full: true },
        ],
      },
      {
        type: "chapter",
        id: "matiere",
        num: "06",
        label: "La matière et la lettre",
        heading: "Un bleu qu'on touche, une lettre qu'on grave.",
        paragraphs: [
          "Le bleu n'est jamais tout à fait plat. Sur ce site, il est posé comme un papier Canson de couleur&nbsp;: des pores fins, une dent, quelques fibres. Sur la carte de visite, le nom se gaufre sans encre et apparaît avec la lumière.",
          "Hello Paris a deux registres&nbsp;: la capitale ornée et la petite capitale. On choisit lettre par lettre où poser l'ornement. Inter, neutre et lisible, porte le texte courant.",
        ],
        images: [
          { src: "/img/realisations/diurn-studio/planche-matiere-v2.webp", alt: "Planche de la matière : le bleu à plat, le bleu papier et le nom gaufré sur la carte", width: 1800, height: 1273, full: true },
          { src: "/img/realisations/diurn-studio/planche-typographie-v2.webp", alt: "Planche de typographie : Hello Paris Serif en quatre graisses et Inter pour le texte courant", width: 1800, height: 1273, full: true },
        ],
      },
      {
        type: "chapter",
        id: "situation",
        num: "07",
        label: "Mises en situation",
        heading: "La marque dans la ville.",
        paragraphs: [
          "Pour voir la marque vivre, je l'ai posée sur les objets du studio&nbsp;: la carte de visite, la plaque en laiton, la papeterie, le tote bag, une affiche dans le Vieux Nice et le mug du matin.",
          "Ce sont des mises en situation&nbsp;: des scènes composées pour montrer la marque en usage, avant que chaque objet existe.",
        ],
        images: [
          { src: "/img/realisations/diurn-studio/situation-plaque-v3.webp", alt: "Plaque en laiton gravée du logo horizontal, le gypaète et le nom remplis d'émail bleu, sur un mur en pierre à Nice", width: 1536, height: 1024, full: true },
          { src: "/img/realisations/diurn-studio/situation-papeterie-v3.webp", alt: "Papier à en-tête et enveloppe crème au logo bleu, carnet bleu gaufré du gypaète", width: 1536, height: 1024, full: true },
          { src: "/img/realisations/diurn-studio/situation-affiche-v3.webp", alt: "Affiche Diurn Studio avec le gypaète sur un mur ocre d'une ruelle du Vieux Nice", width: 1024, height: 1280 },
          { src: "/img/realisations/diurn-studio/situation-tote-v3.webp", alt: "Tote bag en coton écru imprimé du gypaète et du nom en bleu", width: 1024, height: 1280 },
          { src: "/img/realisations/diurn-studio/situation-mug-v3.webp", alt: "Mug en céramique bleu mat, logo court imprimé en crème", width: 1536, height: 1024 },
        ],
      },
      {
        type: "chapter",
        id: "site",
        num: "08",
        label: "Le site",
        heading: "La feuille et l'oiseau.",
        paragraphs: [
          "Sur ce site, l'accueil est une feuille de papier bleu posée dans un cadre blanc. Le gypaète se tient au milieu du nom, entre DiUrN et STudio. Sur téléphone, les trois s'empilent&nbsp;: le début du nom, l'oiseau, puis la fin du nom.",
          "Quand on fait défiler la page, l'oiseau quitte la feuille et se pose dans un bandeau blanc, en haut de l'écran. Ce bandeau est le même sur toutes les pages&nbsp;: Projets et À propos à gauche, le gypaète au centre, Contact à droite. Un clic sur l'oiseau ramène à l'accueil.",
          "Le site est codé à la main, sans modèle&nbsp;: la marque y est en usage, pas seulement montrée.",
        ],
        images: [
          { src: "/img/realisations/diurn-studio/situation-telephone-v3.webp", alt: "Deux iPhone sur un papier crème : l'accueil de diurnstudio.fr, DiUrN, le gypaète et STudio sur la feuille bleue, et la grille des projets sous le bandeau blanc au gypaète", width: 1024, height: 1280 },
          { src: "/img/realisations/diurn-studio/site-bureau-accueil.webp", alt: "L'accueil de diurnstudio.fr sur ordinateur : le gypaète entre DiUrN et STudio, sur la feuille bleue", width: 1800, height: 1238 },
          { src: "/img/realisations/diurn-studio/site-bureau-etude.webp", alt: "Une étude de cas sur ordinateur, sous le bandeau blanc : Projets, À propos, le gypaète au centre, Contact", width: 1800, height: 1238 },
        ],
      },
      {
        type: "chapter",
        id: "resultat",
        num: "09",
        label: "Le résultat",
        heading: "Une seule voix, partout.",
        paragraphs: [
          "La marque est en ligne sur ce site, sur les réseaux du studio et dans chaque e-mail, avec la même signature&nbsp;: studio de design à Nice, la marque et le site, dessinés et codés d'une même main.",
          "C'est aussi ce que je propose à chaque client&nbsp;: un nom réfléchi, un signe qui a une raison d'être, une couleur qui raconte quelque chose, et le site qui porte le tout.",
        ],
      },
    ],
    related: [
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le studio", title: "Studio de design à Nice", href: "/studio-design-nice" },
      { kicker: "Le service", title: "Création de site internet", href: "/creation-site-internet-nice" },
    ],
    cta: {
      heading: "Votre marque a une histoire à raconter ?",
      text: "Je dessine les marques comme j'ai dessiné la mienne : en partant de ce que vous croyez. Parlons-en lors d'un court appel.",
    },
  },
  {
    slug: "beauty-corner",
    seo: {
      title: "Site d'un institut de beauté à Nice : The Beauty Corner",
      description: "Le site de The Beauty Corner, institut de beauté à Nice : livré en 2 semaines, avec avant/après, réservation Planity et avis Google.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-beauty-corner.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/beauty-corner",
    },
    breadcrumb: "The Beauty Corner",
    cat: "Site internet",
    h1: "The Beauty Corner : le site d'un institut de beauté à Nice",
    intro: "Avant une dermopigmentation des sourcils, une cliente veut être rassurée&nbsp;: voir des résultats, lire des avis. Alexandra, esthéticienne depuis vingt ans, tient The Beauty Corner, un institut de beauté à Nice&nbsp;; ses clientes la découvraient sur Instagram, mais il lui manquait un site à elle. J'ai conçu et codé ce site internet&nbsp;: à son image, qu'elle met à jour seule, et qui l'aide à être trouvée sur Google.",
    hero: {
      src: "/img/projets/bcorner-mockup.webp",
      alt: "Le site The Beauty Corner by Alex présenté sur ordinateur et mobile",
      width: 1080,
      height: 1080,
    },
    facts: [
      { label: "Client", value: "The Beauty Corner by Alex" },
      { label: "Secteur", value: "Institut de beauté, Nice" },
      { label: "Prestations", value: "Design web · Développement · Espace admin · SEO local" },
      { label: "Délai", value: "Deux semaines" },
    ],
    live: { url: "https://thebeautycornerbyalex.fr", label: "Voir le site en ligne" },
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Alexandra est esthéticienne depuis 20 ans et spécialiste de la dermopigmentation des sourcils. Ses clientes la découvraient sur Instagram et réservaient sur Planity, mais il lui manquait un site à elle.",
              "Avant de réserver une dermopigmentation des sourcils, une cliente veut être rassurée : voir des résultats, lire des avis, savoir comment se passe le rendez-vous. Le site internet de l'institut devait répondre à ces questions, et aider les personnes qui cherchent un institut de beauté à Nice à trouver The Beauty Corner.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: ["Design web", "Développement", "Espace admin", "SEO local"],
            note: "Conçu par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "2 semaines", label: "entre le début du projet et la mise en ligne" },
              { value: "5 étoiles", label: "l'avis Google laissé par Alexandra" },
              { value: "1 espace", label: "d'administration pour changer ses photos seule" },
            ],
          },
        ],
        link: { url: "https://thebeautycornerbyalex.fr", label: "Voir le site en ligne" },
        images: [
          {
            src: "/img/projets/bcorner-accueil.webp",
            alt: "Page d'accueil du site The Beauty Corner by Alex, institut de beauté à Nice, avec la note Google et le bouton de réservation",
            width: 1552,
            height: 703,
            full: true,
          },
          {
            src: "/img/projets/bcorner-2.webp",
            alt: "Section des prestations du site The Beauty Corner, soirée beauté entre amies",
            width: 1543,
            height: 753,
            full: true,
          },
        ],
      },
      {
        type: "chapter",
        num: "01",
        label: "Le comparateur",
        heading: "Des avant/après interactifs.",
        paragraphs: [
          "Dermopigmentation, rehaussement de cils, ongles, soin de la peau, détatouage : la cliente choisit une prestation et fait glisser le curseur sur la photo pour révéler le résultat. Une nouvelle cliente voit le résultat de ses propres yeux, sans avoir à lire une description.",
        ],
        images: [
          {
            src: "/img/projets/bcorner-avant-apres.webp",
            alt: "Comparateur avant/après du site The Beauty Corner : onglets par prestation et curseur à faire glisser sur une dermopigmentation des sourcils",
            width: 974,
            height: 784,
            full: true,
            narrow: true,
          },
        ],
      },
      {
        type: "chapter",
        num: "02",
        label: "La réservation",
        heading: "La réservation reliée à Planity.",
        paragraphs: [
          "Alexandra garde son outil de réservation habituel. Le site y envoie directement, sans étape en plus pour la cliente.",
        ],
        images: [
          { src: "/img/projets/bcorner-reservation.webp", alt: "Le site The Beauty Corner sur téléphone : l'accueil avec le bouton Prendre rendez-vous et la page contact qui renvoie vers Planity", width: 2000, height: 1500 },
        ],
      },
      {
        type: "chapter",
        num: "03",
        label: "Les avis",
        heading: "Ses avis Google mis en avant.",
        paragraphs: [
          "Les avis de ses clientes sont affichés sur le site, là où une nouvelle cliente hésite encore.",
        ],
        images: [
          { src: "/img/projets/bcorner-avis.webp", alt: "La section des avis clients du site The Beauty Corner, sur ordinateur et sur téléphone : note 5,0 sur Google et Planity", width: 2000, height: 1500 },
        ],
      },
      {
        type: "chapter",
        num: "04",
        label: "L'administration",
        heading: "Un espace d'administration sur Supabase.",
        paragraphs: ["Elle ajoute et change ses photos elle-même, sans passer par un développeur."],
        images: [
          { src: "/img/projets/bcorner-admin.webp", alt: "L'espace d'administration du site sur téléphone : lien de réservation, photos et textes modifiables par Alexandra", width: 2000, height: 1500 },
        ],
      },
      {
        type: "quote",
        heading: "Ce qu'en dit Alexandra",
        quote: "Merci à Jeremy pour ses compétences et son professionnalisme, toujours à l'écoute et dans la bienveillance. Je suis ravie de mon site internet, à mon image et très complet. Je recommande vivement.",
        author: "Alexandra, The Beauty Corner by Alex · avis Google 5 étoiles",
      },
      {
        type: "chapter",
        num: "07",
        label: "Le résultat",
        heading: "Livré en deux semaines, et entre ses mains.",
        paragraphs: [
          "Le site a été livré en deux semaines. Le site, l'hébergement et le nom de domaine sont au nom d'Alexandra : elle en est propriétaire, et elle change ses photos seule depuis son espace d'administration.",
          "Une nouvelle cliente trouve au même endroit tout ce qui la décide : les prestations, les résultats en avant/après, les avis et le bouton pour réserver sur Planity.",
        ],
      },
    ],
    related: [
      { kicker: "Le service", title: "Création de site internet à Nice", href: "/creation-site-internet-nice" },
      { kicker: "Le guide", title: "Prix d'un site internet à Nice", href: "/combien-coute-site-internet-nice" },
      { kicker: "La refonte", title: "Refonte de site internet", href: "/refonte-site-internet-nice" },
    ],
    cta: {
      heading: "Vous tenez un institut ou un commerce à Nice ?",
      text: "Je crée des sites qui rassurent vos futures clientes, se relient à vos outils de réservation et vous aident à être trouvé sur Google. Parlons de votre projet lors d'un court appel.",
    },
    layout: "editorial",
    kicker: "Étude de cas · Site internet",
  },
  {
    slug: "gdunan",
    seo: {
      title: "Identité visuelle d'architecte d'intérieur à Nice : Gdunan | Diurn Studio",
      description: "L'identité complète de Gdunan, architecte d'intérieur à Nice : monogramme GD, site internet, carte de visite gaufrée et shooting photo.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-gdunan.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/gdunan",
    },
    breadcrumb: "Gdunan",
    cat: "Identité · Site web",
    h1: "Gdunan : l'identité d'un architecte d'intérieur, du monogramme au site internet",
    intro: "Gdunan était la marque d'un architecte d'intérieur installé à Nice, qui travaillait sur des appartements, des commerces et des rénovations. Son métier, c'était la matière et le geste&nbsp;: son image devait leur laisser la place, à l'écran comme sur le papier. J'avais conçu toute son identité, du monogramme au site internet, jusqu'à une carte de visite gaufrée et un shooting photo.",
    hero: { src: "/img/projets/gd-2.webp", alt: "Site internet Gdunan présenté sur un ordinateur portable", width: 1000, height: 1000 },
    facts: [
      { label: "Client", value: "Gdunan" },
      { label: "Secteur", value: "Architecture d'intérieur" },
      { label: "Prestations", value: "Logo · Site internet · Carte gaufrée · Shooting photo" },
      { label: "Supports", value: "Web et print" },
    ],
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Gdunan mettait en avant la matière et le travail de la main. Il lui fallait une image haut de gamme, la même à l'écran et sur le papier.",
              "L'objectif : une identité épurée, qui laisse la place à la matière au lieu de la couvrir d'effets.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: ["Logo", "Site internet", "Carte gaufrée", "Shooting photo"],
            note: "Conçu par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
        ],
        images: [
          { src: "/img/projets/gd-1.webp", alt: "Composition de marque Gdunan avec le monogramme GD", width: 1000, height: 1250 },
          { src: "/img/projets/gd-5.webp", alt: "Macro du travail de la matière, shooting photo Gdunan", width: 1000, height: 1250 },
        ],
      },
      {
        type: "chapter",
        num: "01",
        label: "Le monogramme",
        heading: "Un monogramme « gd » épuré.",
        paragraphs: [
          "Deux lettres réduites à l'essentiel, assez simples pour être lisibles en petit sur un écran de téléphone et assez fortes pour tenir seules sur un support imprimé.",
        ],
        images: [
          { src: "/img/projets/gd-avant-apres-v2.webp", alt: "Avant et après : l'ancien logo rond de Gdunan à côté du nouveau monogramme GD, blanc sur noir", width: 1600, height: 900, full: true },
          { src: "/img/projets/gd-monogramme-construction.webp", alt: "Construction du monogramme GD : la barre, la jambe et le bas du G forment aussi le D, qui mesure à peu près la moitié de la hauteur du G", width: 1600, height: 1067, full: true },
          { src: "/img/projets/gd-monogramme-declinaisons.webp", alt: "Le monogramme GD noir sur crème, blanc sur noir, blanc sur une photo de marbre, puis de 240 à 16 pixels, en icône d'application et dans un onglet de navigateur", width: 1600, height: 1067, full: true },
        ],
      },
      {
        type: "chapter",
        num: "02",
        label: "Le site internet",
        heading: "Un site internet dessiné et codé.",
        paragraphs: [
          "J'ai mené la conception et la direction artistique du site, puis son développement. Il avait été pensé aussi soigneusement pour le mobile que pour l'ordinateur.",
          "Le site s'ouvrait sur une page d'accueil en sections&nbsp;: une vidéo des pièces en marbre, le mobilier, les projets, le contact et les collaborateurs. Chaque pièce de mobilier avait sa page, et les six projets d'architecture suivaient la même trame&nbsp;: une image d'en-tête, une galerie, puis la fiche du projet.",
        ],
        images: [
          { src: "/img/projets/gd-plan-du-site.webp", alt: "Plan du site Gdunan : la page d'accueil et ses six sections, reliées aux pages produits L 001 et S 001 et aux six pages projets", width: 1600, height: 1167, full: true },
          { src: "/img/projets/gd-parcours-accueil.webp", alt: "La page d'accueil Gdunan sur mobile, de haut en bas, en six écrans", width: 1600, height: 833, full: true },
          { src: "/img/projets/gd-navigation-mobile.webp", alt: "Navigation mobile du site Gdunan : le menu ouvert, la section Projets, puis une page projet", width: 1600, height: 1067, full: true },
          { src: "/img/projets/gd-pages-projets.webp", alt: "Les six pages projets du site Gdunan sur mobile", width: 1600, height: 840, full: true },
          { src: "/img/projets/gd-ordinateur-mobile.webp", alt: "La section Mobilier du site Gdunan sur ordinateur et sur téléphone", width: 1600, height: 1067, full: true },
        ],
      },
      {
        type: "chapter",
        num: "03",
        label: "La papeterie",
        heading: "Une carte noire, gaufrée à froid.",
        paragraphs: [
          "Le monogramme est imprimé en relief, sans encre : on le voit à la lumière et on le sent sous les doigts. On remarque le relief avant même de lire la carte.",
          "<span class=\"cs-inspired\">Ce qui m'a inspiré</span>Pierre Soulages et Christian Boltanski. Le noir est là pour qu'on perçoive les formes autrement. La carte noire était faite pour qu'on l'agite&nbsp;: le monogramme apparaissait avec la lumière et son ombre. Comme une présence de l'absence.",
        ],
        images: [
          { src: "/img/projets/gd-4.webp", alt: "Carte de visite gaufrée à froid avec le monogramme GD", width: 1000, height: 1000, narrow: true },
        ],
      },
      {
        type: "chapter",
        num: "04",
        label: "Les photos",
        heading: "Un shooting photo dédié.",
        paragraphs: [
          "Des images sombres et texturées, prises au plus près du travail de la matière, utilisées sur le site et dans la communication de la marque.",
        ],
        images: [
          { src: "/img/projets/gd-pages-mobilier.webp", alt: "Les pages de l'applique L 001 et du tabouret S 001 sur trois téléphones, devant une photo d'atelier", width: 1600, height: 1067, full: true },
        ],
      },
      {
        type: "chapter",
        num: "05",
        label: "Le résultat",
        heading: "Une seule image, de l'écran au papier.",
        paragraphs: [
          "Une identité utilisée du site à la papeterie, avec le monogramme comme point commun. Les photos, sombres et texturées, montraient la matière de près.",
          "C'est l'intérêt de confier l'identité et le site à la même personne : rien ne se perd entre le graphiste et le développeur, parce qu'il n'y en a qu'un.",
        ],
      },
    ],
    related: [
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le service", title: "Création de site internet à Nice", href: "/creation-site-internet-nice" },
      { kicker: "Le service", title: "Refonte d'identité", href: "/refonte-charte-graphique" },
    ],
    cta: {
      heading: "Votre marque mérite la même cohérence ?",
      text: "Logo, site internet et supports imprimés : je les conçois ensemble, pour qu'ils se ressemblent. Parlons de votre projet lors d'un court appel.",
    },
    layout: "editorial",
    kicker: "Étude de cas · Identité et site web",
  },
  {
    slug: "ewa-flr",
    seo: {
      title: "Identité de marque pour une cheffe : Ewa FLR | Diurn Studio",
      description: "L'identité de marque d'Ewa FLR, cheffe : logotype vertical, une seule couleur, le bleu béton, et une charte déclinée jusqu'au tablier.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-ewa-flr.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/ewa-flr",
    },
    breadcrumb: "Ewa FLR",
    cat: "Identité de marque",
    h1: "Ewa FLR : l'identité de marque d'une cheffe",
    intro: "Une cheffe se fait connaître par sa cuisine&nbsp;: son image doit l'accompagner sans lui voler la vedette. Pour Ewa FLR, j'ai créé une identité de marque minimale et végétale, un logotype vertical tout en finesse et une seule couleur, le bleu béton, qui laisse les produits au premier plan, du menu jusqu'au tablier.",
    hero: { src: "/img/projets/ewa-5.webp", alt: "Univers de marque Ewa FLR : tote bag, menu et légumes de saison", width: 1000, height: 666 },
    facts: [
      { label: "Client", value: "Ewa FLR" },
      { label: "Secteur", value: "Cheffe, cuisine" },
      { label: "Prestations", value: "Logo · Charte graphique · Papeterie · Direction artistique" },
      { label: "Supports", value: "Cartes de visite, menu, tablier, tote bag" },
    ],
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Une cheffe se fait connaître par sa cuisine. Son image doit l'accompagner sans lui voler la vedette : sur un menu, un tablier ou une carte de visite, elle doit rester discrète et reconnaissable.",
              "Ewa voulait une image de marque sobre et éditoriale, au service de ce qu'elle met dans l'assiette.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: ["Logo", "Charte graphique", "Papeterie", "Direction artistique"],
            note: "Conçu par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "1 couleur", label: "le bleu béton, pour tous les supports" },
              { value: "4 supports", label: "cartes de visite, menu, tablier et tote bag" },
            ],
          },
        ],
        images: [
          { src: "/img/projets/ewa-1.webp", alt: "La cheffe Ewa avec une cagette de légumes", width: 1000, height: 1250 },
          {
            src: "/img/projets/ewa-4.webp",
            alt: "Planche d'identité Ewa FLR : couleur, mise en situation et typographie",
            width: 1000,
            height: 1414,
          },
        ],
      },
      {
        type: "chapter",
        num: "01",
        label: "Le logotype",
        heading: "Un logotype vertical tout en finesse.",
        paragraphs: [
          "Dessiné en Modenica Light, il se lit de haut en bas, comme une signature posée sur le côté d'un menu ou d'un tablier.",
        ],
      },
      {
        type: "chapter",
        num: "02",
        label: "La couleur",
        heading: "Une seule couleur : le bleu béton.",
        paragraphs: [
          "Un bleu grisé et minéral, qui se marie aux couleurs des produits frais au lieu de rivaliser avec elles. Une couleur unique rend aussi la marque simple à décliner.",
        ],
        images: [
          { src: "/img/projets/ewa-3.webp", alt: "Tablier bleu béton brodé du logo Ewa FLR", width: 1000, height: 667, full: true },
        ],
      },
      {
        type: "chapter",
        num: "03",
        label: "L'univers",
        heading: "Un univers minimal et végétal.",
        paragraphs: [
          "Beaucoup d'espace, peu d'éléments, et les légumes de saison en guise de décor : les produits restent au premier plan.",
        ],
      },
      {
        type: "chapter",
        num: "04",
        label: "Les supports",
        heading: "Une charte déclinée sur tous les supports.",
        paragraphs: [
          "Cartes de visite recto-verso, menu, tablier et tote bag : chaque support reprend les mêmes règles, de la carte de visite jusqu'au service.",
        ],
        images: [
          { src: "/img/projets/ewa-2.webp", alt: "Cartes de visite recto-verso Ewa FLR", width: 1000, height: 750, full: true },
        ],
      },
      {
        type: "chapter",
        num: "05",
        label: "Le résultat",
        heading: "Une charte que la cheffe applique seule.",
        paragraphs: [
          "Une charte complète et facile à appliquer : une typographie, une couleur, des règles claires. Ewa peut faire imprimer un nouveau menu ou un nouveau support sans repartir de zéro.",
          "Le jour où Ewa voudra un site, cette identité pourra s'y appliquer telle quelle.",
        ],
      },
    ],
    related: [
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le service", title: "La marque et le site", href: "/services#marque-et-site" },
      { kicker: "Le studio", title: "Studio de design à Nice", href: "/studio-design-nice" },
    ],
    cta: {
      heading: "Restaurant, traiteur ou chef à domicile ?",
      text: "Je crée des identités qui tiennent sur un menu comme sur un écran de téléphone, et le site qui va avec. Parlons de votre projet lors d'un court appel.",
    },
    layout: "editorial",
    kicker: "Étude de cas · Identité de marque",
  },
  {
    slug: "elo-ab",
    seo: {
      title: "Logo d'une couturière : Elo Ab | Diurn Studio",
      description: "La refonte de l'identité d'Elo Ab, couturière : un logo tout en rondeurs, l'aiguille et le fil dans les lettres, jusqu'au ruban griffé.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-elo-ab.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/elo-ab",
    },
    breadcrumb: "Elo Ab",
    cat: "Refonte · Couture",
    h1: "Elo Ab : la refonte du logo d'une couturière",
    intro: "Elo Ab est couturière. Elle avait déjà un logo, mais rien n'y disait son métier. J'ai refondu son identité autour de lettres tout en rondeurs où l'aiguille et le fil sont dessinés, jusqu'au ruban griffé cousu sur ses créations&nbsp;: on comprend qu'elle coud avant même de lire son nom.",
    hero: { src: "/img/projets/elo-2.webp", alt: "Logo Elo posé sur du marbre avec un ruban gansé griffé", width: 1000, height: 770 },
    facts: [
      { label: "Client", value: "Elo Ab" },
      { label: "Secteur", value: "Couture" },
      { label: "Prestations", value: "Refonte de logo · Direction artistique" },
      { label: "Supports", value: "Logo, ruban gansé griffé" },
    ],
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Elo avait déjà une identité, mais on ne voyait pas qu'elle était couturière. Son logo devait le montrer d'un coup d'œil.",
              "L'objectif : une image à la fois artisanale et raffinée, qui parle directement de couture.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: ["Refonte de logo", "Direction artistique"],
            note: "Conçu par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "2 couleurs", label: "le crème et le noir, faciles à imprimer partout" },
            ],
          },
        ],
        images: [
          {
            src: "/img/projets/elo-1.webp",
            alt: "Logotype Elo Ab avec l'aiguille et le fil intégrés aux lettres",
            width: 1000,
            height: 770,
            full: true,
          },
        ],
      },
      {
        type: "chapter",
        num: "01",
        label: "Le logotype",
        heading: "Un logotype tout en rondeurs.",
        paragraphs: [
          "Une typographie aérienne et fluide, tout en courbes. Elle joue avec des traits très fins et très gras, comme une couture qui serre puis relâche.",
        ],
      },
      {
        type: "chapter",
        num: "02",
        label: "La construction",
        heading: "Chaque lettre a un rôle.",
        paragraphs: [
          "Le O devient une pelote de laine. Le L majuscule appuie l'épaisseur du trait, et le fil qui le traverse forme la boucle d'un l minuscule, ce qui adoucit sa forme.",
        ],
      },
      {
        type: "chapter",
        num: "03",
        label: "La palette",
        heading: "Une palette douce de crème et de noir.",
        paragraphs: [
          "Deux couleurs seulement, qui donnent un ton élégant et restent faciles à imprimer sur une étiquette, un sac ou une carte.",
        ],
      },
      {
        type: "chapter",
        num: "04",
        label: "Le ruban",
        heading: "Un ruban gansé griffé « Elo ».",
        paragraphs: [
          "Le logo passe du papier au textile : un ruban à coudre sur les créations, comme la griffe d'une maison de couture.",
        ],
      },
      {
        type: "chapter",
        num: "05",
        label: "Le résultat",
        heading: "Le métier se lit dans les lettres.",
        paragraphs: [
          "Une marque qui s'applique aussi bien aux compositions florales qu'aux tissus. Le logo fonctionne aussi bien sur un écran que cousu sur un vêtement.",
          "Une refonte ne repart pas de rien : on garde ce qui fait l'identité de la personne et on le rend plus lisible.",
        ],
        images: [{ src: "/img/projets/elo-3.webp", alt: "Composition florale avec le logo Elo Ab", width: 1000, height: 1254, narrow: true }],
      },
    ],
    related: [
      { kicker: "Le service", title: "Refonte de charte graphique", href: "/refonte-charte-graphique" },
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le studio", title: "Studio de design à Nice", href: "/studio-design-nice" },
    ],
    cta: {
      heading: "Votre logo ne raconte pas votre métier ?",
      text: "Création ou refonte, je dessine des identités qui disent tout de suite ce que vous faites, et je les décline sur vos supports et votre site. Parlons-en lors d'un court appel.",
    },
    layout: "editorial",
    kicker: "Étude de cas · Refonte de logo",
  },
  {
    slug: "pressing-azur-eco",
    seo: {
      title: "Logo d'un pressing à Nice : Pressing Azur Eco",
      description: "Le logo de Pressing Azur Eco, pressing à Nice : une mascotte rétro façon « rubber hose » des années 30, un alphabet sur mesure, une palette sauge et bleu nuit.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-pressing-azur-eco.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/pressing-azur-eco",
    },
    breadcrumb: "Pressing Azur Eco",
    cat: "Logo · Mascotte",
    h1: "Pressing Azur Eco : un logo-mascotte rétro pour un pressing à Nice",
    intro: "Un pressing de quartier, on le choisit parce qu'on s'en souvient. Pour Pressing Azur Eco, à Nice, j'ai créé une mascotte rétro, dans le style «&nbsp;rubber hose&nbsp;» des dessins animés des années 30, un alphabet dessiné pour elle et un emblème pour les petits formats&nbsp;: un visage qu'on retrouve sur chaque étiquette.",
    hero: { src: "/img/realisations/pressing-azur-eco/tickets-de-depot-v2.webp", alt: "Deux tickets de dépôt sur un fond sauge : le logo et le numéro 0427 sur le crème, l'emblème sur le bleu nuit", width: 2304, height: 1536 },
    facts: [
      { label: "Client", value: "Pressing Azur Eco" },
      { label: "Secteur", value: "Pressing, Nice" },
      { label: "Prestations", value: "Logo · Mascotte · Emblème · Recherche typographique" },
      { label: "Supports", value: "Étiquette, mises en situation" },
    ],
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Un pressing de quartier à Nice est un commerce de proximité&nbsp;: on y revient souvent, et on choisit celui dont on se souvient. Pour ce type de commerce, le logo fait une grande partie du travail, car c'est lui que le client revoit sur chaque étiquette et chaque ticket.",
              "L'objectif&nbsp;: donner au pressing un personnage joyeux, facile à retenir, et une typographie à lui.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: ["Logo", "Mascotte", "Emblème", "Recherche typographique", "Mises en situation"],
            note: "Conçu par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "4 couleurs", label: "crème, sauge, bleu nuit et gris bleu" },
              { value: "1 mascotte", label: "et un emblème pour les petits formats" },
            ],
          },
        ],
        images: [
          { src: "/img/realisations/pressing-azur-eco/logo.webp", display: 620, alt: "Le logo complet : PRESSING en arc, la mascotte entre AZUR et ECO, et Lavage, Nettoyage, Repassage", width: 1080, height: 1350 },
        ],
      },
      {
        type: "chapter",
        num: "01",
        label: "La mascotte",
        heading: "Une mascotte « rubber hose ».",
        paragraphs: [
          "Un personnage-boîte avec chapeau et nœud papillon, aux bras et jambes en tuyau souple, inspiré des dessins animés des années 30. Il soulève son chapeau en marchant&nbsp;: il donne au pressing un visage et un caractère.",
          "<span class=\"cs-inspired\">Ce qui m'a inspiré</span>Les mascottes des années 30, et Cuphead. C'est un style qui traverse le temps et se reconnaît tout de suite. Il rend une chose banale plus ludique.",
        ],
        images: [
          { src: "/img/realisations/pressing-azur-eco/mascotte.webp", half: true, alt: "La mascotte du Pressing Azur Eco : un personnage-boîte qui soulève son chapeau en marchant", width: 1024, height: 1024 },
          { src: "/img/realisations/pressing-azur-eco/mascotte-nom.webp", alt: "La mascotte avec AZUR ECO à la verticale, Lavage, Nettoyage, Repassage et les quatre couleurs", width: 1080, height: 1350 },
        ],
      },
      {
        type: "chapter",
        num: "02",
        label: "L'alphabet",
        heading: "Un alphabet display sur mesure.",
        paragraphs: [
          "Une recherche typographique pour dessiner des lettres qui vont avec la mascotte, au lieu de poser une police du commerce à côté d'elle. Les lettres ont les mêmes rondeurs que le personnage&nbsp;: PRESSING en arc au-dessus de lui, AZUR et ECO de chaque côté.",
        ],
        images: [
          { src: "/img/realisations/pressing-azur-eco/planche.webp", display: 720, alt: "Planche Azur Eco : l'alphabet de A à Z, l'emblème en trois couleurs, la palette, la mascotte et l'étiquette", width: 1080, height: 1350 },
        ],
      },
      {
        type: "chapter",
        num: "03",
        label: "L'emblème",
        heading: "Un emblème pour les petits formats.",
        paragraphs: [
          "Quand la mascotte n'a pas la place, l'emblème prend le relais&nbsp;: une goutte et une vague, réunies dans une forme arrondie. Il se lit en un instant, sur un ticket comme sur une icône.",
          "Il se pose sur chacune des couleurs de la marque, en plein ou en réserve.",
        ],
        images: [
          { src: "/img/realisations/pressing-azur-eco/embleme-clair.webp", alt: "L'emblème Azur Eco en bleu nuit sur fond clair", width: 1080, height: 1350 },
          { src: "/img/realisations/pressing-azur-eco/embleme-gris.webp", alt: "L'emblème Azur Eco en blanc sur fond gris bleu", width: 1080, height: 1350 },
          { src: "/img/realisations/pressing-azur-eco/embleme-nuit.webp", half: true, alt: "L'emblème Azur Eco en gris bleu sur fond bleu nuit", width: 500, height: 500 },
          { src: "/img/realisations/pressing-azur-eco/embleme-sauge.webp", half: true, alt: "L'emblème Azur Eco en sauge sur fond crème", width: 500, height: 500 },
        ],
      },
      {
        type: "chapter",
        num: "04",
        label: "La palette",
        heading: "Quatre couleurs douces.",
        paragraphs: [
          "Des couleurs douces et un peu vintage, qui évoquent le propre et le soin du linge sans tomber dans le bleu clinique habituel.",
        ],
        palette: [
          { name: "Crème", hex: "#F7F4E8", role: "Le fond, la mascotte" },
          { name: "Sauge", hex: "#85BCA4", role: "AZUR ECO, le chapeau" },
          { name: "Bleu nuit", hex: "#114057", role: "Le trait, l'emblème", dark: true },
          { name: "Gris bleu", hex: "#6F8D95", role: "PRESSING, les fonds", dark: true },
        ],
      },
      {
        type: "chapter",
        num: "05",
        label: "Mises en situation",
        heading: "La mascotte dans le quartier.",
        paragraphs: [
          "Pour voir le logo vivre, je l'ai posé sur les objets d'un pressing&nbsp;: l'étiquette accrochée au vêtement, et le ticket de dépôt avec son talon, en ouverture de cette page.",
          "Ce sont des mises en situation&nbsp;: des scènes composées pour vérifier que le logo reste lisible et reconnaissable, en grand comme en petit.",
        ],
        images: [
          { src: "/img/realisations/pressing-azur-eco/etiquette-dessin.webp", alt: "L'étiquette : la mascotte debout sur l'emblème", width: 1080, height: 1350 },
          { src: "/img/realisations/pressing-azur-eco/etiquette-photo.webp", alt: "L'étiquette imprimée, accrochée par une ficelle, posée sur une table claire", width: 1080, height: 1350 },
        ],
      },
      {
        type: "chapter",
        num: "06",
        label: "Le résultat",
        heading: "Un visage qu'on reconnaît d'un coup d'<span class=\"oe\">œ</span>il.",
        paragraphs: [
          "Une mascotte malicieuse, un alphabet à elle et un emblème pour les petits formats, dans une palette crème, sauge et bleu nuit.",
          "Une mascotte donne un visage à l'enseigne. C'est ce que je cherche en <a href=\"/identite-de-marque\">création d'identité</a> pour un commerce&nbsp;: une image qu'on reconnaît d'un coup d'œil et qui se décline ensuite sur tous les supports, de l'étiquette au site internet, le jour où le commerce en a besoin.",
        ],
      },
    ],
    related: [
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le studio", title: "Studio de design à Nice", href: "/studio-design-nice" },
      { kicker: "Le service", title: "La marque et le site", href: "/services#marque-et-site" },
    ],
    cta: {
      heading: "Votre commerce mérite une image qu'on retient ?",
      text: "Logo, mascotte ou identité complète : je dessine des marques qui ont du caractère et je les décline sur vos supports et votre site. Parlons-en lors d'un court appel.",
    },
    layout: "editorial",
    kicker: "Étude de cas · Logo et mascotte",
  },
  {
    slug: "freres-dencre",
    seo: {
      title: "Vidéo d'événement à Nice : Frères d'Encre | Diurn Studio",
      description: "Trois films verticaux et deux carrousels Instagram pour Frères d'Encre, salon de tatouage à Nice : l'équipe, une soirée flash, le Mama Shelter, Shadow et Hominum.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-freres-dencre.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/freres-dencre",
    },
    breadcrumb: "Frères d'Encre",
    cat: "Vidéo · Réseaux sociaux",
    kicker: "Étude de cas · Vidéo d'événement · 2026",
    h1: "Frères d'Encre : trois films d'événement pour un salon de tatouage à Nice",
    intro: "Un salon de tatouage vit autant de ses soirées que de ses rendez-vous. Pour Frères d'Encre, rue Arson à Nice, j'ai filmé et monté trois vidéos verticales&nbsp;: le portrait de l'équipe, une soirée flash au PAM et l'événement de début d'année au Mama Shelter. J'ai aussi conçu les carrousels de présentation de deux tatoueurs du salon, Shadow et Hominum. Des formats pensés pour Instagram, qui montrent les artistes au travail.",
    hero: {
      src: "/img/realisations/freres-dencre/triptyque-nb.webp",
      alt: "Trois films côte à côte : un tatoueur en noir et blanc, un tatouage en cours pendant la soirée flash, un cocktail servi au bar du Mama Shelter",
      width: 1518,
      height: 900,
      video: "/img/realisations/freres-dencre/triptyque-nb.mp4",
      poster: "/img/realisations/freres-dencre/triptyque-nb.webp",
      videoWidth: 1518,
      videoHeight: 900,
      videoAlt: "Extraits des trois films Frères d'Encre, côte à côte : le portrait de l'équipe, la soirée flash au PAM et l'événement au Mama Shelter",
    },
    facts: [
      { label: "Client", value: "Frères d'Encre" },
      { label: "Secteur", value: "Salon de tatouage, Nice" },
      { label: "Prestations", value: "Tournage · Montage · Carrousels Instagram" },
      { label: "Année", value: "2026" },
    ],
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Frères d'Encre réunit plusieurs artistes tatoueurs, rue Arson à Nice. Le salon organise des soirées hors les murs&nbsp;: des flashs, des rencontres, des événements avec d'autres lieux de la ville.",
              "L'objectif&nbsp;: garder une trace de ces soirées et les faire vivre sur les réseaux, avec des films courts, au format du téléphone.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: ["Tournage", "Montage", "Format vertical 9:16", "Carrousels de présentation", "Publication sur Instagram"],
            note: "Filmé et monté par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "3 films", label: "l'équipe, une soirée flash et un événement" },
              { value: "2 min 08", label: "de montage au total" },
              { value: "13 visuels", label: "pour les carrousels de Shadow et d'Hominum" },
            ],
          },
        ],
      },
      {
        type: "chapter",
        num: "01",
        label: "La team",
        heading: "Un portrait de l'équipe en treize secondes.",
        paragraphs: [
          "Un film court en noir et blanc, tourné au grand angle devant le salon&nbsp;: un plan par artiste, des mouvements rapides, une image qui accroche dès la première seconde.",
        ],
        images: [
          { src: "/img/realisations/freres-dencre/film-la-team-nb.webp", video: "/img/realisations/freres-dencre/film-la-team-nb.mp4", display: 400, alt: "Film en noir et blanc : les artistes de Frères d'Encre filmés au grand angle devant le salon", width: 720, height: 1280 },
        ],
      },
      {
        type: "chapter",
        num: "02",
        label: "La soirée flash",
        heading: "Une soirée flash au PAM.",
        paragraphs: [
          "Pendant une soirée flash, les artistes tatouent des motifs dessinés à l'avance, l'un après l'autre. J'étais là pour tout capturer&nbsp;: les mains, les machines, les dessins qui apparaissent sur la peau, l'ambiance de la salle.",
          "Le montage suit le rythme de la soirée, de l'arrivée jusqu'aux derniers tatouages.",
        ],
        images: [
          { src: "/img/realisations/freres-dencre/film-soiree-flash-pam-nb.webp", video: "/img/realisations/freres-dencre/film-soiree-flash-pam-nb.mp4", display: 400, alt: "Film de la soirée flash au PAM : les tatoueurs de Frères d'Encre au travail, les motifs sur la peau", width: 720, height: 1280 },
        ],
      },
      {
        type: "chapter",
        num: "03",
        label: "Le Mama Shelter",
        heading: "L'événement de début d'année.",
        paragraphs: [
          "L'équipe a ouvert l'année à l'hôtel Mama Shelter, à Nice. Le film commence dans la rue, entre dans le hall, puis s'attarde au bar&nbsp;: les cocktails, la salle, les artistes ensemble.",
        ],
        images: [
          { src: "/img/realisations/freres-dencre/film-mama-shelter-nb.webp", video: "/img/realisations/freres-dencre/film-mama-shelter-nb.mp4", display: 400, alt: "Film de l'événement au Mama Shelter : l'arrivée, le bar, les cocktails et l'équipe Frères d'Encre", width: 720, height: 1280 },
        ],
      },
      {
        type: "chapter",
        num: "04",
        label: "Shadow",
        heading: "Prendre rendez-vous, en cinq étapes.",
        paragraphs: [
          "Shadow tatoue en réalisme noir et gris chez Frères d'Encre. Pour répondre à la question qu'on lui pose le plus, «&nbsp;comment ça se passe&nbsp;?&nbsp;», j'ai conçu un carrousel de six visuels au format Instagram.",
          "Une couverture, puis cinq étapes&nbsp;: envoyer un message, valider le projet, fixer la date et les arrhes, le jour J, et l'histoire qui mérite d'être gravée. Ses propres tatouages en fond, des chiffres cerclés et une écriture manuscrite pour garder la voix de l'artiste. L'étape du jour J est une courte vidéo.",
        ],
        images: [
          { src: "/img/realisations/freres-dencre/shadow-00-couverture.webp", alt: "Couverture du carrousel : Shadow, réalisme noir et gris, Prendre rendez-vous", width: 1080, height: 1350 },
          { src: "/img/realisations/freres-dencre/shadow-01-message.webp", alt: "Étape 01 : Envoie-moi un message, sur un tatouage de Vierge en noir et gris", width: 1080, height: 1350 },
          { src: "/img/realisations/freres-dencre/shadow-02-projet.webp", alt: "Étape 02 : On valide ton projet, sur un tatouage de tigre", width: 1080, height: 1350 },
          { src: "/img/realisations/freres-dencre/shadow-03-date.webp", alt: "Étape 03 : Prise de date et d'arrhes, sur un tatouage de samouraï", width: 1080, height: 1350 },
          { src: "/img/realisations/freres-dencre/shadow-04-le-jour-j.webp", video: "/img/realisations/freres-dencre/shadow-04-le-jour-j.mp4", alt: "Étape 04 : Le jour J, Shadow prépare la séance au salon", width: 720, height: 900 },
          { src: "/img/realisations/freres-dencre/shadow-05-histoire.webp", alt: "Étape 05 : Ton histoire mérite d'être gravée, Shadow au travail", width: 1080, height: 1350 },
        ],
      },
      {
        type: "chapter",
        num: "05",
        label: "Hominum",
        heading: "Un univers old school, sur papier kraft.",
        paragraphs: [
          "Ben, alias Hominum, tatoue en old school et en traditionnel. Son univers vient des légendes médiévales, de la dark fantasy et des jeux de rôle. Sa présentation devait lui ressembler&nbsp;: sept visuels sur un papier kraft, une écriture à la main et des puces rouges.",
          "Le logo, puis qui il est, d'où vient son univers, ses styles, sa façon de travailler et comment le contacter. Le troisième visuel est une courte vidéo d'un tatouage en cours.",
        ],
        images: [
          { src: "/img/realisations/freres-dencre/hominum-01-logo.webp", alt: "Couverture du carrousel : le logo Hominum Tattoo, un œil entre les deux mots, sur papier kraft", width: 1440, height: 1920 },
          { src: "/img/realisations/freres-dencre/hominum-02-salut.webp", alt: "« Salut, moi c'est Ben » : Hominum au travail et sa présentation", width: 1440, height: 1920 },
          { src: "/img/realisations/freres-dencre/hominum-03-univers.webp", video: "/img/realisations/freres-dencre/hominum-03-univers.mp4", alt: "Son univers : un tatouage de heaume de chevalier, filmé en cours", width: 720, height: 960 },
          { src: "/img/realisations/freres-dencre/hominum-04-styles.webp", alt: "Ses styles : un tatouage traditionnel en couleur, un visage de femme aux ailes de chauve-souris", width: 1440, height: 1920 },
          { src: "/img/realisations/freres-dencre/hominum-05-objectif.webp", alt: "Son objectif : créer des tatouages qui comptent, à côté d'un cœur anatomique en noir et gris", width: 1440, height: 1920 },
          { src: "/img/realisations/freres-dencre/hominum-06-bienvenue.webp", alt: "« Bienvenue à toi » : un tatouage de magicien en couleur", width: 1440, height: 1920 },
          { src: "/img/realisations/freres-dencre/hominum-07-contact.webp", display: 560, alt: "Dernier visuel : comment le contacter, et les icônes pour aimer, commenter, enregistrer et partager", width: 1440, height: 1920 },
        ],
      },
      {
        type: "chapter",
        num: "06",
        label: "Les images",
        heading: "Des images qui tiennent seules.",
        paragraphs: [
          "Chaque film est publié en Reel sur Instagram, avec le salon et les artistes identifiés&nbsp;: il touche leur public autant que le mien. Arrêtés sur une image, les plans tiennent seuls.",
        ],
        images: [
          { src: "/img/realisations/freres-dencre/image-pam-artiste.webp", alt: "Un tatoueur de Frères d'Encre au travail pendant la soirée flash", width: 720, height: 1280 },
          { src: "/img/realisations/freres-dencre/image-pam-flash.webp", alt: "Un motif de flash tout juste tatoué sur un avant-bras", width: 720, height: 1280 },
          { src: "/img/realisations/freres-dencre/image-mama-bar.webp", alt: "Un cocktail levé au bar du Mama Shelter, sous les guirlandes lumineuses", width: 720, height: 1280 },
          { src: "/img/realisations/freres-dencre/image-mama-cocktail.webp", alt: "Une feuille de menthe posée sur un cocktail au Mama Shelter", width: 720, height: 1280 },
        ],
      },
      {
        type: "chapter",
        num: "05",
        label: "Le résultat",
        heading: "La vie du salon, au format du téléphone.",
        paragraphs: [
          "Trois films courts et deux carrousels qui montrent l'équipe au travail, les soirées du salon et les artistes, chacun dans son univers, prêts pour les réseaux.",
          "La vidéo prolonge une marque&nbsp;: elle montre les gens et l'ambiance qu'un logo ne peut pas dire. C'est ce que je propose aussi aux commerces et aux événements de Nice, à côté de l'<a href=\"/identite-de-marque\">identité de marque</a> et du site.",
        ],
      },
    ],
    related: [
      { kicker: "Le studio", title: "Studio de design à Nice", href: "/studio-design-nice" },
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le service", title: "Création de site internet", href: "/creation-site-internet-nice" },
    ],
    cta: {
      heading: "Vous organisez un événement à Nice ?",
      text: "Je filme et je monte la vidéo, au format des réseaux, pour que votre soirée vive après la soirée. Parlons-en lors d'un court appel.",
    },
    layout: "editorial",
  },
  {
    slug: "tournoi-judo-monaco",
    seo: {
      title: "Affiche du Tournoi de Judo de Monaco | Diurn Studio",
      description: "L'identité du 24e Tournoi International de Judo de Monaco (2017) : l'affiche, le carton d'invitation et Le Mag', le magazine officiel de 20 pages.",
      ogImage: "https://www.diurnstudio.fr/img/og/realisation-tournoi-judo-monaco.jpg",
      canonical: "https://www.diurnstudio.fr/realisations/tournoi-judo-monaco",
    },
    breadcrumb: "Tournoi International de Judo de Monaco",
    cat: "Affiche & édition",
    h1: "Tournoi International de Judo de Monaco : l'affiche, l'invitation et le magazine",
    intro: "Un tournoi international se voit aussi dans la rue. Pour la 24e édition du Tournoi International de Judo de Monaco (Trophée Gérard Bertrand, 2017), j'ai conçu l'affiche, en portrait et en paysage, le carton d'invitation de la Fédération Monégasque de Judo, puis Le Mag', le magazine officiel de 20 pages. Les mêmes règles d'un support à l'autre.",
    hero: { src: "/img/realisations/tournoi-judo-monaco/affiche-stade-louis-ii.webp", alt: "L'affiche du 24e Tournoi International de Judo de Monaco en grand format, près d'un escalier vitré", width: 2000, height: 2000 },
    facts: [
      { label: "Événement", value: "24<sup>e</sup> Tournoi International de Judo de Monaco" },
      { label: "Année", value: "2017" },
      { label: "Prestations", value: "Affiche · Carton d'invitation · Magazine · Direction artistique" },
      { label: "Supports", value: "Affichage urbain, invitation, magazine officiel (20 pages A4)" },
    ],
    sections: [
      {
        type: "brief",
        label: "Le projet en bref",
        panels: [
          {
            title: "Informations",
            paragraphs: [
              "Un tournoi international se voit aussi dans la rue. L'affiche devait tenir aussi bien sur un panneau urbain de la Principauté qu'en grand format sur place. Le carton d'invitation et le magazine officiel devaient porter la même image.",
            ],
          },
          {
            title: "Ce que j'ai fait",
            list: ["Affiche, portrait et paysage", "Carton d'invitation", "Magazine de 20 pages", "Direction artistique"],
            note: "Conçu par Jérémy Bendenoun, fondateur de Diurn Studio.",
          },
          {
            title: "En chiffres",
            figures: [
              { value: "24<sup>e</sup>", label: "édition du Tournoi International de Judo de Monaco" },
              { value: "3 supports", label: "l'affiche, l'invitation et le magazine, menés jusqu'au bon à tirer" },
              { value: "20 pages", label: "pour Le Mag', le magazine officiel" },
            ],
          },
        ],
        images: [
          { src: "/img/realisations/tournoi-judo-monaco/affiche-portrait.webp", alt: "L'affiche du tournoi au format portrait, posée contre un mur beige", width: 1080, height: 1080 },
        ],
      },
      {
        type: "chapter",
        num: "01",
        label: "L'affiche",
        heading: "Une affiche lisible de loin.",
        paragraphs: [
          "Une prise de judo en noir et blanc sur le rouge et blanc de Monaco, puis trois informations bien détachées&nbsp;: le nom du tournoi, la date du dimanche 10 décembre 2017 et la salle omnisports du Stade Louis II.",
          "L'affiche existe en portrait et en paysage. La date, le lieu et l'entrée gratuite restent à la même place dans les deux formats&nbsp;: on les trouve d'un coup d'œil.",
        ],
        images: [
          { src: "/img/realisations/tournoi-judo-monaco/affiche-paysage.webp", alt: "La version paysage de l'affiche, posée contre un mur", width: 1080, height: 1080 },
          { src: "/img/projets/tijm-affiche.webp", alt: "Affiche à plat du 24e Tournoi International de Judo de Monaco", width: 1000, height: 1415 },
          { src: "/img/projets/tijm-1.webp", alt: "Affiche du tournoi sur un panneau urbain à Monaco", width: 864, height: 1222 },
        ],
      },
      {
        type: "chapter",
        num: "02",
        label: "L'invitation",
        heading: "Le carton d'invitation.",
        paragraphs: [
          "La Fédération Monégasque de Judo invite ses partenaires et ses officiels. Le carton reprend l'affiche d'un côté. De l'autre&nbsp;: le mot d'invitation, le logo du tournoi, le Trophée Gérard Bertrand, les partenaires et un QR code.",
        ],
        images: [
          { src: "/img/realisations/tournoi-judo-monaco/carton-invitation.webp", alt: "Le carton d'invitation du tournoi, recto et verso : l'affiche, le logo TIJM et les partenaires", width: 1080, height: 1080 },
        ],
      },
      {
        type: "chapter",
        num: "03",
        label: "Le magazine",
        heading: "Le Mag', 20 pages au format A4.",
        paragraphs: [
          "La couverture reprend l'affiche. À l'intérieur&nbsp;: le mot du Prince et celui du président, le programme de la journée, le retour sur la 23<sup>e</sup> édition et ses combats, puis la vie du club, des seniors aux minimes.",
          "Chaque rubrique a sa couleur&nbsp;: le bleu nuit et l'or pour le tournoi, le blanc pour la vie du club. Les photos de combat passent en noir et blanc pour que les titres et les résultats restent lisibles.",
        ],
        images: [
          { src: "/img/realisations/tournoi-judo-monaco/magazine-couverture.webp", alt: "Couverture de Le Mag', le magazine officiel du 24e tournoi", width: 1076, height: 1521 },
          { src: "/img/realisations/tournoi-judo-monaco/magazine-double-page.webp", alt: "Double page du magazine : le retour sur la 23e édition et les combats", width: 2300, height: 1650 },
          { src: "/img/realisations/tournoi-judo-monaco/magazine-finales.webp", alt: "Double page du magazine : les finales de l'édition 2016, catégorie par catégorie", width: 2152, height: 1521 },
          { src: "/img/realisations/tournoi-judo-monaco/magazine-juniors-cadets.webp", alt: "Double page du magazine : la saison des juniors et des cadets du Judo Club de Monaco", width: 2152, height: 1521 },
        ],
      },
      {
        type: "chapter",
        num: "04",
        label: "L'identité",
        heading: "Trois couleurs, deux traitements photo.",
        paragraphs: [
          "Le bleu nuit, l'or et le bordeaux tiennent ensemble l'affiche, l'invitation et le magazine. Les photos de combat sont soit en noir et blanc, soit teintées de bordeaux&nbsp;: le public reconnaît l'événement partout où il le croise.",
        ],
        palette: [
          { name: "Bleu nuit", hex: "#021D4A", role: "Fonds du magazine, textes", dark: true },
          { name: "Or", hex: "#CFB077", role: "Titres, date, accents" },
          { name: "Bordeaux", hex: "#8A2432", role: "Rouge de Monaco, photos teintées", dark: true },
        ],
        images: [
          { src: "/img/realisations/tournoi-judo-monaco/photo-rouge.webp", alt: "Une projection de judo, la photo teintée de bordeaux", width: 1600, height: 1600 },
          { src: "/img/projets/tijm-4.webp", alt: "Combat de judo en noir et blanc, Tournoi International de Judo de Monaco", width: 1000, height: 666 },
        ],
      },
      {
        type: "chapter",
        num: "05",
        label: "L'impression",
        heading: "Un suivi jusqu'au bon à tirer.",
        paragraphs: [
          "Chaque support a été mené jusqu'à la validation finale avant impression, pour que le résultat imprimé soit fidèle à la maquette.",
        ],
      },
      {
        type: "chapter",
        num: "06",
        label: "Le résultat",
        heading: "Une même identité, de l'affiche au magazine.",
        paragraphs: [
          "Une affiche, une invitation et un magazine qui parlent d'une seule voix, menés jusqu'au bon à tirer.",
          "Un événement impose une date qui ne bouge pas et des supports très différents à tenir ensemble. C'est la même méthode que j'applique en <a href=\"/creation-site-internet-nice\">création de site internet</a>, à Monaco comme sur toute la Côte d'Azur, quand un site doit être en ligne pour un lancement.",
        ],
      },
    ],
    related: [
      { kicker: "Le service", title: "Création d'identité de marque", href: "/identite-de-marque" },
      { kicker: "Le service", title: "Création de site internet", href: "/creation-site-internet-nice" },
      { kicker: "Le studio", title: "Studio de design à Nice", href: "/studio-design-nice" },
    ],
    cta: {
      heading: "Vous organisez un événement ?",
      text: "Affiche, programme, magazine ou site de l'événement : je conçois des supports cohérents et je les suis jusqu'à l'impression ou la mise en ligne. Parlons-en lors d'un court appel.",
    },
    layout: "editorial",
    kicker: "Étude de cas · Affiche et édition · 2017",
  },
];
