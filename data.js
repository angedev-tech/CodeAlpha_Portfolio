// Each pair contains the French and English versions of the same content.
const linkedin = "https://www.linkedin.com/in/koffi-angélo-edemnawo-861206448/";
const email = "edemnawokoffiangelo@email.com";
const github = "https://github.com/angedev-tech";
const sites = [
  "https://youth-connect-eight.vercel.app/",
  "https://angedev-tech.github.io/CodeAlpha_-Image-Gallery/",
  "https://solana-academy-mu.vercel.app/",
  "https://delicias-delices.vercel.app/",
  "https://ange-dev-tech.vercel.app/",
  "https://angedev-tech.github.io/CodeAlpha_Portfolio/",
];
const categories = [
  "Tous|All",
  "Applications web|Web apps",
  "Sites vitrines|Business sites",
  "Portfolio",
  "CodeAlpha",
];
const projects = [
  {
    name: "Youth Connect",
    repo: "YouthConnect",
    group: 1,
    stack: "HTML5 · CSS3 · JavaScript · Firebase",
    intro:
      "Un forum pour poser des questions, partager des ressources et apprendre entre jeunes francophones.|A forum where young French speakers ask questions, share resources and learn together.",
    role: "Interface responsive et interactions JavaScript.|Responsive layout and JavaScript interactions.",
    challenge:
      "Comment trouver un sujet précis sur un petit écran ?|How can mobile readers find a specific topic?",
    solution:
      "Les filtres regroupent les discussions par catégorie. La recherche permet de retrouver une question par mot-clé, auteur ou thème.|Category filters group discussions. Readers can find questions by keyword, author or topic.",
    lesson:
      "Hiérarchiser le titre, le sujet et les actions dans un espace réduit.|Prioritising headings, topics and actions in a small space.",
  },
  {
    name: "FrameFlow",
    repo: "CodeAlpha_-Image-Gallery",
    group: 4,
    stack: "HTML5 · CSS3 · JavaScript",
    intro:
      "Une galerie CodeAlpha pour explorer des collections et retrouver ses photos favorites.|A CodeAlpha gallery for exploring collections and saving favourite photos.",
    role: "Développement front-end de la galerie.|Front-end development of the gallery.",
    challenge:
      "Parcourir une série sans perdre sa sélection.|Browse a series without losing the current selection.",
    solution:
      "Les filtres réduisent la sélection et la visionneuse permet de passer d’une image à la suivante.|Filters narrow the selection and a lightbox lets visitors step through images.",
    lesson:
      "Synchroniser la vue agrandie et la grille filtrée.|Keeping the enlarged view in sync with the filtered grid.",
  },
  {
    name: "Solana Academy",
    repo: "solana-academy",
    group: 1,
    stack: "Next.js · Solana Devnet",
    intro:
      "Un parcours par missions pour découvrir Solana et passer de la théorie à la pratique.|A mission-based introduction to Solana that connects theory with practice.",
    role: "Participation à l’interface et au suivi des missions dans un cadre d’apprentissage.|Contributed to the interface and mission progress as part of a learning project.",
    challenge:
      "Donner des repères à un débutant face au vocabulaire Web3.|Help beginners navigate unfamiliar Web3 terms.",
    solution:
      "Des missions courtes, un mode démo et une interface en cinq langues rendent la progression visible.|Short missions, a demo mode and five interface languages help learners follow their progress.",
    lesson:
      "Découper un parcours technique en étapes et anticiper la longueur des traductions.|Breaking a technical journey into steps and planning for different translation lengths.",
  },
  {
    name: "Délicia’s Délices",
    repo: "delicias-delices",
    group: 2,
    stack: "HTML5 · CSS3 · JavaScript",
    intro:
      "Un site vitrine pour découvrir les créations d’une pâtisserie de Lomé et prendre contact.|A showcase for a Lomé bakery where visitors can explore the range and get in touch.",
    role: "Intégration du catalogue et du parcours de contact.|Implemented the catalogue and contact flow.",
    challenge:
      "Montrer les produits sans éloigner la prise de contact sur mobile.|Keep contact options close to the products on mobile.",
    solution:
      "La galerie présente les créations par produit et propose un accès direct à WhatsApp.|The gallery showcases products and offers a direct route to WhatsApp.",
    lesson:
      "Équilibrer la taille des photos et la visibilité des actions.|Balancing photo size with the visibility of calls to action.",
  },
  {
    name: "AngeDev.tech",
    repo: "ange-dev.tech",
    group: 3,
    stack: "HTML5 · CSS3 · JavaScript",
    intro:
      "Mon portfolio personnel rassemble projets, services, certificats et parcours.|My personal website brings together projects, services, credentials and education.",
    role: "Conception, intégration et maintenance.|Design, development and maintenance.",
    challenge:
      "Aider un visiteur à passer d’un exemple de travail à une demande concrète.|Help a visitor go from a work sample to a specific enquiry.",
    solution:
      "Des pages dédiées présentent les réalisations et les services. La demande de projet se fait par étapes.|Dedicated pages showcase work and services. A step-by-step form guides project enquiries.",
    lesson:
      "Garder une navigation cohérente entre plusieurs pages.|Maintaining consistent navigation across pages.",
  },
];
const certificates = [
  [
    "freecodecamp",
    "Conception Web réactive héritée V8",
    "freeCodeCamp",
    "25.06.2026",
  ],
  [
    "simplilearn-full-stack",
    "Full-Stack Development 101",
    "Simplilearn SkillUp",
    "09.08.2026",
  ],
  [
    "github-copilot-fundamentals",
    "GitHub Copilot Fundamentals",
    "Simplilearn SkillUp",
    "15.08.2026",
  ],
  [
    "hacking-project",
    "Attestation de fin de parcours",
    "The Hacking Project",
    "18.07.2026",
  ],
  [
    "hacktoberfest-2026",
    "Hacktoberfest Hack Day Lomé x Python Togo",
    "Hacktoberfest",
    "24.10.2026",
  ],
  [
    "dev3pack-hackathon-certificate-8gpfttgy7juc",
    "Dev3pack Global Hackathon",
    "Dev3pack",
    "11.2026",
  ],
];
const tools = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Figma",
  "Git",
  "GitHub",
  "VS Code",
  "GitHub Pages",
  "Vercel",
];
const skills = [
  [
    "Front-end",
    "En pratique|In practice",
    "HTML5 · CSS3 · Flexbox · Grid · Responsive design · JavaScript · DOM · Animations CSS|HTML5 · CSS3 · Flexbox · Grid · Responsive design · JavaScript · DOM · CSS animations",
    1,
  ],
  [
    "UI / UX",
    "En développement|Developing",
    "Figma · Wireframes · Maquettes · Prototypage · Design responsive|Figma · Wireframes · Mockups · Prototyping · Responsive design",
    4,
  ],
  [
    "Outils et méthodes|Tools and workflow",
    "En pratique|In practice",
    "Git · GitHub · GitHub Pages · Visual Studio Code · DevTools · Vercel",
    1,
  ],
  [
    "JavaScript & Web3",
    "En apprentissage|Learning",
    "JavaScript avancé · Objets · API · Découverte de Solana et Rust|Advanced JavaScript · Object-oriented programming · APIs · Exploring Solana and Rust",
    2,
  ],
  [
    "Full-stack",
    "Objectif|Goal",
    "Développement back-end · Bases de données|Back-end development · Databases",
  ],
];
const journey = [
  [
    "Découverte du web|Discovering the web",
    "Comprendre les liens entre les pages.|Understanding how pages link together.",
  ],
  [
    "HTML5",
    "Structurer les titres, les liens et les formulaires.|Structuring headings, links and forms.",
  ],
  [
    "CSS3",
    "Composer une page avec Flexbox et Grid.|Building layouts with Flexbox and Grid.",
  ],
  [
    "Responsive design",
    "Adapter images et navigation aux petits écrans.|Adapting images and navigation to small screens.",
  ],
  [
    "Git & GitHub",
    "Versionner et publier mes premières pages.|Tracking changes and publishing my first pages.",
  ],
  [
    "JavaScript",
    "Réagir aux actions des visiteurs avec le DOM.|Using the DOM to respond to visitor actions.",
  ],
  [
    "Projets pratiques|Hands-on projects",
    "Du forum communautaire à la galerie photo.|From a community forum to a photo gallery.",
  ],
  [
    "Stage front-end chez CodeAlpha|Front-end internship at CodeAlpha",
    "Développer FrameFlow et ce portfolio.|Building FrameFlow and this portfolio.",
  ],
  [
    "Développement full-stack|Full-stack development",
    "Relier une interface à un serveur et à une base de données.|Connecting a front end to a server and database.",
  ],
];
const services = [
  [
    "Sites vitrines|Business websites",
    "Présenter votre activité et faciliter le premier contact.|Introduce your business and make it easy to get in touch.",
  ],
  [
    "Landing pages",
    "Guider le lecteur vers une inscription ou une demande.|Guide readers towards a sign-up or enquiry.",
  ],
  [
    "Portfolios",
    "Mettre vos réalisations et votre démarche en valeur.|Showcase your work and creative process.",
  ],
  [
    "Intégration web|Front-end development",
    "Traduire vos maquettes en HTML, CSS et JavaScript.|Turn designs into HTML, CSS and JavaScript.",
  ],
  [
    "Adaptation responsive|Responsive layouts",
    "Adapter vos pages du téléphone au grand écran.|Adapt pages from phones to wide displays.",
  ],
  [
    "Amélioration d’interfaces|Interface improvements",
    "Clarifier les menus, les contrastes et les formulaires.|Improve menus, contrast and forms.",
  ],
  [
    "Maquettes Figma|Figma mockups",
    "Prévisualiser la structure et les interactions avant intégration.|Preview layouts and interactions before development.",
  ],
];
