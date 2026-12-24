/** Les faits communs aux deux langues. Parcours : CV d'octobre 2026. Résultats : mémoire AIMS. Textes : fr.tsx et en.tsx. */
import type { ReactNode } from 'react';

export const person = {
  emails: ['mohamed.faye@aims-senegal.org', 'mohamedeyaf820@gmail.com'],
  phone: '+221 77 303 75 60',
  whatsapp: 'https://wa.me/221773037560',
  linkedin: 'https://www.linkedin.com/in/mohamed-faye-56078b1bb/',
  github: 'https://github.com/mohamedeyaf820',
};

export const paper = {
  title:
    'Machine Learning for Agricultural Variable Prediction in Wireless Sensor Networks and IoT Environments: A Comparative Study with Statistical Validation',
  authors: ['Mohamed Faye', 'Joel Rostand Nteupe', 'Damien Wohwe Sambo', 'Wajdi Elleuch'],
  programme: 'https://ieee-cybermatics2026.org/program/cybermatics#ithings-2',
  notebooks: 'https://github.com/mohamedeyaf820/thesis-repository',
};

export const certificate = {
  title: 'AI Engineer Agentic Track: The Complete Agent & MCP Course',
  number: 'UC-b89de452-fca3-4d9a-9a4b-11802537c5ec',
  href: 'https://www.udemy.com/certificate/UC-b89de452-fca3-4d9a-9a4b-11802537c5ec/',
};

/** Le stage va jusqu'au 1er février 2027 inclus : ensuite, « En cours » et « En ce moment » disparaissent. */
export const internshipOngoing = Date.now() < Date.parse('2027-02-02');

/** Erreur (RMSE) sur l'humidité, jeu IoTProcessed : tableau 4.7 du mémoire. Sans nom : la règle simple, à traduire. */
export const humidity = [
  { model: 'XGBoost', error: 3.532, best: true },
  { model: 'Random Forest', error: 3.861 },
  { model: undefined, error: 4.02 },
  { model: 'LSTM', error: 4.3 },
];

export interface Link {
  href: string;
  label: string;
}

export interface Step {
  when: string;
  what: string;
  where: string;
  detail?: string;
  link?: Link;
}

/** Un chapitre du parcours : ce que j'ai fait à gauche, le diplôme qui va avec à droite. */
export interface Chapter {
  title: string;
  now?: boolean;
  work: Step[];
  study: Step;
}

/** Un verbe, ses outils, et les travaux de la page où il a servi. */
export interface Skill {
  verb: string;
  tools: ReactNode;
  seen: Link[];
}

export interface OtherProject {
  id: string;
  name: string;
  what: string;
  detail: string;
  stack: string;
  status?: string;
  link?: Link;
}
