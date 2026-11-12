# BenRidas Fitness

Site personnel consacré au bodybuilding, à la progression et au quotidien de Ben à Marseille. La version « Performance sobre » présente le journal, le parcours, une galerie, les collaborations vidéo et le contact.

## Prérequis

- Node.js 24, indiqué dans `.nvmrc` ; version utilisée pour les vérifications : 24.22.1.
- npm, fourni avec Node.js.

Stack : Angular 22.2.2, TypeScript 6, composants standalone, SCSS et export statique prérendu. Les dépendances sont verrouillées dans `package-lock.json`.

## Récupérer et lancer le projet

Remplacer `<URL_DU_DEPOT>` par l’URL de ce dépôt :

```sh
git clone <URL_DU_DEPOT> ben-fitness-site
cd ben-fitness-site
npm ci
npm start
```

Ouvrir [http://127.0.0.1:4200](http://127.0.0.1:4200). Arrêter le serveur avec Ctrl+C.

`npm ci` installe les versions du lockfile. Il est nécessaire après un clonage : les dépendances et l’export compilé ne sont pas inclus dans Git.

## Vérifier et construire

```sh
npm run check
npm test
npm run build
```

Le build Angular prérend quatre routes, puis `scripts/prepare-static.mjs` prépare la sortie dans `dist/ben/browser`.

Pour consulter cet export :

```sh
npm run preview
```

Le serveur statique utilise également [http://127.0.0.1:4200](http://127.0.0.1:4200) : arrêter le serveur de développement avant de lancer l’aperçu. Ne pas ouvrir directement `index.html` en mode fichier.

Les tests couvrent les garde-fous de publication, les métadonnées, le retour en aperçu et les réponses HTTP du gestionnaire statique, dont les erreurs 404 et le type JPEG. Ils utilisent des configurations isolées et nettoient leurs fichiers temporaires sous `qa`.

## Organisation du code

| Chemin | Rôle |
|---|---|
| `src/app/app.routes.ts` | Routes de l’application |
| `src/app/pages/home/` | Composition de l’accueil, collaborations, contact et copie de l’email |
| `src/app/pages/information/` | Informations légales, confidentialité et page introuvable |
| `src/app/components/header/` | Navigation, menu mobile, ancres et focus |
| `src/app/components/journal/` | Cartes, onglets et navigation au clavier |
| `src/app/components/parcours/` | Présentation personnelle |
| `src/app/components/mediterranee/` | Galerie |
| `src/app/content/site.ts` | Contenus du journal, liens Instagram, contact et étapes de création |
| `src/app/content/journal-entry.ts` | Type des contenus du journal |
| `src/styles.scss` | Polices, couleurs, espacements et styles communs |
| `public/assets/` | Photos WebP, polices locales, licences, icônes et image de partage |
| `scripts/` | Préparation de l’export, aperçu local, vérifications et tests |
| `release.config.json` | Informations et validations de publication |

## Modifier les contenus

Les titres, descriptions, textes alternatifs et liens du journal sont dans `src/app/content/site.ts`. Les textes de présentation et les mises en page sont dans les composants et pages correspondants.

Les photos possèdent des variantes 480 px, 960 px et originales. Conserver les proportions et mettre à jour les chemins/`srcset` lors d’un remplacement. Les cadrages visibles sont définis dans les SCSS.

Les vidéos s’ouvrent sur Instagram après un clic ; aucun lecteur externe n’est chargé à l’arrivée. Le contact utilise des liens `mailto:`, sans formulaire ou backend. Aucun catalogue, paiement ou espace membre n’est intégré.

L’image `public/assets/images/benridas-fitness-share.jpg` mesure 1200 × 630 px ; elle sert aux métadonnées d’une future version publique approuvée.

## Routes et publication

Routes : `/`, `/mentions-legales`, `/confidentialite` et `/404`. Les autres adresses affichent la page introuvable ; le serveur d’aperçu renvoie un statut HTTP 404.

La configuration livrée reste en mode aperçu : `publicationApproved:false`, `legalPagesReviewed:false` et informations réelles non renseignées. Le build est possible dans cet état et produit un export non indexable (`noindex,nofollow`, robots bloquant, sans sitemap public).

```sh
npm run release:check
```

Cette commande signale les informations et validations manquantes ; son refus est attendu tant que la publication n’est pas préparée. Les champs du JSON ne remplissent pas automatiquement les pages d’information.

Avant une publication, renseigner les informations réelles, adapter les pages, vérifier les droits des contenus et obtenir l’accord de publication. Une configuration approuvée fait générer les URL canoniques, l’image de partage absolue et le sitemap. Les pages 404 et le fallback CSR restent non indexables.

L’hébergement devra servir les routes générées et `404.html` avec un statut 404 pour les adresses inconnues. Le dépôt ne contient aucun workflow de déploiement.

## Fichiers locaux exclus de Git

`.gitignore` exclut les dépendances, builds, caches, fichiers `.env`, sauvegardes `Sorties_IA`, rapports d’audit, recherches et captures de contrôle. Le projet se reconstruit à partir des sources, des assets et du lockfile.

Les contrôles sur téléphone physique, Safari/iOS et dans le navigateur Instagram restent à effectuer avant diffusion.

## Polices et licences

Barlow Condensed et Inter sont auto-hébergées. Leurs licences sont conservées dans `public/assets/fonts/BARLOW-LICENSE.txt` et `public/assets/fonts/INTER-LICENSE.txt`.
