# Mohan M — Personal Portfolio (v1)

A clean, responsive personal portfolio website built from scratch using pure HTML, CSS, and JavaScript—no frameworks required. It showcases my projects, technical skills, certifications, and education, complete with a persistent Light/Dark mode toggle.

## Features

- **Warm Cream & Obsidian Theme:** A high-contrast, editorial color palette powered by CSS Custom Properties (`:root` and `[theme="dark"]`).
- **Persistent Dark Mode Toggle:** JavaScript switches themes seamlessly and saves the user's preference in `localStorage` so it persists across page reloads.
- **Smooth Navigation:** CSS `scroll-behavior: smooth` paired with a JavaScript-powered "Back to top" button for fluid movement between sections.
- **Typography & Hierarchy:** Styled with **Space Grotesk** for sharp headings and **DM Sans** for readable body text, using fluid `clamp()` sizing on the hero headline.
- **Semantic HTML5:** Structured with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` for clean readability and accessibility.

## Tech Stack

- **HTML5** — Semantic structure and metadata
- **CSS3** — CSS Grid, Flexbox, Custom Properties (variables), and smooth transitions
- **JavaScript (ES6+)** — DOM manipulation, event listeners, and `localStorage`
- **Google Fonts** — Space Grotesk & DM Sans

## Sections

1. **Header:** Brand logo, anchor navigation links (`Projects`, `Skills`, `About`, `Contact`), and the Light/Dark mode switch.
2. **Hero:** Introduction, role summary, and portrait image.
3. **Projects:** 3-column grid highlighting *Farmer OS*, *Placement Readiness*, and *Farmer Marketplace*.
4. **Skillset:** Two-row layout featuring technical skill badges on top and certifications / competitive programming ratings (AtCoder, Codeforces) below.
5. **About Myself:** Certifications (*Redis Associate Developer*, *NPTEL Demystifying Networks*, *Oracle OCI Foundation*) and academic background (*B.Tech in AI & ML, St. Joseph's College of Engineering*).
6. **Footer / Contact:** Direct email link, LinkedIn, GitHub, X (formerly Twitter), and a smooth "Back to top" link.

## Project Structure

```text
portfolio/
├── index.html         # Main HTML skeleton
├── style.css          # Theme variables, layout, and styling
├── script.js          # Dark mode toggle & smooth scroll logic
├── website-logo.png   # Favicon and hero image
└── README.md          # Project documentation
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/MohanMadhavan/YOUR-REPO-NAME.git
   ```
2. Open the project folder:
   ```bash
   cd YOUR-REPO-NAME
   ```
3. Open `index.html` directly in any modern web browser (or use the **Live Server** extension in VS Code).

## Roadmap (Planned for v2)

- [ ] Sticky glassmorphism header with `scroll-padding-top`
- [ ] Mobile-responsive `@media` queries and hamburger menu
- [ ] Alternating muted section backgrounds & eyebrow labels
- [ ] GitHub and Live Demo links inside each project card

## Contact

- **Email:** [mohanmadhavan@hotmail.com](mailto:mohanmadhavan@hotmail.com)
- **LinkedIn:** [linkedin.com/in/mohanmadhavanx](https://www.linkedin.com/in/mohanmadhavanx/)
- **GitHub:** [github.com/MohanMadhavan](https://github.com/MohanMadhavan)
- **X (formerly Twitter):** [x.com/MohanMadhavan](https://www.x.com/MohanMadhavan)

---

*Built by Mohan M · 2026*