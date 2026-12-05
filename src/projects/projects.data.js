// ============================================================
//  Données des projets — SOURCE UNIQUE
// ============================================================
// Tout un projet (carte de la grille + fiche de la modale) est décrit ici,
// dans un seul objet. Pour AJOUTER UN PROJET : copie un bloc ci-dessous,
// change les valeurs, mets les images dans public/img/projets/, puis
// `git push`. Rien d'autre à toucher (la modale est générée depuis ces data).
//
// Champs d'une carte : id, kind, title, cat, tags, img.
//   - tags  : catégories de filtre (voir `filters` plus bas).
//   - group : (optionnel) "labo" pour un projet personnel ou de formation.
//             Plus utilisé depuis le tri de déc. 2026 : seuls les projets
//             clients et les projets du studio sont montrés.
//   - kind "modal" → ouvre la fiche `detail` ci-dessous.
//   - kind "link"  → renvoie vers une autre page (lien externe).
//   - video : (optionnel) { src, poster, width, height } : film muet en
//             boucle dans la tuile, à la place de l'image (format 4:3).
//
// Champs d'une fiche `detail` (projets "modal") :
//   - cat     : (optionnel) titre de catégorie dans la fiche, sinon reprend `cat`.
//   - stack   : étiquettes techniques affichées en haut de la fiche.
//   - body    : paragraphes (le HTML <strong> est autorisé).
//   - links   : (optionnel) boutons (démo, GitHub, site en ligne…).
//   - gallery : { screens, images[] }. screens:true = rendu "captures encadrées".

export const filters = [
  { id: "all", label: "Tout" },
  { id: "web", label: "Sites web" },
  { id: "identite", label: "Identité & logo" },
  { id: "edition", label: "Édition & affiche" },
  { id: "video", label: "Vidéo" },
];

