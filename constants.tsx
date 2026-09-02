
import React from 'react';
import { 
  Wrench, 
  Palette, 
  BrainCircuit, 
  Code2,
  Monitor,
  Zap,
  ShieldCheck,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { Skill, EducationItem, ExperienceItem } from './types';

export const PERSONAL_INFO = {
  name: "Mohamed Faye",
  title: "Développeur Full-Stack & Étudiant en Data Science",
  email: "mohamedeyaf820@gmail.com",
  phone: "+221 77 303 75 60",
  linkedin: "https://www.linkedin.com/in/mohamed-faye-56078b1bb/",
  website: "https://mohamedeyaf820.github.io/",
  location: "Dakar, Sénégal",
  bio: "Étudiant passionné par Python, l'IA et la Data Science. Développeur d'applications web premium (React / Vite / PWA), créateur de MushafPlus — une PWA de lecture du Coran avec riwaya Hafs & Warsh, 54 récitateurs, tajwid et mode hors-ligne."
};

export const SERVICES = [
  {
    title: "Maintenance & Infrastructure",
    price: "Sur Devis",
    icon: <Monitor className="w-6 h-6" />,
    features: ["Audit réseau complet", "Maintenance préventive", "Installation serveurs", "Support 24/7"],
    color: "blue"
  },
  {
    title: "IA & Automatisation",
    price: "Sur Devis",
    icon: <BrainCircuit className="w-6 h-6" />,
    features: ["Intégration de Chatbots", "Prompt Engineering", "Optimisation workflow", "IA Générative"],
    color: "purple"
  },
  {
    title: "Design & Identité Visuelle",
    price: "Sur Devis",
    icon: <Palette className="w-6 h-6" />,
    features: ["UI/UX Design", "Logotypes & Branding", "Motion Design", "Montage Vidéo 4K"],
    color: "pink"
  }
];

export const PROCESS_STEPS = [
  { step: "01", title: "Analyse & Audit", desc: "Étude approfondie de vos besoins et de l'infrastructure existante." },
  { step: "02", title: "Stratégie Digitale", desc: "Conception d'une solution sur mesure alliant IA et performance." },
  { step: "03", title: "Développement", desc: "Mise en œuvre technique avec les standards les plus élevés." },
  { step: "04", title: "Optimisation", desc: "Tests, ajustements et formation pour une autonomie totale." }
];

export const SKILLS: Skill[] = [
  { 
    title: "Support & Infrastructure", 
    icon: <Wrench className="w-8 h-8" />, 
    description: "Maintenance préventive, diagnostic hardware avancé, déploiement réseaux et virtualisation."
  },
  { 
    title: "Infographie & Design", 
    icon: <Palette className="w-8 h-8" />, 
    description: "UI/UX moderne, Motion Design, montage vidéo 4K et branding corporatif haute fidélité."
  },
  { 
    title: "IA & Automation", 
    icon: <BrainCircuit className="w-8 h-8" />, 
    description: "Déploiement de chatbots, ingénierie de prompts et automatisation de processus métiers via LLM."
  },
  { 
    title: "Développement Web", 
    icon: <Code2 className="w-8 h-8" />, 
    description: "Interfaces React réactives, API performantes et solutions sur mesure avec technologies modernes."
  }
];

export const PROJECTS = [
  {
    title: "MushafPlus — Le Saint Coran",
    category: "PWA / React",
    tags: ["React 18", "Vite 8", "PWA", "Tajwid", "TypeScript"],
    image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&q=80&w=800",
    description: "PWA premium de lecture du Coran : riwaya Hafs & Warsh, 54 récitateurs, tajwid coloré, mode karaoké, mémorisation par répétition espacée, hors-ligne. React 18 + Vite 8, Tailwind CSS, CI + 60+ tests E2E.",
    link: "https://mushafplus.netlify.app",
    github: "https://github.com/mohamedeyaf820/mon-coran"
  },
  {
    title: "Quran-Senegql",
    category: "Plateforme Éducative",
    tags: ["React", "TypeScript", "PWA", "Éducation"],
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&q=80&w=800",
    description: "Plateforme d'apprentissage du Coran pour le Sénégal. Interface interactive avec suivi de progression, quiz et récitation audio.",
    github: "https://github.com/mohamedeyaf820/Quran-Senegql"
  },
  {
    title: "Portfolio Personnel",
    category: "Développement Web",
    tags: ["React", "TypeScript", "Gemini AI", "Vite"],
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    description: "Mon portfolio professionnel avec assistant IA intégré (Gemini API), sections projets, compétences, expérience et formulaire de contact. Design responsive.",
    github: "https://github.com/mohamedeyaf820/my-portofolio"
  },
  {
    title: "Thesis Repository",
    category: "Data Science",
    tags: ["Python", "Jupyter", "Machine Learning", "IA"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    description: "Notebooks Jupyter du mémoire de thèse : modèles de machine learning, analyse de données et expérimentations en Intelligence Artificielle.",
    github: "https://github.com/mohamedeyaf820/thesis-repository"
  },
  {
    title: "Reconnaissance — Vision par Ordinateur",
    category: "Computer Vision",
    tags: ["Python", "Deep Learning", "OpenCV", "IA"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    description: "Projets de reconnaissance d'objets et de classification d'images utilisant Python, TensorFlow et OpenCV pour des applications en vision par ordinateur.",
    github: "https://github.com/mohamedeyaf820/reconnaissance"
  },
  {
    title: "Montage & Voyage",
    category: "Multimédia / Voyage",
    tags: ["TypeScript", "Voyage", "Portfolio"],
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=800",
    description: "Projets multimedia et carnets de voyage interactifs. Expériences web immersives autour du voyage et de la culture.",
    github: "https://github.com/mohamedeyaf820/voyage"
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Architecte Solutions IT Freelance",
    company: "Dakar Tech Solutions",
    period: "2023 - Présent",
    description: "Conception d'architectures réseau, maintenance de parcs informatiques et intégration de services Cloud sur mesure."
  },
  {
    role: "Designer & Monteur Vidéo",
    company: "Creative Pulse Studio",
    period: "2022 - 2023",
    description: "Production de contenus multimédias pour marques de luxe et entreprises technologiques locales."
  },
  {
    role: "Formateur en Mathématiques",
    company: "Lycées de Dakar",
    period: "2021 - 2022",
    description: "Transmission de concepts mathématiques complexes en utilisant des outils de visualisation numérique."
  }
];

export const EDUCATION: EducationItem[] = [
  {
    year: "2021 - 2022",
    degree: "Licence Mathématiques Appliquées",
    school: "FST UCAD",
    description: "Focus sur l'Analyse Numérique, les Probabilités et l'Algorithmique."
  },
  {
    year: "2022 - 2023",
    degree: "Certification Expert Digital",
    school: "Simplon / Sendigitour",
    description: "Développement fullstack, UI Design et Intelligence Artificielle."
  }
];

export const TESTIMONIALS = [
  {
    name: "Abdoulaye Diop",
    role: "CEO, Innov'Sud",
    content: "L'approche de Mohamed est unique. Sa rigueur mathématique se ressent dans chaque ligne de code et chaque montage. Il ne laisse rien au hasard."
  },
  {
    name: "Awa Ndiaye",
    role: "Art Director",
    content: "Un talent créatif exceptionnel capable de traduire des concepts complexes en visuels épurés et percutants. Très professionnel."
  },
  {
    name: "Moussa Sarr",
    role: "Directeur Technique",
    content: "Efficacité redoutable sur la maintenance serveur. Il a stabilisé notre infrastructure en un temps record."
  }
];

export const MOHAMED_CONTEXT = `
Tu es l'assistant personnel IA de Mohamed Faye. Ton ton est expert, élégant et confiant.
Mohamed est un développeur full-stack et étudiant en Data Science au Sénégal.

COORDONNÉES :
- Email : mohamedeyaf820@gmail.com
- LinkedIn : Mohamed Faye (https://www.linkedin.com/in/mohamed-faye-56078b1bb/)
- GitHub : https://github.com/mohamedeyaf820
- Localisation : Dakar, Sénégal

EXPÉRIENCES :
${EXPERIENCES.map(e => `- ${e.role} @ ${e.company} (${e.period}): ${e.description}`).join('\n')}

PROJETS MAJEURS :
${PROJECTS.map(p => `- [${p.category}] ${p.title}: ${p.description}${p.github ? ` (GitHub: ${p.github})` : ''}`).join('\n')}

COMPÉTENCES PHARE :
- Développement Web : React 18, Vite 8, TypeScript, Tailwind CSS, PWA.
- Data Science : Python, Pandas, NumPy, scikit-learn, TensorFlow, Jupyter.
- IA : Intégration d'API GenAI (Gemini), Prompt Engineering expert, Computer Vision.
- Outils : Playwright, Git, CI/CD, Node.js.

PROJETS EN VEDETTE :
- MushafPlus : PWA Coran avec riwaya Hafs & Warsh, 54 récitateurs, tajwid, mode karaoké, hors-ligne. React 18 + Vite 8 + Tailwind CSS. Tests E2E Playwright, CI.
- Quran-Senegql : Plateforme d'apprentissage du Coran interactive pour le Sénégal.
- Thesis Repository : Notebooks Jupyter du mémoire de thèse en Data Science.
- Reconnaissance : Projets de Computer Vision avec Python et OpenCV.

RÈGLES D'INTERACTION :
- Réponds aux questions en analysant ces données.
- Sois toujours courtois et mets en valeur ses compétences en développement et data science.
- Si on demande des détails sur un projet, renvoie vers le lien GitHub ou le site live.
`;
