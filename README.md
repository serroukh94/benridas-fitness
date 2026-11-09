# BEN. — Site personnel, version de développement 0.1

Intégration Angular de la maquette Figma auditée : bodybuilding, création vidéo, journal personnel et Marseille. Les textes et les six photographies viennent du fichier de référence. Aucune qualification, commande client ou statistique commerciale n'est ajoutée.

## Ouvrir la version déjà construite

L'archive contient le code et l'export statique dans `dist/ben/browser`.

1. Extraire l'archive dans un dossier de travail.
2. Avec Node.js installé, lancer `Ouvrir-Apercu.cmd` sous Windows, exécuter `node scripts/preview.mjs` depuis ce dossier, ou lancer `Start-Preview.ps1` dans PowerShell.
3. Ouvrir `http://127.0.0.1:4200` dans un navigateur.
4. Arrêter le serveur avec Ctrl+C.

Ne pas ouvrir directement `index.html` en mode fichier : le routage et les modules nécessitent un serveur HTTP.

## Développer et reconstruire

Node.js 24.15 ou supérieur dans la branche24, ou Node22.22.3+, est compatible avec Angular22. Le fichier `.nvmrc` indique la branche24. La version Node23 installée lors de l'intégration ne convient pas à Angular22.

```sh
npm ci
npm start
```

Pour produire puis vérifier la sortie statique :

```sh
npm run check
npm test
npm run build
npm run preview
```

Les dépendances sont verrouillées dans `package-lock.json`. Node sert au développement et au build ; l'hébergement final reçoit des fichiers statiques.

Les huit tests livrés vérifient les contrôles de publication, la régénération des métadonnées, le retour en aperçu et les réponses du serveur statique. Ils utilisent des fichiers temporaires dans `qa`, puis les retirent. La compilation nettoie sa sortie `dist/ben` pour éviter de conserver des fichiers d'une ancienne version.

## Organisation

- `src/app/content/site.ts` : adresse de contact, fiches du journal, liens des Reels, exemples et processus de création.
- `src/app/pages/home` : hero, créations, contact et composition de la page.
- `src/app/components/header` : navigation mobile et desktop, ancres et états.
- `src/app/components/journal` : cartes, sélection et navigation au clavier.
- `src/app/components/parcours` et `mediterranee` : sections éditoriales.
- `src/styles.scss` : couleurs, polices, styles des actions et règles communes.
- `public/assets` : vraies photos optimisées, polices locales et icône native exportée de Figma.
- `scripts/preview.mjs` : serveur de recette local, routes statiques et vraie réponse404.

## Modifier un contenu

1. Remplacer la photo concernée dans `public/assets/images` en conservant le nom ou mettre à jour son chemin dans les données.
2. Préparer les versions480px et960px sans changer le cadrage original. Les cadrages visibles sont définis par les composants.
3. Modifier le titre, le contexte, le texte alternatif et le lien dans `site.ts`.
4. Pour les actions du journal, renseigner le libellé sans flèche : le composant l'ajoute.
5. Reconstruire et contrôler le contenu sur mobile et desktop.

Les vidéos s'ouvrent sur Instagram après un clic volontaire. Aucun lecteur externe, flux automatique ou téléchargement vidéo n'est chargé à l'arrivée.

## Routes et publication

Les routes sont `/`, `/mentions-legales`, `/confidentialite` et `/404`. Les pages d'information livrées contiennent uniquement les éléments connus : elles restent à compléter avec l'identité exacte de l'éditeur et les informations de l'hébergement avant publication publique.

`release.config.json` conserve les éléments manquants sans valeur inventée. `npm run release:check` explique ce qui reste à renseigner. L'export de développement est volontairement non indexable. Après configuration réelle et validation des textes, `prepare-static.mjs` peut générer les URL canoniques, le sitemap et les métadonnées de partage absolues.

Ne pas activer `publicationApproved` ni `legalPagesReviewed` avant validation de la version et des informations réelles. Aucun site public, domaine ni hébergement payant n'a été créé dans cette livraison.

Quand `publicationApproved` est activé, le build impose les mêmes contrôles que `release:check` avant de préparer une sortie indexable. Les champs du JSON ne remplissent pas automatiquement les textes : vérifier leur présence dans les pages d'information. En mode aperçu, le build reste possible sans ces informations et retire les métadonnées publiques et le sitemap d'une préparation précédente.

L'hébergeur choisi doit servir les routes générées et utiliser `404.html` avec un statut404 pour les adresses inconnues. Ne pas renvoyer systématiquement toutes les adresses vers l'accueil avec un statut200.

## Validation

La recette est effectuée sur Chrome local, avec contrôle du responsive, des liens, des images, du menu, de la sélection du journal, du clavier et des routes. Les résultats précis sont consignés dans `VALIDATION.md` après exécution.

Safari/iOS et le navigateur intégré d'Instagram sur un téléphone réel restent à vérifier avec Ben. Un contrôle de laboratoire ne constitue pas une mesure des performances de terrain.

## Versionner le projet

Le dépôt doit contenir les sources, `public`, les scripts, `package.json`, `package-lock.json` et la documentation. Les dépendances, caches, builds, fichiers `.env`, rapports locaux dans `Sorties_IA` et fichiers temporaires de tests sont exclus par `.gitignore`. Garder les fichiers de licence des polices dans `public/assets/fonts`.

Avant un commit, contrôler les fichiers avec `git status --short` et `git diff --cached`. Pour reconstruire les fichiers statiques après un clone, utiliser une version Node compatible, puis `npm ci`, `npm run check`, `npm test` et `npm run build`.

La livraison locale ne définit aucun remote Git ni workflow de déploiement. Les réglages de publication automatique doivent être contrôlés dans le dépôt et chez l'hébergeur qui seront choisis.

## Référence et crédits

Figma : `TLIkmGLXlxKPBAeJGgWU4k`, références mobile360 `235:781`, tablette768 `235:908`, paysage1024 `236:769`, desktop1440 `155:227`. Le fichier conservait certains nomsV4.2 au moment de l'intégration.

Polices Barlow Condensed et Inter auto-hébergées via Fontsource. Les licences sont conservées dans `public/assets/fonts`. Le repère de lecture réutilise le SVG natif28×28 du composant Figma, placé dans son cercle sable44×44.