export const projects = [
  {
    id: "duova",
    kind: "modal",
    cardHref: "/realisations/duova",
    title: "Duova",
    cat: "Projet du studio · Marque et logiciel",
    line: "Un projet de création se perd vite entre les mails, les WeTransfer et les messages : le client ne sait plus quoi valider. Duova rassemble tout dans un seul lien. J'en ai trouvé le nom, dessiné la marque et codé l'outil, pour que le studio propose et que le client valide, pièce par pièce.",
    tags: ["web", "identite"],
    tone: "bleu",
    img: {
      src: "/img/projets-mosaique/duova-bleu-hd.webp",
      alt: "Symbole Duova, deux strates en bleu clair sur le bleu roi",
      width: 2400,
      height: 1200,
    },
    video: {
      src: "/img/realisations/duova/tuile-duova.mp4",
      poster: "/img/realisations/duova/tuile-duova-poster.webp",
      width: 1200,
      height: 900,
    },
    detail: {
      cat: "Projet du studio",
      stack: ["Nom", "Identité", "Interface", "Développement", "Films d'animation"],
      sections: [
        { heading: "Contexte", text: "Un projet de création vit partout à la fois : les mails, les WeTransfer, les PDF annotés, les messages. Le client ne sait plus quoi valider, le studio ne sait plus ce qui a été dit." },
        { heading: "Objectifs", text: "Un espace client où tout se retrouve au même endroit, avec une marque calme et nette qui inspire confiance à un client qui n'est pas du métier." },
        { heading: "Ce que j'ai réalisé", text: "Tout, du nom au code : le nom (duo + nova), le symbole en deux strates, la palette, la typographie, l'interface, le développement et les deux films de présentation." },
        { heading: "Résultat", text: "Duova est en ligne sur duova.fr depuis le 26 septembre 2026, en bêta ouverte. Chaque nouveau client de Diurn Studio y aura son espace projet." },
      ],
      links: [{ href: "https://duova.fr", label: "Voir duova.fr" }],
      gallery: {
        screens: false,
        images: [
          { src: "/img/realisations/duova/logo.webp", alt: "Le logo Duova en crème sur le bleu roi", width: 1800, height: 1125 },
          { src: "/img/realisations/duova/dash.webp", alt: "Le tableau de bord de Duova sur ordinateur", width: 1800, height: 1181 },
          { src: "/img/realisations/duova/phones.webp", alt: "Trois écrans de Duova vus par le client sur téléphone", width: 1800, height: 1238 },
          { src: "/img/realisations/duova/construction.webp", alt: "Construction du symbole Duova", width: 1800, height: 1125 },
        ],
      },
    },
  },
  {
    id: "diurnstudio",
    kind: "modal",
    cardHref: "/realisations/diurn-studio",
    title: "Diurn Studio",
    cat: "Projet du studio · Identité de marque",
    line: "Un studio qui dessine des marques doit d'abord savoir dire la sienne. Pour Diurn Studio, j'ai choisi le nom, pris pour emblème le gypaète barbu, rapace du jour, et posé le bleu de Nice et d'Yves Klein, puis j'ai codé le site qui porte le tout.",
    tags: ["identite", "web"],
    tone: "bleu",
    img: {
      src: "/img/realisations/diurn-studio/tuile-v3.webp",
      alt: "Les cartes de visite Diurn Studio en papier coton bleu, le gypaète et le nom imprimés en crème",
      width: 1200,
      height: 900,
    },
    detail: {
      cat: "Projet du studio",
      stack: ["Nom", "Identité", "Direction artistique", "Site"],
      sections: [
        { heading: "Contexte", text: "En lançant Diurn Studio en 2026, il fallait une marque à la hauteur de ce que je propose aux autres : une marque qui fait ressentir quelque chose." },
        { heading: "Ce que j'ai réalisé", text: "Le nom (diurne, du jour), l'emblème du gypaète barbu, le nom en Hello Paris, le Bleu Diurn, la matière du bleu papier et le site." },
        { heading: "Résultat", text: "Une seule voix partout : le site, les réseaux, les e-mails et les supports du studio." },
      ],
      links: [{ href: "/realisations/diurn-studio", label: "Lire l'étude de cas" }],
      gallery: {
        screens: false,
        images: [
          { src: "/img/realisations/diurn-studio/hero-v3.webp", alt: "Deux cartes de visite en papier coton bleu : le gypaète et Diurn Studio imprimés en crème au recto, les coordonnées au verso", width: 1536, height: 1024 },
          { src: "/img/realisations/diurn-studio/situation-plaque-v3.webp", alt: "Plaque en laiton gravée du logo Diurn Studio, le gypaète et le nom", width: 1536, height: 1024 },
        ],
      },
    },
  },
  {
    id: "beautycorner",
    kind: "modal",
    cardHref: "/realisations/beauty-corner",
    title: "Beauty Corner",
    cat: "Site internet",
    line: "Avant une dermopigmentation des sourcils, une cliente veut voir des résultats et lire des avis. Pour Alexandra, esthéticienne à Nice depuis vingt ans, j'ai conçu et codé un site qui rassure : des avant/après à faire glisser, ses avis Google et la réservation Planity.",
    tags: ["web"],
    tone: "bleu",
    img: {
      src: "/img/projets-mosaique/bcorner-mockup-bleu-hd.webp",
      alt: "Aperçu du site The Beauty Corner by Alex, institut de beauté à Nice, sur ordinateur et mobile",
      width: 2160,
      height: 2160,
    },
    detail: {
      cat: "Site internet",
      stack: ["Design web", "Développement", "Espace admin", "Supabase", "SEO local"],
      sections: [
        { heading: "Contexte", text: "Alexandra, esthéticienne depuis 20 ans et spécialiste de la dermopigmentation des sourcils, tient un institut à Nice. Ses clientes la découvraient sur Instagram et réservaient sur Planity, mais il lui manquait un site à elle." },
        { heading: "Objectifs", text: "Un site qui lui ressemble, qui rassure avant une prestation comme la dermopigmentation, qu'elle puisse mettre à jour seule, et qui l'aide à être mieux trouvée sur Google." },
        { heading: "Ce que j'ai réalisé", text: "Un site codé sur mesure à partir de son logo, des avant/après interactifs, la réservation reliée à Planity, ses avis Google mis en avant, et un espace d'administration sur Supabase pour gérer ses photos en toute autonomie." },
        { heading: "Résultat", text: "Livré en deux semaines, le site est à son nom et elle le met à jour seule. « Je suis ravie de mon site internet, à mon image et très complet », dit-elle dans son avis Google." },
      ],
      links: [{ href: "https://thebeautycornerbyalex.fr", label: "Voir le site en ligne" }],
      gallery: {
        screens: false,
        images: [
          { src: "/img/projets/bcorner-mockup.webp", alt: "Le site The Beauty Corner by Alex présenté sur ordinateur et mobile", width: 1080, height: 1080 },
          { src: "/img/projets/bcorner-2.webp", alt: "Section des prestations de l'institut, soirée beauté entre amies", width: 1543, height: 753 },
          { src: "/img/projets/bcorner-avant-apres.webp", alt: "Comparateur avant/après du site The Beauty Corner, curseur à faire glisser", width: 974, height: 784 },
        ],
      },
    },
  },
  {
    id: "gdunan",
    kind: "modal",
    cardHref: "/realisations/gdunan",
    title: "Gdunan",
    cat: "Identité · Site web",
    line: "Gdunan, architecte d'intérieur à Nice, travaillait la matière et le geste : son image devait leur laisser la place. J'avais dessiné un monogramme réduit à l'essentiel, imprimé en relief sans encre sur sa carte, et le site qui montrait son travail au plus près de la matière.",
    tags: ["web", "identite"],
    tone: "nb",
    img: {
      src: "/img/projets-mosaique/gd-2-nb-hd.webp",
      alt: "Site internet Gdunan présenté sur un ordinateur portable",
      width: 1600,
      height: 1600,
    },
    detail: {
      stack: ["Logo", "Site web", "Carte gaufrée", "Shooting photo"],
      sections: [
        { heading: "Contexte", text: "Gdunan était la marque d'un architecte d'intérieur niçois (appartements, commerces, rénovations) qui mettait en avant la matière et le geste. Le projet couvre toute son image, du logo au site internet." },
        { heading: "Objectifs", text: "Une identité épurée et cohérente sur tous les supports, du web au print, qui met la matière au premier plan." },
        { heading: "Ce que j'ai réalisé", text: "Un monogramme « GD » épuré, la conception et la direction artistique du site internet, une carte de visite gaufrée à froid, sans encre, et un shooting photo dédié à son travail." },
        { heading: "Résultat", text: "Une identité utilisée du site à la papeterie, avec des photos sombres et texturées centrées sur la matière." },
      ],
      gallery: {
        screens: false,
        images: [
          { src: "/img/projets/gd-1.webp", alt: "Composition de marque Gdunan avec le monogramme GD", width: 1080, height: 1350 },
          { src: "/img/projets/gd-2.webp", alt: "Site internet Gdunan sur ordinateur portable", width: 1080, height: 1080 },
          { src: "/img/projets/gd-3.webp", alt: "Site internet Gdunan sur mobile", width: 1600, height: 900 },
          { src: "/img/projets/gd-4.webp", alt: "Carte de visite gaufrée avec le monogramme GD", width: 1080, height: 1080 },
          { src: "/img/projets/gd-5.webp", alt: "Macro du travail de la matière, shooting", width: 1080, height: 1350 },
        ],
      },
    },
  },
  {
    id: "tijm",
    kind: "modal",
    cardHref: "/realisations/tournoi-judo-monaco",
    title: "TijM",
    cat: "Affiche & édition",
    line: "Un tournoi international se voit aussi dans la rue. Pour le Tournoi International de Judo de Monaco, j'ai conçu une affiche lisible de loin, de l'abribus au Stade Louis II, puis le magazine officiel, pour que le public reconnaisse l'événement partout où il le croise.",
    tags: ["edition"],
    tone: "bleu",
    img: {
      src: "/img/projets-mosaique/tijm-4-bleu-hd.webp",
      alt: "Combat de judo en noir et blanc, Tournoi International de Judo de Monaco",
      width: 2400,
      height: 1598,
    },
    detail: {
      title: "TijM 2017",
      stack: ["Affiche", "Mise en page", "Magazine", "Direction artistique"],
      sections: [
        { heading: "Contexte", text: "Identité visuelle du 24<sup>e</sup> Tournoi International de Judo de Monaco (Trophée Gérard Bertrand, 2017)." },
        { heading: "Objectifs", text: "Une affiche qui tienne aussi bien sur un panneau urbain de la Principauté que dans le hall du Stade Louis II, et un magazine officiel pour accompagner l'événement." },
        { heading: "Ce que j'ai réalisé", text: "L'affiche, puis la conception et la mise en page du magazine officiel : doubles pages, hiérarchie typographique et intégration des photographies de combat." },
        { heading: "Résultat", text: "Une identité cohérente de l'affiche à l'invitation et au magazine, menée jusqu'au bon à tirer." },
      ],
      gallery: {
        screens: false,
        images: [
          { src: "/img/projets/tijm-affiche.webp", alt: "Affiche à plat du 24e Tournoi International de Judo de Monaco", width: 1000, height: 1415 },
          { src: "/img/realisations/tournoi-judo-monaco/carton-invitation.webp", alt: "Le carton d'invitation du tournoi, recto et verso", width: 1080, height: 1080 },
          { src: "/img/realisations/tournoi-judo-monaco/magazine-double-page.webp", alt: "Double page du magazine officiel du tournoi", width: 2300, height: 1650 },
          { src: "/img/projets/tijm-4.webp", alt: "Photographie de combat de judo en noir et blanc", width: 1000, height: 666 },
        ],
      },
    },
  },
  {
    id: "freres-dencre",
    kind: "modal",
    cardHref: "/realisations/freres-dencre",
    title: "Frères d'Encre",
    cat: "Vidéo · Réseaux sociaux",
    line: "Un salon de tatouage vit autant de ses soirées que de ses rendez-vous. Pour Frères d'Encre, à Nice, j'ai filmé et monté trois vidéos verticales : le portrait de l'équipe, une soirée flash au PAM et l'événement au Mama Shelter.",
    tags: ["video"],
    tone: "bleu",
    img: {
      src: "/img/realisations/freres-dencre/tuile-freres-dencre-nb.webp",
      alt: "Trois plans des films Frères d'Encre côte à côte : un tatoueur, un tatouage en cours, un cocktail au Mama Shelter",
      width: 1200,
      height: 900,
    },
    video: {
      src: "/img/realisations/freres-dencre/tuile-freres-dencre-nb.mp4",
      poster: "/img/realisations/freres-dencre/tuile-freres-dencre-nb.webp",
      width: 1200,
      height: 900,
    },
    detail: {
      stack: ["Tournage", "Montage", "Format vertical", "Carrousel", "Instagram"],
      sections: [
        { heading: "Contexte", text: "Frères d'Encre, salon de tatouage rue Arson à Nice, organise des soirées hors les murs : des flashs, des rencontres, des événements." },
        { heading: "Objectifs", text: "Garder une trace de ces soirées et les faire vivre sur les réseaux, avec des films courts au format du téléphone." },
        { heading: "Ce que j'ai réalisé", text: "Le tournage et le montage de trois films verticaux : le portrait de l'équipe, la soirée flash au PAM et l'événement de début d'année au Mama Shelter, publiés en Reels sur Instagram. Et les carrousels de présentation de deux tatoueurs du salon, Shadow et Hominum." },
        { heading: "Résultat", text: "Trois films courts qui montrent l'équipe au travail et la vie du salon, prêts pour les réseaux." },
      ],
      gallery: {
        screens: false,
        images: [
          { src: "/img/realisations/freres-dencre/image-pam-artiste.webp", alt: "Un tatoueur de Frères d'Encre au travail pendant la soirée flash", width: 720, height: 1280 },
          { src: "/img/realisations/freres-dencre/image-pam-flash.webp", alt: "Un motif de flash tout juste tatoué", width: 720, height: 1280 },
          { src: "/img/realisations/freres-dencre/image-mama-tshirt.webp", alt: "Un artiste de Frères d'Encre au bar du Mama Shelter, le t-shirt du salon dans le dos", width: 720, height: 1280 },
        ],
      },
    },
  },
  {
    id: "azureco",
    kind: "modal",
    cardHref: "/realisations/pressing-azur-eco",
    title: "Azur Eco",
    cat: "Logo · Mascotte",
    line: "Un pressing de quartier, on le choisit parce qu'on s'en souvient. Pour Azur Eco, à Nice, j'ai créé une mascotte inspirée des dessins animés des années 30, chapeau et nœud papillon, et des lettres dessinées pour elle : un visage qu'on retrouve sur chaque étiquette.",
    tags: ["identite"],
    tone: "creme",
    img: {
      src: "/img/projets-mosaique/az-5-creme-hd-v2.webp",
      alt: "Emblème du Pressing Azur Eco",
      width: 2400,
      height: 1200,
    },
    detail: {
      stack: ["Logo", "Mascotte", "Recherche typo", "Étiquette"],
      sections: [
        { heading: "Contexte", text: "Création du logo de Pressing Azur Eco, dans un univers de mascotte rétro inspiré du style « rubber hose » des années 30." },
        { heading: "Objectifs", text: "Donner au pressing un personnage joyeux, facile à retenir, et une typographie à lui." },
        { heading: "Ce que j'ai réalisé", text: "Une recherche typographique (un alphabet display sur mesure), la création d'un personnage-boîte, chapeau et nœud papillon, et sa mise en situation, notamment sur l'étiquette." },
        { heading: "Résultat", text: "Une mascotte malicieuse pour le pressing, dans une palette sauge, bleu nuit et crème." },
      ],
      gallery: {
        screens: false,
        images: [
          { src: "/img/realisations/pressing-azur-eco/mascotte.webp", alt: "La mascotte Azur Eco", width: 1024, height: 1024 },
          { src: "/img/realisations/pressing-azur-eco/logo.webp", alt: "Logo complet Pressing Azur Eco", width: 1080, height: 1350 },
          { src: "/img/realisations/pressing-azur-eco/embleme-clair.webp", alt: "Emblème Azur Eco", width: 1080, height: 1350 },
          { src: "/img/realisations/pressing-azur-eco/planche.webp", alt: "Planche : alphabet, couleurs et déclinaisons", width: 1080, height: 1350 },
          { src: "/img/realisations/pressing-azur-eco/tickets-de-depot-v2.webp", alt: "Tickets de dépôt Azur Eco, le logo et l'emblème", width: 2304, height: 1536 },
        ],
      },
    },
  },
  {
    id: "elo",
    kind: "modal",
    cardHref: "/realisations/elo-ab",
    title: "Elo Ab",
    cat: "Refonte · Couture",
    line: "Elo avait déjà un logo, mais rien n'y disait qu'elle était couturière. Je l'ai redessiné tout en rondeurs, l'aiguille et le fil glissés dans les lettres, jusqu'au ruban griffé cousu sur ses créations : son métier se lit d'un coup d'œil.",
    tags: ["identite"],
    tone: "creme",
    img: {
      src: "/img/projets-mosaique/elo-2-creme-hd.webp",
      alt: "Logo Elo posé sur du marbre avec un ruban gansé griffé",
      width: 1818,
      height: 1400,
    },
    detail: {
      stack: ["Logo", "Refonte", "Couture", "Direction artistique"],
      sections: [
        { heading: "Contexte", text: "Refonte de l'identité d'Elo Ab, couturière." },
        { heading: "Objectifs", text: "Une image à la fois artisanale et raffinée, qui parle directement de son métier." },
        { heading: "Ce que j'ai réalisé", text: "Un logotype arrondi où l'aiguille et le fil sont dessinés dans les lettres, sur une palette douce de crème et de noir, décliné jusqu'à un ruban gansé griffé « Elo »." },
        { heading: "Résultat", text: "Une marque qui s'applique aussi bien aux compositions florales qu'aux tissus." },
      ],
      gallery: {
        screens: false,
        images: [
          { src: "/img/projets/elo-1.webp", alt: "Logotype Elo Ab avec l'aiguille et le fil dans les lettres", width: 1006, height: 775 },
          { src: "/img/projets/elo-2.webp", alt: "Logo Elo sur marbre avec un ruban gansé griffé", width: 1184, height: 912 },
          { src: "/img/projets/elo-3.webp", alt: "Composition florale avec le logo Elo Ab", width: 1062, height: 1332 },
        ],
      },
    },
  },
  {
    id: "ewaflr",
    kind: "modal",
    cardHref: "/realisations/ewa-flr",
    title: "Ewa FLR",
    cat: "Identité de marque",
    line: "Une cheffe se fait connaître par sa cuisine : son image ne doit pas lui voler la vedette. Pour Ewa, j'ai dessiné un logotype vertical tout en finesse et choisi une seule couleur, le bleu béton, qui laisse les produits au premier plan, du menu jusqu'au tablier.",
    tags: ["identite"],
    tone: "nb",
    img: {
      src: "/img/projets-mosaique/ewa-5-nb-hd.webp",
      alt: "Univers de marque Ewa FLR : tote bag, menu et légumes de saison",
      width: 2102,
      height: 1400,
    },
    detail: {
      stack: ["Logo", "Charte graphique", "Papeterie", "Direction artistique"],
      sections: [
        { heading: "Contexte", text: "Création de l'identité de marque d'Ewa FLR, cheffe." },
        { heading: "Objectifs", text: "Une image de marque sobre et éditoriale, au service de sa cuisine." },
        { heading: "Ce que j'ai réalisé", text: "Un univers minimal et végétal, structuré autour d'un logotype vertical tout en finesse (Modenica light) et d'une couleur unique, le « bleu béton »." },
        { heading: "Résultat", text: "Une charte déclinée sur l'ensemble des supports : papeterie, carte de visite et tablier." },
      ],
      gallery: {
        screens: false,
        images: [
          { src: "/img/projets/ewa-5.webp", alt: "Univers de marque Ewa FLR : tote bag, menu et légumes de saison", width: 1264, height: 842 },
          { src: "/img/projets/ewa-1.webp", alt: "Image de situation : la cheffe Ewa avec une cagette de légumes", width: 1080, height: 1350 },
          { src: "/img/projets/ewa-2.webp", alt: "Cartes de visite recto-verso", width: 1600, height: 1200 },
          { src: "/img/projets/ewa-3.webp", alt: "Tablier bleu béton avec le logo", width: 1600, height: 1067 },
          { src: "/img/projets/ewa-4.webp", alt: "Planche d'identité : couleur, situation et typographie", width: 1600, height: 2263 },
        ],
      },
    },
  },
  {
    id: "sophiebluel",
    kind: "modal",
    title: "Atelier Chaux",
    cat: "Projet du studio · Site et back-office",
    line: "Un studio d'architecture intérieure veut montrer ses chantiers sans appeler un développeur à chaque ajout. Pour Atelier Chaux, un studio fictif imaginé par Diurn, j'ai dessiné un site éditorial et codé l'espace privé où il publie et retire ses projets lui-même.",
    tags: ["web"],
    tone: "bleu",
    img: {
      src: "/img/projets-mosaique/atelier-chaux-bleu-hd.webp",
      alt: "Atelier Chaux : galerie de projets d'architecture intérieure, filtrable par type",
      width: 2400,
      height: 1800,
    },
    detail: {
      cat: "Projet du studio · Site et back-office",
      tagline: "Le site d'un studio d'architecture intérieure, avec un espace privé pour publier ses projets sans développeur.",
      tech: ["html", "css", "javascript", "jwt"],
      sections: [
        { heading: "Contexte", text: "Atelier Chaux est un studio fictif d'architecture intérieure, imaginé par Diurn Studio pour montrer ce qu'un site d'architecte peut faire : identité, contenus, interface et code front, pensés ensemble." },
        { heading: "Objectifs", text: "Présenter les réalisations de façon éditoriale, donner envie de prendre contact, et laisser l'atelier gérer seul sa galerie : ajouter un chantier livré, retirer une ancienne référence, sans recharger la page." },
        { heading: "Direction artistique", text: "Une palette minérale (chaux, encre, terre cuite), une seule typographie et une grille décalée qui laisse respirer les images. Une accroche sobre qui dit ce que fait le studio, plutôt qu'un slogan." },
        { heading: "Ce que fait le site", text: "Galerie filtrable par type avec compteurs, fiche projet en plein écran navigable au clavier, connexion par jeton JWT, fenêtre d'administration avec ajout par glisser-déposer, aperçu, contrôle du format réel de l'image, et confirmation avant retrait." },
        { heading: "Qualité", text: "HTML, CSS et JavaScript sans framework. Dialogues natifs, focus visibles, messages lus par les lecteurs d'écran, mise en page pensée pour le mobile et respect des préférences de mouvement réduit." },
        { heading: "Perspectives", text: "Ajouter une fiche détaillée par projet (surface, matériaux, enjeu), gérer l'expiration du jeton de connexion et brancher le formulaire de contact sur un vrai envoi d'e-mail." },
      ],
      links: [
        { href: "https://sophiebluel-ten.vercel.app/", label: "Voir la démo" },
      ],
      gallery: {
        screens: true,
        images: [
          { src: "/img/projets/atelier-chaux-galerie.webp", alt: "Atelier Chaux : galerie publique filtrable par type de projet", width: 1440, height: 950 },
          { src: "/img/projets/atelier-chaux-edition.webp", alt: "Atelier Chaux : mode édition après connexion", width: 1440, height: 950 },
          { src: "/img/projets/atelier-chaux-gestion.webp", alt: "Atelier Chaux : fenêtre de gestion des projets publiés", width: 1440, height: 950 },
          { src: "/img/projets/atelier-chaux-connexion.webp", alt: "Atelier Chaux : page de connexion de l'espace atelier", width: 1440, height: 900 },
        ],
      },
    },
  },
];
