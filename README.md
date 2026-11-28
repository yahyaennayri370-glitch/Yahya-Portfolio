# Portfolio — Yahya Ennayri

Site vitrine one-page (HTML / CSS / JS pur, sans dépendance), construit à partir du CV
« ENNAYRI YAHYA GL.pdf » et inspiré du style éditorial de la page de référence Mindy :
photo en noir et blanc, grand titre serif italique, cartes « vitrifiées » flottantes,
canvas blanc sur halo bleu.

## Structure

```
portfolio/
├── index.html                     # toute la page (7 sections)
├── assets/
│   ├── css/styles.css            # design system + responsive + impression
│   ├── js/main.js                # menu, révélations, parallax, copie email
│   ├── img/yahya-portrait-hero.jpg   # photo N&B recadrée (hero)
│   ├── img/yahya-face.jpg            # recadrage visage (aperçu réseaux sociaux)
│   ├── img/yahya-portrait.jpg        # recadrage carré
│   ├── img/yahya-avatar.jpg          # version légère
│   └── cv/ENNAYRI-YAHYA-CV.pdf      # CV téléchargeable depuis la page
└── README.md
```

## Sections

1. **Hero** — titre, accroche, CTA, photo N&B + 4 cartes de compétences flottantes
2. **Bandeau technologies** — défilement infini (pause au survol)
3. **À propos** — profil, chiffres clés, fiche express (diplômes, cours, langues)
4. **Compétences** — bento grid : data/BI, back-end, front-end, IA générative,
   outils, langues, méthode de travail
5. **Projets** — LeadGen Maroc, plateforme de gestion des stages, app de gestion de tâches
   (maquettes d'interface dessinées en CSS)
6. **Parcours** — 2 stages + formation, frise chronologique
7. **Contact** — email (copie en un clic), téléphone, LinkedIn, GitHub, CV, localisation

## Modifier le contenu

- Textes : `index.html` (tout est en clair, balises sémantiques).
- Couleurs / typographies : variables CSS en haut de `assets/css/styles.css`
  (`--paper`, `--ink`, `--accent`, `--serif`, `--sans`, `--mono`).
- Photo : remplacer `assets/img/yahya-portrait-hero.jpg` (ratio 4:5 recommandé,
  noir et blanc, visage dans le tiers supérieur).

## Tester / publier

- En local : ouvrir `index.html` dans un navigateur (aucun build, aucun serveur requis).
- Publier : déposer le dossier `portfolio/` sur Netlify, Vercel, GitHub Pages ou
  n'importe quel hébergeur statique. Le site est 100 % statique.

## Accessibilité & performance

- Contraste ≥ 4.5:1, focus visible, `prefers-reduced-motion` respecté.
- Navigation clavier complète, menu mobile accessible (aria-expanded).
- Images optimisées (JPEG ~150 Ko), polices Google (Fraunces / Archivo / JetBrains Mono).
- Aucun JavaScript externe, aucun traqueur.
