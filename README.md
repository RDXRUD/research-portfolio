# Rudraksh Agarwal — research portfolio

A static portfolio for an M.Sc. Data Science student at FAU Erlangen-Nürnberg. It presents computer vision, autonomous-systems, embedded, AI, and software projects with explicit evidence limits. The site is built with HTML, CSS, and small vanilla JavaScript; no framework or backend is required.

**Live site:** https://rdxrud.github.io/research-portfolio/

## Explore

- [Homepage](index.html): profile, education, experience, research interests, and three featured projects.
- [Project library](projects.html): 14 projects with category filters, search, keyboard accessible quick views, and source links.
- [Case studies](projects/): autonomous landing-zone detection, forest fire detection, and RAG-HEALTH.
- [Project evidence guide](PROJECTS.md): implementation notes, source repositories, and claims that need further verification.
- [Research resume](resume/research/Rudraksh_Agarwal_Research_Resume.pdf): PDF download. The editable HTML and DOCX sources are in the same folder in the working checkout.

The gallery includes six original **illustrative** thumbnails made for this portfolio. They are labeled in the UI and are not experimental outputs or screenshots. The aircraft photo and forest-fire image come from existing project materials. Asset details and prompts are in [PROJECTS.md](PROJECTS.md).

## Preview

From the repository root:

```sh
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`. The site works without a build step.

## Public build

Run `./build-site.sh site-dist-next` with a new output directory. The script refuses an existing path and copies only public pages, required assets, and the new resume PDF. It excludes original resumes, audit files, old video assets, and unrelated local documents. Preview the output with `python3 -m http.server 8765 --directory site-dist-next`.

Do not deploy the original working checkout root: it contains original resumes and audit material. The curated `RDXRUD/research-portfolio` repository is published through GitHub Pages. The current `rskies.com` site belongs to a different studio presentation; this deployment does not change that domain.

## Editing

| Area | File |
| --- | --- |
| Homepage | `index.html` |
| Project library | `projects.html` |
| Case studies | `projects/autonomous-landing.html`, `projects/forest-fire.html`, `projects/rag-health.html` |
| Shared styling and interaction | `main.css`, `app.js` |
| Resume master | `resume/research/Rudraksh_Agarwal_Research_Resume.html` |
| Research notes and original-file backups | `portfolio-research-audit/` in the local working checkout |

To regenerate the PDF on a Mac with `wkhtmltopdf`:

```sh
wkhtmltopdf --page-size A4 --margin-top 15mm --margin-bottom 15mm --margin-left 16mm --margin-right 16mm resume/research/Rudraksh_Agarwal_Research_Resume.html resume/research/Rudraksh_Agarwal_Research_Resume.pdf
```

To regenerate the DOCX on macOS: `textutil -convert docx -output resume/research/Rudraksh_Agarwal_Research_Resume.docx resume/research/Rudraksh_Agarwal_Research_Resume.html`.

## Accuracy

The portfolio does not claim prior surgical-robotics work. Reported 92.6% landing accuracy, 0.864 fire-detection mAP, 98.8% classification accuracy, and >90% grounded-answer accuracy were not independently reconciled to a public model, dataset split, and evaluation script, so they are not displayed as verified results. See [PROJECTS.md](PROJECTS.md) for repository-level evidence.
