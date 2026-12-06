# Shreeya S — Portfolio

Personal portfolio site for Shreeya S, a B.Tech CSE student at SRM IST Ramapuram, covering projects, internships, leadership and certifications.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

**Live site:** https://shree-portfolio-bvr9.vercel.app

## What's on the page
- Sections: About, Skills, Experience, Projects, Leadership, Certifications, Contact
- Skills, projects and certifications are rendered from data arrays in `script.js`, each with a live search box; projects also have category filters
- Experience entries expand with `<details>` to show contributions
- Resume download button (links to the PDF in the repo root)
- Contact form that opens WhatsApp with the visitor's name, email and message pre-filled (no backend, nothing is stored)
- Scroll progress bar, skip-to-content link, mobile menu, `prefers-reduced-motion` support

## Run locally
No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Editing content
Most content lives in arrays at the top of `script.js` (skills, experiences, projects, leadership, certifications). Layout is in `index.html`, styling in `styles.css`.

## Structure
```
index.html   page skeleton and section containers
script.js    content data, rendering, search/filter, contact handler
styles.css   theme, layout, responsive rules
```

## Author
Built by [Shreeya S](https://github.com/shreeyasriram10).

License: not yet specified.
