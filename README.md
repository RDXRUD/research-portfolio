# Rudraksh Agarwal — research portfolio

I'm an M.Sc. Data Science student at FAU Erlangen-Nürnberg. This portfolio brings together my work in computer vision, autonomous systems, embedded technology, AI, and software development. I built the site with HTML, CSS, and vanilla JavaScript.

**Live site:** https://rdxrud.github.io/research-portfolio/

## Explore

- [Single-page portfolio](index.html): my background, education, SmartStream work, research interests, three featured project quick views, and 11 more projects in a filterable library.
- [Project notes](PROJECTS.md): implementation details and links to source repositories.
- [Research resume](resume/research/Rudraksh_Agarwal_Research_Resume.pdf): PDF download. The editable HTML and DOCX sources are in the same folder in the working checkout.

I use project visuals to make the work easier to explore: aircraft and fire imagery, experiment plots, an assistant flow, a website screenshot, and system sketches I created for other projects. More details are in [PROJECTS.md](PROJECTS.md).

Selected project quick views include video previews from my shared Drive folder, with links to open the original clips. I also link the certificates that support featured achievements and roles.

## Preview

From the repository root:

```sh
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`. The site works without a build step.

## Public build

Run `./build-site.sh site-dist-next` with a new output directory. The script refuses an existing path and copies only the single public page, required assets, and the new resume PDF. It excludes original resumes, audit files, old video assets, and unrelated local documents. Preview the output with `python3 -m http.server 8765 --directory site-dist-next`.

Do not deploy the original working checkout root: it contains original resumes and audit material. The curated `RDXRUD/research-portfolio` repository is published through GitHub Pages from `/docs` on `main`. The current `rskies.com` site belongs to a different studio presentation; this deployment does not change that domain.

## Editing

| Area | File |
| --- | --- |
| Homepage | `index.html` |
| Project library and expandable technical cases | `index.html` |
| Shared styling and interaction | `main.css`, `app.js` |
| Resume master | `resume/research/Rudraksh_Agarwal_Research_Resume.html` |
| Research notes and original-file backups | `portfolio-research-audit/` in the local working checkout |

To regenerate the PDF on a Mac with `wkhtmltopdf`:

```sh
wkhtmltopdf --page-size A4 --margin-top 15mm --margin-bottom 15mm --margin-left 16mm --margin-right 16mm resume/research/Rudraksh_Agarwal_Research_Resume.html resume/research/Rudraksh_Agarwal_Research_Resume.pdf
```

To regenerate the DOCX on macOS: `textutil -convert docx -output resume/research/Rudraksh_Agarwal_Research_Resume.docx resume/research/Rudraksh_Agarwal_Research_Resume.html`.

## Project approach

I describe what I built, how I approached each project, and where I want to take the work next. The featured project quick views include technical details and links to related material.
