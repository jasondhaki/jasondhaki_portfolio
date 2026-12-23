/**
 * Project: Interface for defining technical case studies.
 * Supports Robotics, App, and Web categories with a focus on "Growth Mindset" logs.
 * SYNCED: Added 'image' property to match Phase 8, Step 3 performance tuning.
 */
export interface Project {
  id: string;
  title: string;
  category: 'robotics' | 'app' | 'web' | 'tool';
  description: string;
  fr: { title: string; description: string; techStack?: string[] };
  image?: string;        // Omit to show the "no screenshot yet" placeholder instead
  resultUrl?: string;    // Live deployment link. Omit if there's no live site (hides VISIT_SITE)
  repoUrl?: string;      // Omit to fall back to the GitHub profile link
  processLog: {
    stage: string;
    note: string;
    isPivot?: boolean;   // Flags "Failures & Pivots" for technical honesty
  }[];
  techStack: string[];
}

export const projects: Project[] = [
  {
    id: 'shelfsense',
    title: 'ShelfSense',
    category: 'web',
    description: 'Cuts grocery food waste by pricing and reordering fresh stock by its real condition, not its printed date. Threw away 64% less across 40 simulated weeks. Built with a teammate.',
    fr: {
      title: "ShelfSense",
      description: "Réduit le gaspillage en épicerie : prix et commandes suivent l’état réel des produits frais, pas la date imprimée. 64 % de pertes en moins sur 40 semaines simulées. Réalisé en binôme."
    },
    image: '/shelfsense.jpg',
    resultUrl: 'https://shelfsense-tau.vercel.app',
    repoUrl: 'https://github.com/jasondhaki/shelfsense',
    processLog: [
      { stage: 'Agents', note: 'Five agents (vision, knowledge, demand, pricing and procurement) share one message bus, and each logs why it acted.' },
      { stage: 'Control', note: 'The language model never sets a price or an order; plain arithmetic does.' }
    ],
    techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Gemini API']
  },
  {
    id: 'opsagent',
    title: 'OpsAgent',
    category: 'web',
    description: 'A support agent for small shops that reads email in English, Bangla and Banglish and drafts replies. Plain code, not the model, decides when a person must approve.',
    fr: {
      title: "OpsAgent",
      description: "Un agent de support pour petites boutiques : il lit les e-mails en anglais, bengali et banglish et rédige les réponses. C’est du code classique, pas le modèle, qui décide quand une personne doit valider."
    },
    image: '/opsagent.png',
    repoUrl: 'https://github.com/jasondhaki/OpsAgent',
    processLog: [
      { stage: 'Safety', note: 'The approval gate is a pure, unit-tested function. The model can make it more cautious, never less.' },
      { stage: 'Evaluation', note: 'On 60 labelled messages, it escalated all 34 that needed a human.' }
    ],
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'Gemini API', 'Telegram']
  },
  {
    id: 'portfolio-web',
    title: 'Portfolio Architecture',
    category: 'web',
    description: 'A performance-tuned personal portfolio with a live WebGL hero, scroll-triggered reveals, and a hardened, SEO-ready Next.js foundation.',
    fr: {
      title: "Architecture du portfolio",
      description: "Un portfolio personnel rapide, avec une scène WebGL animée, des apparitions au défilement et une base Next.js sécurisée et optimisée pour le référencement."
    },
    image: '/portfolio_architecture.png',
    resultUrl: 'https://jasondhaki-dev.vercel.app',
    repoUrl: 'https://github.com/jasondhaki/jasondhaki_portfolio',
    processLog: [
      { stage: 'Architecture', note: 'Initialized with Next.js and Turbopack for "blazing speed".' },
      { stage: 'Interaction', note: 'Pivot: Replaced standard scroll logic with a custom Framer Motion scanner.', isPivot: true },
      { stage: 'Deployment', note: 'Integrated Vercel Edge Network for global low-latency delivery.' }
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Three.js']
  },
  {
    id: 'jhunus-craft',
    title: "Jhunu's Craft",
    category: 'web',
    description: 'A B2B/B2C storefront for handcrafted Bangladeshi jute goods, with Stripe checkout and a Prisma-backed catalog built for wholesale export.',
    fr: {
      title: "Jhunu’s Craft",
      description: "Une boutique B2B/B2C d’articles en jute faits main au Bangladesh, avec paiement Stripe et un catalogue Prisma conçu pour l’export en gros."
    },
    image: '/jhunus_craft.png',
    resultUrl: 'https://jhunus-craft.vercel.app/',
    repoUrl: 'https://github.com/jasondhaki/jhunus-crafts',
    processLog: [
      {
        stage: 'Schema',
        note: 'Designed a relational schema with Prisma and PostgreSQL to handle complex global transactions and wholesale orders.'
      },
      {
        stage: 'Auth & Payments',
        note: 'Implemented secure B2B authentication with NextAuth and checkout with Stripe.'
      }
    ],
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'Stripe', 'NextAuth']
  },
  {
    id: 'hope-crafts',
    title: 'Hope Crafts',
    category: 'web',
    description: 'A heritage-driven jute goods storefront empowering 500+ artisans, with a headless Sanity CMS and multi-gateway checkout for global and local buyers.',
    fr: {
      title: "Hope Crafts",
      description: "Une boutique d’articles en jute qui met en valeur le savoir-faire de plus de 500 artisans, avec un CMS Sanity et plusieurs moyens de paiement, au Bangladesh et à l’étranger."
    },
    image: '/hopes_craft.png',
    resultUrl: 'https://hopes-craft-cvmz.vercel.app/',
    repoUrl: 'https://github.com/jasondhaki/hopes-craft',
    processLog: [
      { stage: 'CMS', note: 'Architected a headless Sanity CMS with optimized GROQ queries for the storytelling and catalog content.' },
      { stage: 'Payments', note: 'Integrated Stripe and SSLCommerz (supporting bKash) so both global and local Bangladeshi buyers can check out.' }
    ],
    techStack: ['Next.js', 'Sanity CMS', 'Clerk', 'Stripe', 'SSLCommerz']
  },
  {
    id: 'trustlens-ai',
    title: 'TrustLens AI',
    category: 'web',
    description: 'A bilingual misinformation-detection tool that scores any claim 0-100 across six explainable pillars, accessible via web, Telegram, and a Chrome extension.',
    fr: {
      title: "TrustLens AI",
      description: "Un outil bilingue de détection de la désinformation qui note toute affirmation de 0 à 100 selon six critères expliqués, sur le web, dans Telegram et en extension Chrome."
    },
    image: '/trustlensAI.png',
    resultUrl: 'https://trust-lens-ai-beta.vercel.app',
    repoUrl: 'https://github.com/mahdiebene/TrustLensAI',
    processLog: [
      { stage: 'Pipeline', note: 'Built a two-pass, verifier-first scoring pipeline: one pass cross-checks claims via live web search, the next scores 6 weighted pillars.' },
      { stage: 'Backend', note: 'Deployed a rate-limited FastAPI backend with Redis caching, plus optional PostgreSQL and Neo4j for RAG/author-network experiments.' }
    ],
    techStack: ['Next.js', 'Python', 'FastAPI', 'Redis', 'Neo4j']
  },
  {
    id: 'gym-leveller',
    title: 'Gym Levelling',
    category: 'app',
    description: 'A gamified fitness-tracking MVP built with Expo and React Native, turning workout consistency into RPG-style character progression.',
    fr: {
      title: "Gym Levelling",
      description: "Un prototype de suivi sportif ludique, créé avec Expo et React Native, qui transforme la régularité des séances en progression d’un personnage de jeu de rôle."
    },
    image: '/gym_levelling.png',
    // No live demo yet — TODO: add one once a build/video exists.
    repoUrl: 'https://github.com/jasondhaki/gym-rpg-mvp',
    processLog: [
      { stage: 'Architecture', note: 'Designed a gamified progression system tying character attributes to real workout density.' },
      { stage: 'Native Build', note: 'Built on Expo Router with NativeWind and Zustand for state, targeting cross-platform deployment.' }
    ],
    techStack: ['Expo', 'React Native', 'TypeScript', 'Expo Router', 'NativeWind']
  },
  {
    id: 'arm-controller',
    title: 'Autonomous Line Following Robot',
    category: 'robotics',
    description: 'An autonomous line-following and obstacle-avoidance vehicle with a 4-DOF robotic arm for object pickup.',
    fr: {
      title: "Robot suiveur de ligne autonome",
      description: "Un véhicule autonome qui suit une ligne, évite les obstacles et ramasse des objets avec un bras robotisé à 4 axes.",
      techStack: ["Arduino MEGA", "Pilote moteur L298N", "Capteurs QTR-8A", "Bras robotisé à 4 axes"]
    },
    image: '/robotics_project.png',
    // No live demo yet — TODO: add one once a video is recorded.
    processLog: [
      { stage: 'Sensing', note: 'Integrated a QTR-8A reflectance sensor array and ultrasonic sensor for line tracking and obstacle detection.' },
      { stage: 'Actuation', note: 'Programmed an L298N motor driver and 4-DOF arm to autonomously pick up objects.' }
    ],
    techStack: ['Arduino MEGA', 'L298N Motor Driver', 'QTR-8A Sensor Array', '4-DOF Robotic Arm']
  },
  {
    id: 'ai5k-profile-intelligence',
    title: 'AI5K Profile Intelligence',
    category: 'web',
    description: 'An AI freelancer-profile analyzer that scores CV/GitHub/Upwork readiness across 8 evidence tiers and rewrites your title/overview — every claim traces back to a real source.',
    fr: {
      title: "AI5K Profile Intelligence",
      description: "Un analyseur de profils freelance par IA : il évalue le CV, le GitHub et le profil Upwork selon 8 niveaux de preuve, puis réécrit le titre et la présentation. Chaque affirmation renvoie à une source réelle."
    },
    image: '/ai5k_profile_intelligence.png',
    resultUrl: 'https://jasondhaki.github.io/UpworkGitHUBresumeAI/',
    repoUrl: 'https://github.com/jasondhaki/UpworkGitHUBresumeAI',
    processLog: [
      { stage: 'Grounding', note: 'Built the generation step so a number that can\'t be traced to a real claim never gets published — no hallucinated scores.' },
      { stage: 'Ingestion', note: 'Parsed real CVs with Docling and pulled GitHub data straight from the API rather than trusting self-reported claims.' },
      { stage: 'Deployment', note: 'Pivot: split into a static GitHub Pages preview and a full backend on Render, since CV-parsing dependencies exceeded Vercel\'s serverless size limit.', isPivot: true }
    ],
    techStack: ['Python', 'FastAPI', 'Gemini API', 'Docling', 'SQLite']
  },
  {
    id: 'automation-scripts',
    title: 'Desktop Automation Suite',
    category: 'tool',
    description: 'A set of Python utilities that prep my laptop for deep work, organize Downloads by file type, and flatten nested archive folders.',
    fr: {
      title: "Suite d’automatisation du bureau",
      description: "Des scripts Python qui préparent mon ordinateur au travail en profondeur, trient les téléchargements par type et aplatissent les archives imbriquées."
    },
    image: '/automation_suite.png',
    repoUrl: 'https://github.com/jasondhaki/Automation_Scripts',
    processLog: [
      { stage: 'Focus Mode', note: 'One script closes distracting apps (Discord, Steam, Spotify) and opens work tools (VS Code, GitHub, Gemini).' },
      { stage: 'File Ops', note: 'Cross-platform (Windows/macOS/Linux) scripts organize Downloads by type and un-nest archive folders automatically.' }
    ],
    techStack: ['Python']
  }
];