# Mathis English 2

Appli d'anglais de Mathis (Erasmus Győr 2026–27, puis Australie), installable sur iPhone, façon « chemin d'unités + série de jours ».

- Site : https://mathis-english.netlify.app (chaque envoi sur `main` est publié automatiquement par Netlify)
- `site/` : l'appli (page, styles, moteur `app.js`, contenu dans `site/content/`)
  - `s1.js` à `s5.js` : les 27 unités (5 parcours), `fiches.js` : l'onglet Cours, `core.js` : sons, missions, sujets d'oral
  - `legacy.js` : contenu repris de la première version (leçons 1-4, Ciné 1-2)
- Hors-ligne : `site/sw.js` garde tout dans le téléphone. **Quand un fichier change, augmenter `V` dans `sw.js` et les `?v=` dans `index.html`.**
- Rappels : `netlify/functions/push.mjs` (abonnement) et `push-cron.mjs` (toutes les heures) envoient une notification à l'heure choisie si la séance du jour n'est pas faite. Clés VAPID dans les variables d'environnement Netlify (`VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`).
- Progression : dans le téléphone (localStorage), avec code de sauvegarde dans Profil. L'ancienne progression (v1) est reprise automatiquement.
