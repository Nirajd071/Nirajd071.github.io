# Niraj Kumar Das — Developer Portfolio (`nirajd071.github.io`)

Personal AI/ML & Full-Stack engineering portfolio built with **Next.js 14 (App Router, Static Export)** and **Tailwind CSS**, styled after [Victor Eke's MIT-licensed portfolio](https://github.com/Evavic44/victoreke.com).

## Features

- **Pages:** `/` (Home + Live GitHub Contribution Calendar + Featured Systems + Experience), `/about` (Bio, Education, Stack & Embedded/Downloadable Resume PDF), `/projects` (Category Filters + All 7 Public Repositories), `/projects/[slug]` (Static Deep-Dive Case Studies), and `/blog` (Engineering Notes).
- **Theme Switcher:** Dark & light modes (`next-themes`) with `Incognito`, `Inter`, and `GitLab Mono` typography.
- **Static GitHub Pages Deployment:** Automatically built and deployed via GitHub Actions (`.github/workflows/deploy.yml`) into `out/`, preserving `/dii/` and serving `/resume/Niraj_Kumar_Das_Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

## Production Static Build

```bash
npm run build
```

## License & Attribution

MIT License. Visual architecture adapted from [victoreke.com](https://github.com/Evavic44/victoreke.com) by Victor Eke.
