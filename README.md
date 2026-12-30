# Portfolio

Portfolio for scientific computing work. Plain HTML/CSS/JS, no build step.

## Edit
All content lives in [js/data.js](js/data.js). Each entry in `projects` gets its own page at `project.html?id=<id>`.

| Replace | With |
|---|---|
| `assets/resume.pdf` | your resume |
| `assets/papers/*.pdf` | your papers |
| `assets/presentations/*.pdf` | your slides |
| `assets/images/thumbs/<id>.png` | a figure for each project page |

## Preview
```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy on GitHub Pages
1. Create a repo named `<username>.github.io` (or any name).
2. Push these files to `main`.
3. Settings → Pages → Deploy from branch → `main` / root.
