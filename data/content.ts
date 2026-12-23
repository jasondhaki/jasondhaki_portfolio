/**
 * All translated copy except the projects (see projects.ts).
 * `fr` is typed against `Content`, so a missing translation is a type error.
 */
export type Lang = "en" | "fr";

interface Entry {
  title: string;
  place: string;
  dates: string;
  body: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: {
    skip: string;
    menu: string;
    close: string;
    label: string;
    links: { id: string; label: string }[];
    switchLabel: string;
  };
  hero: { headline: string; intro: string; projects: string; cv: string; armHint: string };
  projects: {
    title: string;
    intro: string;
    more: string;
    how: string;
    site: string;
    preview: string;
    source: string;
    newTab: string;
    stack: string;
  };
  skills: {
    title: string;
    intro: string;
    skillsLabel: string;
    projectsLabel: string;
    idle: string;
    /** Shown when a skill is selected; {name} and {count} are filled in. */
    one: string;
    many: string;
    /** Shown when a project is selected. */
    project: string;
    alsoTitle: string;
    also: string;
  };
  about: { title: string; lead: string; body: string; now: string };
  career: {
    title: string;
    education: string;
    experience: string;
    awards: string;
    school: Entry;
    schoolNotes: string[];
    jobs: Entry[];
    credentials: { title: string; detail: string }[];
  };
  contact: {
    title: string;
    intro: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    sentTitle: string;
    sentBody: string;
    again: string;
    errors: { limit: string; invalid: string; blocked: string; failed: string };
    or: string;
    cv: string;
  };
  footer: { inspect: string; inspectOff: string; source: string };
}

const en: Content = {
  meta: {
    title: "Jason Dhaki, full-stack, AI and robotics developer",
    description:
      "Computer science student in Dhaka building full-stack web apps, AI agents and robots. Open to internships and junior roles.",
  },
  nav: {
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    label: "Main",
    links: [
      { id: "projects", label: "Projects" },
      { id: "skills", label: "Skills" },
      { id: "bio", label: "About" },
      { id: "career", label: "Experience" },
      { id: "contact", label: "Contact" },
    ],
    switchLabel: "Français",
  },
  hero: {
    headline: "Bridging the gap between pixels and pneumatics",
    intro:
      "I’m Jason Dhaki, a computer science student in Dhaka. I build full-stack web apps, AI agents and robots, and I’m open to internships and junior roles.",
    projects: "See my projects",
    cv: "Download CV",
    armHint: "Point anywhere and the arm reaches for it. Click or tap to grip.",
  },
  projects: {
    title: "Projects",
    intro:
      "Each one lists what it does, how it was built and what it runs on. Where a result comes from a simulation, it says so.",
    more: "More projects",
    how: "How it was built",
    site: "Visit site",
    preview: "See preview",
    source: "Source code",
    newTab: "opens in a new tab",
    stack: "Built with",
  },
  skills: {
    title: "Skills, wired to the work",
    intro: "Pick a skill to see which projects use it, or pick a project to see what went into it.",
    skillsLabel: "Skills",
    projectsLabel: "Projects",
    idle: "Every wire is a tool used in a real project.",
    one: "{name} is used in 1 project.",
    many: "{name} is used in {count} projects.",
    project: "{name} uses {count} of these skills.",
    alsoTitle: "I also work with",
    also: "Java, C, JavaScript, HTML and CSS, Node.js, ROS, Streamlit, LangChain and AutoCAD.",
  },
  about: {
    title: "About",
    lead: "Bridging hardware and software into working systems.",
    body: "I build full-stack web platforms, mobile apps and robotic systems, blending hardware precision with modern software to turn logic into real, tangible solutions. In my AI work, I keep the model on a short leash: plain code makes the decisions, and claims trace back to a source.",
    now: "Right now I’m building HB-IMIS, a management information system for HOPE Worldwide Bangladesh that covers its education, school health and vocational programmes.",
  },
  career: {
    title: "Experience and education",
    education: "Education",
    experience: "Experience",
    awards: "Languages and awards",
    school: {
      title: "BSc in Computer Science and Engineering",
      place: "East West University",
      dates: "2024 to January 2028 (expected)",
      body: "CGPA 4.00 out of 4.00, on a Dean’s Scholarship.",
    },
    schoolNotes: [
      "Data structures and algorithms",
      "Object-oriented programming",
      "Database systems",
      "Operating systems",
      "Electronic circuits",
      "AutoCAD",
      "Business communications",
    ],
    jobs: [
      {
        title: "A Level Economics Lecturer",
        place: "BACHA English Medium School",
        dates: "September 2024 to now",
        body: "I teach macro and microeconomics, connect the models to real cases and grade rigorously to prepare students for their GCE A Level exams.",
      },
      {
        title: "Volunteer Coordinator",
        place: "Purnota Foundation",
        dates: "2024 to now",
        body: "I direct volunteers and logistics for the Eid-ul-Fitr ration distribution in Mohammadpur, keeping a high-pressure event safe and orderly.",
      },
      {
        title: "Private Tutor",
        place: "Independent",
        dates: "2022 to 2026",
        body: "I tutored students from Standard 6 through GCE A Levels, adapting each explanation to the student’s level.",
      },
    ],
    credentials: [
      { title: "English, C1", detail: "IELTS 8.0 out of 9.0" },
      { title: "French, A2", detail: "DELF A2" },
      { title: "Bengali", detail: "Native" },
      { title: "The Daily Star Award, 2026", detail: "GCE A Level results" },
      { title: "The Daily Star Award, 2023", detail: "GCE O Level results" },
      { title: "BACHA Day Coordinator Award, 2024", detail: "Hosted a major school event" },
    ],
  },
  contact: {
    title: "Get in touch",
    intro:
      "I’m open to internships, junior roles and collaborations, in software or electronics. Tell me what you’re working on.",
    name: "Your name",
    email: "Your email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sentTitle: "Message sent",
    sentBody: "It’s in my inbox. I’ll reply to the email address you gave.",
    again: "Send another message",
    errors: {
      limit: "That’s a lot of messages in one minute. Wait a moment, then send again.",
      invalid: "Something in the form isn’t valid. Check your email address and try again.",
      blocked: "The spam filter stopped this message. Email me directly instead:",
      failed: "The message didn’t go through. Try again, or email me directly:",
    },
    or: "Or find me here",
    cv: "Download CV (PDF)",
  },
  footer: {
    inspect: "Show this page’s wireframe",
    inspectOff: "Hide the wireframe",
    source: "Source code for this site",
  },
};

