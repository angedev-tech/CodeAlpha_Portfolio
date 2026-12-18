# Portfolio Angelo Koffi

Portfolio statique en HTML, CSS et JavaScript de Angelo Koffi, développeur web front-end à Lomé.

## Fonctionnalités

- Navigation responsive avec menu mobile accessible
- Thèmes clair et sombre mémorisés localement
- Section active et indicateur de progression
- Projets publics avec captures, technologies et liens vers le site ou le code
- Compétences décrites et reliées à des preuves
- Visionneuse de certificats avec `<dialog>`
- Validation accessible du formulaire avec repli par e-mail
- Métadonnées Open Graph, Twitter Card, JSON-LD, favicon, robots.txt et sitemap
- Images locales redimensionnées pour le portrait et l’aperçu principal

## Stack

- HTML5
- CSS3
- JavaScript ES6+
- Aucun framework ni étape de compilation

## Structure

- `index.html` : structure, métadonnées et données structurées
- `style.css` : thème, mise en page responsive et composants
- `script.js` : données, menu, thème, navigation active, certificats et formulaire
- `assets/` : images locales du portfolio
- `robots.txt` : directives d’indexation
- `sitemap.xml` : plan du site

## Lancement local

Depuis la racine du dépôt :

```powershell
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000/`.

## Déploiement GitHub Pages

Le dépôt peut être publié directement depuis sa branche principale avec GitHub Pages. Les liens restent relatifs afin de préserver le sous-chemin `/CodeAlpha_Portfolio/`.

## Vérifications à effectuer

- Largeurs : 360, 768, 1280 et 1920 px
- Navigation au clavier uniquement
- Lecture avec VoiceOver ou NVDA
- JavaScript désactivé
- Thèmes clair et sombre
- Préférence de mouvement réduit
- Connexion lente
- Lighthouse mobile : Performance, Accessibilité, Bonnes pratiques et SEO

## Informations à compléter

- Lien LinkedIn
- CV PDF
- Liens officiels de vérification des certificats
- Confirmation des dépôts GitHub de chaque projet
- Adresse e-mail professionnelle confirmée

## Résumé avant / après

Avant : un hero principalement portraituré, des pourcentages non vérifiables, des projets sans lien vers le code, un formulaire limité à `mailto:` et peu de métadonnées de partage.

Après : une proposition principale orientée recrutement, un projet visible dans le hero, des cartes de projets structurées, des compétences reliées à des preuves, une visionneuse accessible, deux thèmes mémorisés, une navigation mobile renforcée et les fichiers SEO statiques nécessaires.
