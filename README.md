# AngeDev.tech • CodeAlpha Portfolio

[Live demo](https://angedev-tech.github.io/CodeAlpha_Portfolio/) · [Recording guide](DEMO.md)

I built this bilingual portfolio during my front-end development internship at CodeAlpha. It brings together five public projects, the decisions behind their interfaces, and six credentials. The live link reflects the last published version.

![Desktop home page](assets/demo1440.jpg)

<details>
<summary>Mobile and full HD previews</summary>

<img src="assets/demo390.jpg" width="320" alt="Phone layout">
<img src="assets/demo1920.jpg" alt="Full HD layout">

</details>

## Explore the site

- Filter projects, open a case study and compare the live site with its source.
- Follow a skill to a project or expand a milestone in the learning timeline.
- Browse credentials with arrow keys, swipe, zoom or use fullscreen in supported browsers. Escape closes a dialog.
- Switch languages without losing form entries. Language and theme preferences persist locally.
- Pick a service to preselect an enquiry. The form prepares a mailto draft. Visitors review and send it in their own mail app.

## Run locally

Open the repository folder in VS Code and use **Open with Live Server** on `index.html`. Alternatively, with Python 3 installed, run `python -m http.server 8000` and visit [localhost](http://localhost:8000/). No package installation or build step is required by the site.

## Structure

| Path | Responsibility |
| --- | --- |
| index.html | Semantic page structure, form and social metadata |
| style.css | Colour tokens, typography, Grid, Flexbox, responsive layouts and motion |
| data.js | Bilingual project, service, credential and milestone content |
| script.js | Native DOM events, dialog controls, localStorage, validation and IntersectionObserver |
| assets/ | Original documents, portrait, screenshots, WebP previews, SVG icons, fonts and credits |
| robots.txt, sitemap.xml | Published site location |

Keep paths relative for GitHub Pages. Project order in `data.js` matches the site URLs and numbered screenshots.

## Design and accessibility

The two-column introduction stacks on smaller screens. Local variable fonts and responsive images limit network requests. The portrait loads immediately while offscreen previews load lazily. Keyboard users have a skip link, visible focus indicators and native modal focus management. Reduced motion disables animations and turns the moving tool list into a manually scrollable row.

## Lessons learned

Separating content from interaction logic made it possible to switch languages without replacing form controls. Testing narrow screens revealed why the portrait needed a different position on mobile. Comparing the deployed projects with GitHub also showed why deployment names are unreliable repository identifiers.

## Author and credits

Angélo Koffi EDEMNAWO · Lomé, Togo · [GitHub](https://github.com/angedev-tech) · [LinkedIn](https://www.linkedin.com/in/koffi-angélo-edemnawo-861206448/) · [Personal website](https://ange-dev-tech.vercel.app/)

CodeAlpha front-end internship project. Screenshots show public project pages. Credentials come from freeCodeCamp, Simplilearn SkillUp The Hacking Project, Hacktoberfest and Dev3pack. Technology icons by [Devicon](https://github.com/devicons/devicon). Inter, Space Grotesk and JetBrains Mono distributed through Fontsource. See the corresponding license files in `assets/`.
