export const personalInfo = {
  name: "JASON DHAKI",
  role: "AI & Full-Stack Developer, CSE Student",
  bio: {
    intro: "Building AI agents, web apps and software that work.",
    details: "I build AI agents, full-stack web platforms, and mobile apps, turning logic into real, usable software."
  },
  education: [
    {
      degree: "B.S in Computer Science & Engineering",
      institution: "East West University",
      duration: "2024 — Jan 2028 (Expected)",
      notable: [
        "Relevant Coursework: DSA, OOP, Electronic Circuits, Database Systems, OS, AutoCAD, Business Communications",
        "Dean's Scholarship",
        "CGPA: 4.00/4.00"
      ]
    },
  ],
  experience: [
    {
      company: "BACHA English Medium School",
      position: "A Levels Economics Lecturer",
      duration: "Sep 2024 — Present",
      description: "Teach macro and microeconomic theory, connecting models to real-world applications and grading rigorously to prepare students for GCE A-Level exams."
    },
    {
      company: "Purnota Foundation",
      position: "Volunteer Coordinator",
      duration: "2024 — Present",
      description: "Directed volunteer logistics for high-stress Eid-Ul-Fitr ration distribution events, ensuring safe, efficient operations for people in need at Mohammadpur."
    },
    {
      company: "Private Practice",
      position: "Private Tutor",
      duration: "2022 — 2026",
      description: "Delivered personalized tutoring to students from Standard 6 through GCE A-Levels, adapting explanations to each student's level."
    }
  ],
  certifications: [
    { title: "IELTS", detail: "8.0/9.0 — C1 Level English Proficiency" },
    { title: "DELF A2", detail: "French Language Proficiency" },
    { title: "The Daily Star Award", detail: "Exceptional grades, GCE O Levels", year: "2023" },
    { title: "The Daily Star Award", detail: "Exceptional grades, GCE A Levels", year: "2026" },
    { title: "BACHA Day Coordinator Award", detail: "Hosted a major school event", year: "2024" }
  ],
  socials: {
    github: "https://github.com/jasondhaki",
    linkedin: "https://www.linkedin.com/in/jason-dhaki/",
    email: "jasondhaki05@gmail.com"
  }
};

/** French copy. Typed against personalInfo, so a missing field is a type error. */
export const personalInfoFr: typeof personalInfo = {
  ...personalInfo,
  role: "Développeur IA et full-stack, étudiant en informatique",
  bio: {
    intro: "Je crée des agents IA, des applications web et des logiciels qui fonctionnent.",
    details: "Je développe des agents IA, des plateformes web full-stack et des applications mobiles, pour transformer la logique en logiciels concrets et utiles."
  },
  education: [
    {
      degree: "Licence (B.S) en informatique et ingénierie",
      institution: "East West University",
      duration: "2024 — janv. 2028 (prévu)",
      notable: [
        "Cours suivis : structures de données et algorithmes, POO, circuits électroniques, bases de données, systèmes d’exploitation, AutoCAD, communication d’entreprise",
        "Bourse du doyen (Dean’s Scholarship)",
        "Moyenne : 4,00/4,00"
      ]
    },
  ],
  experience: [
    {
      company: "BACHA English Medium School",
      position: "Professeur d’économie, niveau A Level",
      duration: "sept. 2024 — aujourd’hui",
      description: "J’enseigne la macroéconomie et la microéconomie, je relie les modèles à des cas réels et je note avec rigueur pour préparer les élèves aux examens GCE A Level."
    },
    {
      company: "Purnota Foundation",
      position: "Coordinateur de bénévoles",
      duration: "2024 — aujourd’hui",
      description: "Je dirige la logistique et les bénévoles lors des distributions de rations de l’Aïd el-Fitr à Mohammadpur, pour que ces événements sous pression restent sûrs et efficaces."
    },
    {
      company: "Indépendant",
      position: "Professeur particulier",
      duration: "2022 — 2026",
      description: "J’ai donné des cours particuliers à des élèves de la 6ᵉ année (Standard 6) jusqu’au GCE A Level, en adaptant mes explications au niveau de chacun."
    }
  ],
  certifications: [
    { title: "IELTS", detail: "8,0/9,0 — anglais, niveau C1" },
    { title: "DELF A2", detail: "Diplôme d’études en langue française" },
    { title: "The Daily Star Award", detail: "Résultats exceptionnels, GCE O Level", year: "2023" },
    { title: "The Daily Star Award", detail: "Résultats exceptionnels, GCE A Level", year: "2026" },
    { title: "BACHA Day Coordinator Award", detail: "Animation d’un grand événement scolaire", year: "2024" }
  ]
};
