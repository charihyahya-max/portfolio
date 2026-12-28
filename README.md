# Portfolio — Yahya Charih

React + Vite + CSS. FR par défaut, EN, mode clair/sombre.

## Installation
Node.js 20.19+ (ou 22.12+).

    npm install
    npm run dev       # développement
    npm run build     # production -> dist/
    npm run preview   # vérifier le build

## Formulaire de contact (FormSubmit, sans compte)
Les messages arrivent sur **charihyah@gmail.com**. Une seule activation :

1. Lancez `npm run dev` (ou publiez le site). Le formulaire ne marche pas en ouvrant le fichier HTML directement.
2. Envoyez un premier message test. L'écran affiche une erreur : c'est normal tant que ce n'est pas activé.
3. Dans Gmail (vérifiez les spams), ouvrez l'email de FormSubmit et cliquez **Activate Form**.
4. Renvoyez un message : « message envoyé » doit s'afficher et le message doit arriver.

L'activation peut être redemandée pour le domaine du site publié : refaites le test après la mise en ligne.
Anti-spam : champ piège `_honey` ; le captcha de FormSubmit est désactivé pour l'envoi sans rechargement.
Les messages passent par le service tiers FormSubmit, et l'adresse email est visible dans le code du site.

Alternative Formspree : mettez `VITE_FORMSPREE_ID=...` dans `.env`.

## Photo et CV
| Fichier | Emplacement exact |
|---|---|
| Photo (portrait vertical, ~720x880) | `public/images/profile.jpg` |
| CV en PDF | `public/cv/CV_Yahya_Charih.pdf` |

Ajoutez-les puis relancez `npm run dev` / `npm run build`. La photo remplace « YC » et le bouton CV apparaît.

## Modifier le contenu
- Textes FR/EN : `src/data/i18n.js`
- Projets : `src/data/projects.js`
- Certificats : `src/data/certificates.js` (images : `public/certificates/<id>.webp` et `thumbs/<id>.webp`)
- Contacts et compétences : `src/data/profile.js` (logos : `public/icons`, set Devicon, licence MIT)
- Couleurs : variables en haut de `src/styles/index.css` (noir `#0d0d0d`, or `#c8a96e`)

## Déploiement
**Vercel / Netlify** : importez le dépôt GitHub, build `npm run build`, dossier `dist`, puis déployez. Après la mise en ligne, envoyez un message test depuis le site publié.

## Confidentialité
Les copies web des certificats OFPPT ont la date de naissance, la CNI, le matricule et le code-barres masqués.
Ne publiez jamais les images originales dans le dépôt.
