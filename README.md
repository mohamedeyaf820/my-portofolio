# Portfolio de Mohamed Faye

Data scientist à Dakar, mathématicien de formation.

## Contenu

- **Parcours** : stage à l'AIMS Jemmal Incubator (jusqu'au 1er février 2027), Master à AIMS Sénégal (domaine machine learning), Master 1 et licence à l'UCAD
- **Certification** : *AI Engineer Agentic Track: The Complete Agent & MCP Course* ([vérifier](https://www.udemy.com/certificate/UC-b89de452-fca3-4d9a-9a4b-11802537c5ec/))
- **MushafPlus** : lire le Coran en Hafs ou en Warsh, l'écouter et prier à l'heure ([mushafplus.com](https://mushafplus.com))
- **Samm Wergu Yaram** : sécuriser un assistant de santé publique, hackathon Deep Learning IndabaX Sénégal 2026
- **Article IEEE iThings 2026** : *Machine Learning for Agricultural Variable Prediction in Wireless Sensor Networks and IoT Environments: A Comparative Study with Statistical Validation* ([programme](https://ieee-cybermatics2026.org/program/cybermatics#ithings-2)), publication à venir
- **TrustFund**, **Sama Certif**, **Al-Kamil**, **Waraqa Studio**

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # vérifie les types, puis génère dist/
```

React, TypeScript et Vite. Aucune clé à fournir.

## Modifier

- Textes : `src/fr.tsx` et `src/en.tsx`. Changez les deux : la compilation échoue s'il manque une traduction.
- Contact, liens de l'article et du certificat, résultats, fin du stage : `src/content.ts`
- Structure de la page : `src/App.tsx`
- Titre et description pour Google : `index.html` (français) et `en/index.html` (anglais)
- Couleurs, tailles et mise en page : `src/styles.css`
- Portrait et écrans : `public/img/`
- Aperçu affiché sur WhatsApp et LinkedIn : `public/img/partage-fr.jpg` et `partage-en.jpg` (1200 × 630), à refaire si le portrait change

Quand l'article sera publié, ajoutez son lien dans `paper` (`src/content.ts`) et changez `research.status` dans les deux langues.

## Langues

Le site a deux pages : `/` en français et `/en/` en anglais. Pour que Google les relie, la compilation a besoin de l'adresse du site : Vercel la fournit seul, ailleurs définissez `SITE_URL`.

## Contact

[mohamed.faye@aims-senegal.org](mailto:mohamed.faye@aims-senegal.org), [mohamedeyaf820@gmail.com](mailto:mohamedeyaf820@gmail.com), [LinkedIn](https://www.linkedin.com/in/mohamed-faye-56078b1bb/), [GitHub](https://github.com/mohamedeyaf820)
