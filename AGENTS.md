# Khalil Ahmad Qamar’s engineering portfolio

These instructions apply throughout this repository. Start with the current working tree and compare it with the [published portfolio](https://khalilahmadqamar.netlify.app/) when reviewing what visitors see. A local change may be ahead of production.

## Audience and content

Khalil is a University of Waterloo Mechatronics Engineering Co-op student pursuing an Artificial Intelligence Minor, with expected graduation in June 2028. Write for software and AI/ML recruiters, technical hiring managers, and experienced engineers. Use specific evidence of what Khalil built in software engineering, applied AI, ML infrastructure and inference, backend systems, data pipelines, computer vision, research, and RAG or LLM applications.

The first screen should communicate his name, academic affiliation, engineering focus, and what he builds. Keep View Resume, GitHub, LinkedIn, and Email easy to reach. Navigation must give direct access to Experience and Selected Work. Keep experience entries scannable and show real application interfaces, architecture, or evaluation results alongside featured projects.

Use the current supplied resume as the authority for credentials and claims made on the resume. The site also documents verified work beyond the resume. Preserve that evidence, including archived projects. Report ambiguous differences in titles, dates, technologies, metrics, ownership, or destinations for review. Do not invent facts, remove a role merely because the resume omits it, or silently resolve conflicting claims.

## Frontend design workflow

Before frontend implementation, design, typography, layout, or UI refinement, discover the installed skills and read the relevant SKILL.md files for all three:

- frontend-design (also called front-end-design)
- impeccable
- apple-design (or the installed Apple design skill)

Report any unavailable skill. Apply frontend-design to the hierarchy of real engineering evidence, Impeccable to responsive layout and accessibility, and Apple design principles to typography, alignment, spacing, clear feedback, and predictable interactions. Preserve the portfolio’s own identity.

The approved visual system uses a graphite canvas (#11171b), a lime accent (#e4f15a), self-hosted Instrument Sans and IBM Plex Mono, pixel robot artwork, and thin structural borders. Keep the editorial timeline, authentic screenshots and research artifacts, readable copy, and restrained motion. Avoid filler, generic card grids, glow, decorative gradients, glass effects, floating ornaments, heavy shadows, and meaningless technical labels. Change the approved design direction only when explicitly requested.

## Repository conventions

- The React/TypeScript/Vite homepage is composed in `src/pages/Index.tsx`. Preserve the flow from Hero and Experience At through Experience, Selected Work, Resume, Contact, and Footer.
- Maintain profile and contact destinations in `src/data/profile.ts`, timeline records in `src/data/experience.ts`, and featured work in `src/data/projects.ts`. Reuse shared evidence and keep anchor IDs stable.
- Reuse existing typography tokens, section styles, media dialogs, keyboard interactions, visible focus, and reduced-motion support. Keep large media off the initial load where practical.
- `public/resume.pdf` is the download. `public/resume.jpg` is the thumbnail and enlarged preview. On a resume update, use the supplied PDF unchanged and verify that the JPG depicts the same document. Keep both filenames and test the hero action, section action, thumbnail, and PDF download.
- Check relevant changes with a production build, both TypeScript configurations, and `git diff --check`. For UI changes, inspect desktop, tablet, and mobile layouts and exercise the affected controls with a keyboard. Report what was tested and distinguish the local build from the deployed site.
- Keep changes scoped to the request and preserve existing working-tree edits. Include a suggested Git commit message after changes.