const fr: Content = {
  meta: {
    title: "Jason Dhaki, développeur full-stack, IA et robotique",
    description:
      "Étudiant en informatique à Dacca. Applications web full-stack, agents IA et robots. Ouvert aux stages et aux postes juniors.",
  },
  nav: {
    skip: "Aller au contenu",
    menu: "Menu",
    close: "Fermer",
    label: "Principal",
    links: [
      { id: "projects", label: "Projets" },
      { id: "skills", label: "Compétences" },
      { id: "bio", label: "À propos" },
      { id: "career", label: "Parcours" },
      { id: "contact", label: "Contact" },
    ],
    switchLabel: "English",
  },
  hero: {
    headline: "Relier les pixels à la pneumatique",
    intro:
      "Je suis Jason Dhaki, étudiant en informatique à Dacca. Je crée des applications web full-stack, des agents IA et des robots, et je suis ouvert aux stages et aux postes juniors.",
    projects: "Voir mes projets",
    cv: "Télécharger le CV",
    armHint: "Pointez n’importe où, le bras suit. Cliquez ou touchez pour fermer la pince.",
  },
  projects: {
    title: "Projets",
    intro:
      "Pour chaque projet : ce qu’il fait, comment il a été construit et avec quels outils. Quand un résultat vient d’une simulation, c’est indiqué.",
    more: "Autres projets",
    how: "Comment il a été construit",
    site: "Voir le site",
    preview: "Voir l’aperçu",
    source: "Code source",
    newTab: "s’ouvre dans un nouvel onglet",
    stack: "Construit avec",
  },
  skills: {
    title: "Des compétences reliées aux projets",
    intro:
      "Choisissez une compétence pour voir les projets qui l’utilisent, ou un projet pour voir ce qu’il contient.",
    skillsLabel: "Compétences",
    projectsLabel: "Projets",
    idle: "Chaque fil est un outil utilisé dans un vrai projet.",
    one: "{name} est utilisé dans 1 projet.",
    many: "{name} est utilisé dans {count} projets.",
    project: "{name} utilise {count} de ces compétences.",
    alsoTitle: "Je travaille aussi avec",
    also: "Java, C, JavaScript, HTML et CSS, Node.js, ROS, Streamlit, LangChain et AutoCAD.",
  },
  about: {
    title: "À propos",
    lead: "Réunir matériel et logiciel dans des systèmes qui fonctionnent.",
    body: "Je construis des plateformes web full-stack, des applications mobiles et des systèmes robotiques, en alliant la précision du matériel au logiciel moderne pour transformer la logique en solutions concrètes. Dans mes projets d’IA, le modèle reste sous contrôle : c’est du code classique qui décide, et chaque affirmation renvoie à une source.",
    now: "En ce moment, je développe HB-IMIS, un système d’information de gestion pour HOPE Worldwide Bangladesh, qui couvre ses programmes d’éducation, de santé scolaire et de formation professionnelle.",
  },
  career: {
    title: "Expérience et formation",
    education: "Formation",
    experience: "Expérience",
    awards: "Langues et distinctions",
    school: {
      title: "Licence (BSc) en informatique et ingénierie",
      place: "East West University",
      dates: "2024 à janvier 2028 (prévu)",
      body: "Moyenne de 4,00 sur 4,00, avec la bourse du doyen (Dean’s Scholarship).",
    },
    schoolNotes: [
      "Structures de données et algorithmes",
      "Programmation orientée objet",
      "Bases de données",
      "Systèmes d’exploitation",
      "Circuits électroniques",
      "AutoCAD",
      "Communication d’entreprise",
    ],
    jobs: [
      {
        title: "Professeur d’économie, niveau A Level",
        place: "BACHA English Medium School",
        dates: "Depuis septembre 2024",
        body: "J’enseigne la macroéconomie et la microéconomie, je relie les modèles à des cas réels et je note avec rigueur pour préparer les élèves aux examens GCE A Level.",
      },
      {
        title: "Coordinateur de bénévoles",
        place: "Purnota Foundation",
        dates: "Depuis 2024",
        body: "Je dirige les bénévoles et la logistique de la distribution de rations de l’Aïd el-Fitr à Mohammadpur, pour que cet événement sous pression reste sûr et ordonné.",
      },
      {
        title: "Professeur particulier",
        place: "Indépendant",
        dates: "2022 à 2026",
        body: "J’ai accompagné des élèves de la 6ᵉ année (Standard 6) jusqu’au GCE A Level, en adaptant chaque explication à leur niveau.",
      },
    ],
    credentials: [
      { title: "Anglais, C1", detail: "IELTS 8,0 sur 9,0" },
      { title: "Français, A2", detail: "DELF A2" },
      { title: "Bengali", detail: "Langue maternelle" },
      { title: "The Daily Star Award, 2026", detail: "Résultats au GCE A Level" },
      { title: "The Daily Star Award, 2023", detail: "Résultats au GCE O Level" },
      { title: "BACHA Day Coordinator Award, 2024", detail: "Animation d’un grand événement scolaire" },
    ],
  },
  contact: {
    title: "Me contacter",
    intro:
      "Je suis ouvert aux stages, aux postes juniors et aux collaborations, en logiciel comme en électronique. Parlez-moi de votre projet.",
    name: "Votre nom",
    email: "Votre e-mail",
    message: "Message",
    send: "Envoyer le message",
    sending: "Envoi…",
    sentTitle: "Message envoyé",
    sentBody: "Il est dans ma boîte de réception. Je répondrai à l’adresse que vous avez indiquée.",
    again: "Envoyer un autre message",
    errors: {
      limit: "Cela fait beaucoup de messages en une minute. Patientez un instant, puis renvoyez.",
      invalid: "Un champ du formulaire n’est pas valide. Vérifiez votre adresse e-mail et réessayez.",
      blocked: "Le filtre antispam a bloqué ce message. Écrivez-moi directement :",
      failed: "Le message n’est pas parti. Réessayez, ou écrivez-moi directement :",
    },
    or: "Ou retrouvez-moi ici",
    cv: "Télécharger le CV (PDF)",
  },
  footer: {
    inspect: "Afficher la structure de la page",
    inspectOff: "Masquer la structure",
    source: "Code source de ce site",
  },
};

export const content: Record<Lang, Content> = { en, fr };
