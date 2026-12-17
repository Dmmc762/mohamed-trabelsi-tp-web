# Mon portfolio

Salut ! Ce dépôt contient mon portfolio personnel. Je m'appelle Mohamed Trabelsi et je suis étudiant en cybersécurité et informatique de gestion à l'ESEN Manouba. J'ai fait ce site pour présenter mon parcours, mes certifications et mon projet BENA.

C'est aussi un projet pour moi : j'ai voulu apprendre à construire un vrai site, avec du React, un petit serveur et un formulaire de contact qui fonctionne.

## Ce qu'il y a sur le site

Le site tient sur une seule page, avec un menu qui pointe vers chaque section :

- L'en-tête avec ma photo, mon nom et une courte présentation.
- **Formation** : le baccalauréat professionnel, les langues et les certifications.
- **Expériences & stages** : mon objectif de premier stage et mon projet BENA.
- **Compétences** : mes domaines techniques, affichés avec une animation au défilement.
- **Projets** : **BENA**, une boutique en ligne pour une ferme familiale du Cap Bon.
- **Contact** : mon adresse e-mail et un formulaire de contact.

J'ai aussi ajouté un bouton pour passer du thème sombre au thème clair et un bouton pour remonter en haut de la page. Le site est en français. Sur mobile, le menu se range dans un bouton et le formulaire s'affiche correctement.

## Les fichiers importants

- `src/data/site.ts` : c'est ici qu'il y a presque tout mon contenu (nom, présentation, certifications, compétences, formation, langues). Si je veux changer un texte, je le change dans ce fichier.
- `src/app/pages/` : les pages du site.
- `src/app/components/` : les composants comme le menu, le pied de page, le formulaire de contact ou le bouton « Retour en haut ».
- `src/worker/index.ts` : le petit serveur qui reçoit le formulaire et envoie le message par e-mail avec Resend.
- `src/styles.css` : les styles et les couleurs du site.
- `public/images/` : les images, dont l'affiche du projet BENA.

## Avec quoi je l'ai fait

- React et TypeScript pour l'interface.
- Vite pour le développement et le build.
- Tailwind CSS pour les styles.
- Hono pour le serveur.
- Cloudflare Workers pour l'hébergement.
- Resend pour l'envoi des e-mails du formulaire.

## Lancer le projet sur mon ordinateur

Il faut d'abord installer les dépendances :

```sh
npm ci
```

Ensuite, pour lancer le site en local :

```sh
npm run dev
```

Le site s'ouvre sur `http://localhost:5173`.

Pour vérifier les types TypeScript :

```sh
npm run typecheck
```

Pour faire le build :

```sh
npm run build
```

Le build crée les fichiers du site dans `dist/client` et le Worker dans `dist/portfolio/index.js`.

## Le formulaire de contact

Le formulaire envoie les champs nom, e-mail et message à la route `POST /api/contact` de mon Worker. J'ai ajouté une protection simple contre le spam : un champ caché (honeypot), un délai minimum avant l'envoi et une limite de messages par adresse IP.

Pour que l'envoi marche vraiment, j'ai besoin d'une clé API Resend. Elle s'appelle `RESEND_API_KEY` et je l'enregistre dans Sites → Secrets, en production. Je ne la mets pas dans le code, sinon n'importe qui pourrait la voir sur GitHub. Les messages arrivent dans ma boîte mail `mtrabelsi729@gmail.com`.

Si la clé n'est pas là, la route répond « Envoi indisponible pour le moment » et le site propose d'écrire directement par e-mail.

## Le déploiement

Le fichier `deploy.json` indique où se trouvent le Worker et les fichiers du site après le build. Je déploie ensuite la version de production avec mon outil d'hébergement.

Le dossier `wrangler.json` sert à la configuration de Cloudflare Wrangler pendant le développement.

## Ce que j'ai appris

En faisant ce projet, j'ai appris à organiser un site en composants, à gérer le mode sombre et le mode clair, à faire un site qui marche sur téléphone, et à écrire une petite API pour recevoir des messages. J'ai aussi appris qu'il faut faire attention aux secrets et ne jamais les écrire dans le code.

Merci d'avoir lu !
