# Mathis English 2

Appli d'anglais de Mathis (Erasmus Győr 2026–27, puis Australie), installable sur iPhone, façon « chemin d'unités + série de jours ».

- Site : **https://mathis-english-app.netlify.app** (compte Netlify Google, publié depuis la copie `Mathibobgtt/mathis-english`)
- Les modifications se font ici (`Mathibobgt/mathis-english`) ; l'action `.github/workflows/sync.yml` les fusionne dans `Mathibobgtt/mathis-english` toutes les 30 min (ou à la main : onglet Actions › Run workflow), ce qui déclenche la mise en ligne.
- `site/` : l'appli (page, styles, moteur `app.js`, contenu dans `site/content/`)
  - `s1.js` à `s6.js` : les 66 unités (10 parcours, dont « L'oral de tous les jours » ; dont « Voyage en famille » ; dont « Poser des questions » ; dont « Les mots clés » : get, take, make/do, go/come, put, look, give/keep, turn/run/work, petits mots), `fiches.js` : l'onglet Cours, `core.js` : sons, missions, sujets d'oral, `stories.js` : 10 histoires + expressions du jour
  - `legacy.js` : contenu repris de la première version (leçons 1-4, Ciné 1-2)
- Hors-ligne : `site/sw.js` garde tout dans le téléphone. **Quand un fichier change, augmenter `V` dans `sw.js` et les `?v=` dans `index.html`.**
- Rappels : `netlify/functions/push.mjs` (abonnement) et `push-cron.mjs` (toutes les heures) envoient une notification à l'heure choisie si la séance du jour n'est pas faite. Les clés VAPID sont générées une fois et gardées dans Netlify Blobs (ou lues dans les variables d'environnement si elles existent).
- Progression : dans le téléphone (localStorage), avec code de sauvegarde dans Profil. L'ancienne progression (v1) est reprise automatiquement.
- Motivation : quêtes du jour (récompense = gel de série + XP), 24 succès, test de fin de section, défi chrono, « Mes mots » (vocabulaire perso en révision espacée).
- Mots du jour : 5 nouveaux mots par jour tirés de `content/vocab.js` (liste à compléter), en révision espacée.
