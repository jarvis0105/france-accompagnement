# France Accompagnement — site vitrine

Site statique trilingue (français, arabe, anglais) d'une future activité **privée d'assistance administrative** aux personnes étrangères en France.
Nom de travail : « France Accompagnement » — slogan : « Vos démarches en France, notre accompagnement à chaque étape ».

> Service privé, indépendant de l'administration. Pas de conseil juridique (consultation juridique réservée aux professions habilitées, loi n° 71-1130 du 31 décembre 1971).

## Structure

```
index.html, *.html        Pages françaises (accueil + 14 pages)
en/*.html                 Pages anglaises
ar/*.html                 Pages arabes (lang="ar" dir="rtl")
404.html                  Page d'erreur trilingue
assets/css/style.css      Feuille de style unique (propriétés logiques → LTR et RTL)
assets/js/main.js         Menu mobile + envoi AJAX des formulaires (Web3Forms)
assets/fonts/             Polices auto-hébergées (Newsreader, IBM Plex Sans / Plex Sans Arabic, Noto Naskh Arabic — licence SIL OFL)
assets/img/               Favicon SVG, icône Apple
assets/img/photos/        Photographies Unsplash (licence Unsplash), en WebP 800 et 1600 px
favicon.ico, robots.txt, sitemap.xml (avec alternatives hreflang), vercel.json
tools/config.mjs          Paramètres globaux (domaine, téléphone, clé Web3Forms)
tools/content/{fr,en,ar}.mjs  Tous les textes, par langue
tools/build.mjs           Générateur des pages HTML
tools/check.mjs           Vérifications automatiques (Playwright)
```

Le site publié est **100 % statique, sans étape de build** : les fichiers HTML générés sont versionnés et servis tels quels.
Pour modifier un texte ou le gabarit, éditer `tools/content/*.mjs` ou `tools/build.mjs`, puis :

```bash
node tools/build.mjs      # régénère les 45 pages, la 404, sitemap.xml et robots.txt
node tools/check.mjs      # vérifie toutes les pages (nécessite Playwright)
```

⚠️ Une modification faite directement dans un `.html` généré sera écrasée à la génération suivante.

Les éléments à compléter sont surlignés en jaune sur le site (classe `.todo`). Pour les lister :

```bash
grep -rn 'class="todo' --include=*.html . | wc -l
```

## Ce qui reste à compléter avant la mise en ligne

- **Nom définitif** : vérifier la disponibilité à l'INPI (marque) et du nom de domaine ; un nom contenant « France » doit éviter toute confusion avec un service public.
- **Statut juridique**, **SIRET**, **adresse**, directeur de la publication (mentions légales, pied de page, CGV).
- **Assurance responsabilité civile professionnelle** (assureur, contrat).
- **Téléphone et WhatsApp** : le numéro actuel `+33 1 99 00 00 00` est **factice** (`tools/config.mjs`).
- **E-mail de contact, horaires**, modalités de rendez-vous (présentiel ou à distance).
- **Clé Web3Forms** : remplacer `A_REMPLACER_PAR_LA_CLE_WEB3FORMS` dans `tools/config.mjs` (clé gratuite sur web3forms.com), puis régénérer. Vérifier les conditions et la localisation des données de Web3Forms (RGPD).
- **Domaine** : remplacer `https://domaine-a-definir.example` dans `tools/config.mjs` (canonical, hreflang, sitemap, robots.txt).
- **Tarifs** : tous les forfaits affichent « Tarif à définir » (prix TTC, modalités de paiement).
- **Présentation du ou des fondateurs** (page Qui sommes-nous).
- **Textes juridiques** (mentions légales, confidentialité, CGV) : modèles à **compléter et faire valider par un professionnel du droit** — notamment médiateur de la consommation, durées de conservation, sous-traitants, transferts hors UE, formulaire de rétractation.
- **Relecture des traductions** arabe et anglaise par un professionnel.
- **Photographies** : issues d'Unsplash (licence Unsplash, usage commercial autorisé, crédit facultatif — un crédit figure dans les mentions légales). À remplacer idéalement par des photos propres au cabinet (locaux, documents), sans montrer de personnes présentées comme clients.
- Évolution prévue : espace de dépôt sécurisé de documents (non inclus dans cette version).

## Déploiement sur Vercel

1. Sur vercel.com : *Add New → Project*, importer le dépôt GitHub `france-accompagnement`.
2. Framework preset : **Other** ; pas de commande de build ; répertoire de sortie : racine (`.`).
3. Déployer. `vercel.json` active `cleanUrls` (`/contact` sert `contact.html`) ; `.vercelignore` exclut `tools/` et ce README.
4. Ajouter le domaine définitif dans *Settings → Domains*, puis mettre à jour `SITE.url` dans `tools/config.mjs` et régénérer.

## Choix techniques

- HTML/CSS/JS sans dépendance ni framework ; aucun cookie, aucun outil de mesure d'audience, aucune police chargée depuis un service tiers.
- Accessibilité : lien d'évitement, focus visibles, contrastes AA, `prefers-reduced-motion`, formulaires étiquetés, messages d'état annoncés (`aria-live`).
- Arabe : vraie mise en page RTL (propriétés CSS logiques), numéros de téléphone isolés en `dir="ltr"`, sigles latins isolés (`<bdi>`).
- Données structurées `ProfessionalService` sans adresse, téléphone ni avis (rien d'inventé).
