# Adstalgia

A searchable catalog of old comic book ads, fun and tongue-in-cheek. Project context: `openspec/config.yaml`.
Notes and research: https://claude.ai/artifact/AbB7US5MPfP78UWQ9ADPoV

## Standards
Baseline: the `standards` repo, STANDARDS.md. Read it before planning. If you cannot reach it, say so.
- Anything that could cost money needs explicit approval first.
- Creative work (design, illustration, writing) is made by people. Ask before assuming.
- Read `STATUS.md` first and keep it current. No secrets in the repo.
- End each discussion with the next step and one question.

## Differences from the standard
- Ads are read from Firestore; `src/data/ads.json` is the fallback and holds placeholders only, never real ads.
- No App Check and no CAPTCHA (owner's decision, 2026-12-29).
- Visitors can write one thing: a submission (`/submit`), which nobody can read back. Its rules cap the size and
  the number waiting, since there is no CAPTCHA. Why: `openspec/changes/reader-submissions/`.
- This repo is public so free GitHub Pages can publish it. Pushing to `main` deploys.

## Originals
Each ad should have an original to work from, so modified versions can be rebuilt or rolled back as they improve.
An original can be replaced by a better one, such as a higher fidelity scan (owner, 2027-01-01).

## Tasks
Keep `TASKS.md` current: prioritized by phase, ticked when done.

## Commands
`npm run dev`, `npm test`, `npm run build`, `npm run preview`, `npm run test:rules` (needs Java)

## Shared standards and checklist
Before working here, read the private `standards` repo: `STANDARDS.md` (rules and the owner's preferences),
`PROJECTS.md` and `CHECKLIST.md`. If you cannot reach it, say so instead of guessing.
This project's own requirements are in `openspec/`. If the project departs from either, write it down here with
the reason and tell the owner.

- Before a pull request is merged or closed, write its decisions and context into `openspec/` (small fixes:
  `STATUS.md`) and open issues for what is left. The session archives when the pull request closes.
