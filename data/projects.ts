import type { Lang } from "./content";
import type { SkillId } from "./skills";

interface ProjectText {
  summary: string;
  notes: string[];
  /** Who else worked on it, where it wasn't a solo project. */
  credit?: string;
}

export interface Project {
  id: string;
  title: Record<Lang, string>;
  /** Short name for the skills map. */
  short: Record<Lang, string>;
  /** Featured projects get a full-width row with their build notes open. */
  featured?: boolean;
  image?: string;
  /** A photo is cropped from the centre; a screenshot keeps its top left corner. */
  photo?: boolean;
  /** Measured comparison shown in place of a screenshot. */
  figure?: { caption: Record<Lang, string>; bars: { label: Record<Lang, string>; value: number }[] };
  siteUrl?: string;
  /** The link opens a static preview rather than the working product. */
  previewOnly?: boolean;
  repoUrl?: string;
  stack: Record<Lang, string[]>;
  /** Wires on the skills map. */
  skills: SkillId[];
  text: Record<Lang, ProjectText>;
}

/** Product names read the same in both languages. */
const same = (stack: string[]): Record<Lang, string[]> => ({ en: stack, fr: stack });

export const projects: Project[] = [
  {
    id: "shelfsense",
    title: { en: "ShelfSense", fr: "ShelfSense" },
    short: { en: "ShelfSense", fr: "ShelfSense" },
    featured: true,
    image: "/shelfsense.jpg",
    siteUrl: "https://shelfsense-tau.vercel.app",
    repoUrl: "https://github.com/jasondhaki/shelfsense",
    stack: same(["Python", "FastAPI", "React", "TypeScript", "Gemini"]),
    skills: ["ts", "python", "fastapi", "llm", "rag"],
    text: {
      en: {
        summary:
          "Cuts food waste in grocery stores by pricing and reordering fresh stock by its real condition instead of its printed date. Across 40 held-out simulated weeks, it threw away 64% less than a store that goes by the label.",
        notes: [
          "Five agents (vision, knowledge, demand, pricing and procurement) share one message bus, and each logs why it acted.",
          "The language model never sets a price or an order. Those are plain arithmetic; the model reads photos and writes explanations.",
          "The same seed always replays the same week, so every result can be reproduced.",
        ],
        credit: "Built with a teammate",
      },
      fr: {
        summary:
          "Réduit le gaspillage alimentaire en épicerie : les produits frais sont tarifés et recommandés selon leur état réel, pas selon la date imprimée. Sur 40 semaines simulées de contrôle, il a jeté 64 % de moins qu’un magasin qui suit l’étiquette.",
        notes: [
          "Cinq agents (vision, connaissances, demande, prix et approvisionnement) partagent un même bus de messages, et chacun note pourquoi il a agi.",
          "Le modèle de langage ne fixe jamais un prix ni une commande. C’est de l’arithmétique simple ; le modèle lit les photos et rédige les explications.",
          "La même graine rejoue toujours la même semaine : chaque résultat est reproductible.",
        ],
        credit: "Réalisé avec un coéquipier",
      },
    },
  },
  {
    id: "opsagent",
    title: { en: "OpsAgent", fr: "OpsAgent" },
    short: { en: "OpsAgent", fr: "OpsAgent" },
    featured: true,
    image: "/opsagent.png",
    repoUrl: "https://github.com/jasondhaki/OpsAgent",
    stack: same(["Next.js", "TypeScript", "Supabase", "Gemini", "Telegram"]),
    skills: ["ts", "next", "postgres", "llm", "rag"],
    text: {
      en: {
        summary:
          "A support agent for a small shop that knows when to stop. It reads email in English, Bangla and Banglish and drafts a reply, then plain code decides whether a person has to approve it.",
        notes: [
          "The approval gate is a pure, unit-tested function. The model can make it more cautious, never less.",
          "On 60 labelled messages, 16 of them hostile, it escalated all 34 that needed a human and would have sent none unsafely.",
          "A validator rejects any number, promise or link that the shop’s knowledge base doesn’t support.",
        ],
      },
      fr: {
        summary:
          "Un agent de support pour une petite boutique, qui sait quand s’arrêter. Il lit les e-mails en anglais, en bengali et en banglish, rédige une réponse, puis du code classique décide si une personne doit l’approuver.",
        notes: [
          "Le contrôle d’approbation est une fonction pure, testée unitairement. Le modèle peut le rendre plus prudent, jamais moins.",
          "Sur 60 messages annotés, dont 16 hostiles, il a transmis les 34 qui exigeaient un humain et n’aurait fait aucun envoi risqué.",
          "Un validateur rejette tout chiffre, promesse ou lien absent de la base de connaissances de la boutique.",
        ],
      },
    },
  },
  {
    id: "fuel-ops",
    title: { en: "Fuel Ops", fr: "Fuel Ops" },
    short: { en: "Fuel Ops", fr: "Fuel Ops" },
    featured: true,
    figure: {
      caption: {
        en: "Fuel demand served over 4 simulated days",
        fr: "Demande de carburant satisfaite sur 4 jours simulés",
      },
      bars: [
        { label: { en: "With Fuel Ops", fr: "Avec Fuel Ops" }, value: 100 },
        { label: { en: "Taking no action", fr: "Sans intervention" }, value: 23 },
      ],
    },
    repoUrl: "https://github.com/jasondhaki/Fuel_Ops",
    stack: same(["Python", "FastAPI", "Next.js", "PostgreSQL", "Docker", "Grafana"]),
    skills: ["ts", "next", "postgres", "python", "fastapi", "docker"],
    text: {
      en: {
        summary:
          "Forecasts when each fuel station will run dry and proposes shipments for an operator to approve. Built on a fuel supply simulator for the BUP CSE Fest 2026 hackathon finals.",
        notes: [
          "A second copy of the simulator runs the same events with no decisions, so the value of every decision is measured live.",
          "It keeps working when the simulator is slow, stale or down, or when the forecasting model dies.",
          "Every push runs a scripted crisis, and the build fails if the policy doesn’t beat doing nothing.",
        ],
      },
      fr: {
        summary:
          "Prévoit quand chaque station-service sera à sec et propose des livraisons qu’un opérateur valide. Construit sur un simulateur d’approvisionnement pour la finale du hackathon BUP CSE Fest 2026.",
        notes: [
          "Une seconde copie du simulateur rejoue les mêmes événements sans aucune décision : la valeur de chaque décision est mesurée en direct.",
          "Le système continue de fonctionner quand le simulateur est lent, figé ou en panne, ou quand le modèle de prévision tombe.",
          "Chaque push rejoue une crise scénarisée, et le build échoue si la stratégie ne fait pas mieux que l’inaction.",
        ],
      },
    },
  },
  {
    id: "trustlens-ai",
    title: { en: "TrustLens AI", fr: "TrustLens AI" },
    short: { en: "TrustLens", fr: "TrustLens" },
    image: "/trustlensAI.png",
    siteUrl: "https://trust-lens-ai-beta.vercel.app",
    repoUrl: "https://github.com/mahdiebene/TrustLensAI",
    stack: same(["Next.js", "Python", "FastAPI", "Redis", "Neo4j"]),
    skills: ["next", "python", "fastapi", "llm", "redis"],
    text: {
      en: {
        summary:
          "Scores any claim from 0 to 100 for trustworthiness and explains why, in Bangla and English. Works on the web, in Telegram and as a Chrome extension.",
        notes: [
          "One pass checks the claims against live web search; a second scores six weighted pillars.",
          "A rate-limited FastAPI backend caches results in Redis.",
        ],
        credit: "Team project, Infinity AI BuildFest 2026",
      },
      fr: {
        summary:
          "Note la fiabilité d’une affirmation de 0 à 100 et explique pourquoi, en bengali et en anglais. Disponible sur le web, dans Telegram et en extension Chrome.",
        notes: [
          "Une première passe vérifie les affirmations par recherche web en direct ; une seconde évalue six critères pondérés.",
          "Un backend FastAPI à débit limité met les résultats en cache dans Redis.",
        ],
        credit: "Projet d’équipe, Infinity AI BuildFest 2026",
      },
    },
  },
  {
    id: "arm-controller",
    title: { en: "Line-following robot with a 4-axis arm", fr: "Robot suiveur de ligne avec bras à 4 axes" },
    short: { en: "Robot arm", fr: "Bras robot" },
    image: "/robotics_project.png",
    photo: true,
    stack: {
      en: ["Arduino MEGA", "C++", "L298N motor driver", "QTR-8A sensors"],
      fr: ["Arduino MEGA", "C++", "pilote moteur L298N", "capteurs QTR-8A"],
    },
    skills: ["cpp", "arduino"],
    text: {
      en: {
        summary:
          "A vehicle that follows a line, avoids obstacles and picks up objects with a 4-axis arm, all on its own.",
        notes: [
          "A QTR-8A reflectance array tracks the line and an ultrasonic sensor watches for obstacles.",
          "An L298N driver runs the motors while the arm handles pickup.",
        ],
      },
      fr: {
        summary:
          "Un véhicule autonome qui suit une ligne, évite les obstacles et ramasse des objets avec un bras à 4 axes.",
        notes: [
          "Un réseau de capteurs QTR-8A suit la ligne et un capteur à ultrasons surveille les obstacles.",
          "Un pilote L298N commande les moteurs pendant que le bras ramasse les objets.",
        ],
      },
    },
  },
  {
    id: "jhunus-craft",
    title: { en: "Jhunu’s Craft", fr: "Jhunu’s Craft" },
    short: { en: "Jhunu’s Craft", fr: "Jhunu’s Craft" },
    image: "/jhunus_craft.png",
    siteUrl: "https://jhunus-craft.vercel.app/",
    repoUrl: "https://github.com/jasondhaki/jhunus-crafts",
    stack: same(["Next.js", "TypeScript", "Prisma", "Stripe", "NextAuth"]),
    skills: ["ts", "next", "stripe", "postgres"],
    text: {
      en: {
        summary:
          "A shop for handmade Bangladeshi jute goods that sells to individual buyers and takes wholesale export orders.",
        notes: [
          "A Prisma and PostgreSQL schema handles both retail and wholesale orders.",
          "Business accounts sign in with NextAuth, and Stripe takes payment.",
        ],
      },
      fr: {
        summary:
          "Une boutique d’articles en jute faits main au Bangladesh, pour les particuliers comme pour les commandes de gros à l’export.",
        notes: [
          "Un schéma Prisma et PostgreSQL gère les commandes au détail et en gros.",
          "Les comptes professionnels se connectent avec NextAuth, et Stripe encaisse les paiements.",
        ],
      },
    },
  },
  {
    id: "hope-crafts",
    title: { en: "Hope Crafts", fr: "Hope Crafts" },
    short: { en: "Hope Crafts", fr: "Hope Crafts" },
    image: "/hopes_craft.png",
    siteUrl: "https://hopes-craft-cvmz.vercel.app/",
    repoUrl: "https://github.com/jasondhaki/hopes-craft",
    stack: same(["Next.js", "TypeScript", "Sanity", "Clerk", "Stripe", "SSLCommerz"]),
    skills: ["ts", "next", "stripe"],
    text: {
      en: {
        summary:
          "A storefront for jute goods made by more than 500 artisans, with their stories told alongside the products.",
        notes: [
          "Stories and catalogue live in Sanity, so they can be edited without a developer.",
          "Stripe covers buyers abroad; SSLCommerz, with bKash, covers buyers in Bangladesh.",
        ],
      },
      fr: {
        summary:
          "Une boutique d’articles en jute fabriqués par plus de 500 artisans, dont l’histoire accompagne les produits.",
        notes: [
          "Les récits et le catalogue sont dans Sanity : ils se modifient sans développeur.",
          "Stripe sert les acheteurs à l’étranger ; SSLCommerz, avec bKash, ceux du Bangladesh.",
        ],
      },
    },
  },
  {
    id: "ai5k-profile-intelligence",
    title: { en: "AI5K Profile Intelligence", fr: "AI5K Profile Intelligence" },
    short: { en: "AI5K", fr: "AI5K" },
    image: "/ai5k_profile_intelligence.png",
    siteUrl: "https://jasondhaki.github.io/UpworkGitHUBresumeAI/",
    previewOnly: true,
    repoUrl: "https://github.com/jasondhaki/UpworkGitHUBresumeAI",
    stack: same(["Python", "FastAPI", "Gemini", "Docling"]),
    skills: ["python", "fastapi", "llm"],
    text: {
      en: {
        summary:
          "Reads a freelancer’s CV, GitHub and Upwork profile, scores how ready they are and rewrites their title and overview. Every claim it writes cites its evidence.",
        notes: [
          "A number that can’t be traced to a real claim is never published.",
          "GitHub data comes straight from the API, and CVs are parsed with Docling.",
          "CV parsing was too large for Vercel’s serverless limit, so I split the project into a static preview and a separate backend.",
        ],
      },
      fr: {
        summary:
          "Lit le CV, le GitHub et le profil Upwork d’un freelance, évalue son niveau de préparation et réécrit son titre et sa présentation. Chaque affirmation cite sa preuve.",
        notes: [
          "Un chiffre qui ne renvoie pas à une preuve réelle n’est jamais publié.",
          "Les données GitHub viennent directement de l’API, et les CV sont analysés avec Docling.",
          "L’analyse des CV dépassait la limite serverless de Vercel : j’ai séparé le projet en un aperçu statique et un backend.",
        ],
      },
    },
  },
  {
    id: "gym-leveller",
    title: { en: "Gym Levelling", fr: "Gym Levelling" },
    short: { en: "Gym Levelling", fr: "Gym Levelling" },
    image: "/gym_levelling.png",
    repoUrl: "https://github.com/jasondhaki/gym-rpg-mvp",
    stack: same(["React Native", "Expo", "TypeScript"]),
    skills: ["ts", "native"],
    text: {
      en: {
        summary: "A fitness tracker that turns consistent training into levelling up a role-playing character.",
        notes: ["Character attributes are tied to real workout density.", "One Expo codebase targets Android and iOS."],
      },
      fr: {
        summary:
          "Un suivi d’entraînement qui transforme la régularité en progression d’un personnage de jeu de rôle.",
        notes: [
          "Les attributs du personnage dépendent de la densité réelle des séances.",
          "Une seule base de code Expo vise Android et iOS.",
        ],
      },
    },
  },
  {
    id: "automation-scripts",
    title: { en: "Desktop Automation Suite", fr: "Automatisation du bureau" },
    short: { en: "Automation", fr: "Automatisation" },
    image: "/automation_suite.png",
    repoUrl: "https://github.com/jasondhaki/Automation_Scripts",
    stack: same(["Python"]),
    skills: ["python"],
    text: {
      en: {
        summary:
          "Python scripts that set up my laptop for focused work, sort Downloads by file type and flatten nested archive folders.",
        notes: [
          "One script closes Discord, Steam and Spotify, then opens VS Code and GitHub.",
          "The file scripts run on Windows, macOS and Linux.",
        ],
      },
      fr: {
        summary:
          "Des scripts Python qui préparent mon ordinateur au travail, trient les téléchargements par type et aplatissent les archives imbriquées.",
        notes: [
          "Un script ferme Discord, Steam et Spotify, puis ouvre VS Code et GitHub.",
          "Les scripts de fichiers fonctionnent sous Windows, macOS et Linux.",
        ],
      },
    },
  },
  {
    id: "portfolio-web",
    title: { en: "This website", fr: "Ce site" },
    short: { en: "This website", fr: "Ce site" },
    image: "/portfolio_architecture.png",
    repoUrl: "https://github.com/jasondhaki/jasondhaki_portfolio",
    stack: same(["Next.js", "TypeScript", "Tailwind CSS", "Three.js"]),
    skills: ["ts", "next", "three"],
    text: {
      en: {
        summary: "A static, bilingual site. The arm at the top solves its own joint angles to reach your cursor.",
        notes: [
          "The arm uses two-link inverse kinematics, worked out every frame, and stops when it’s off screen.",
          "Everything but the arm is in the HTML before any JavaScript runs.",
        ],
      },
      fr: {
        summary:
          "Un site statique et bilingue. Le bras en haut de page calcule ses propres angles pour atteindre votre curseur.",
        notes: [
          "Le bras utilise une cinématique inverse à deux segments, recalculée à chaque image, et s’arrête hors écran.",
          "Tout, sauf le bras, est dans le HTML avant l’exécution du moindre JavaScript.",
        ],
      },
    },
  },
];
