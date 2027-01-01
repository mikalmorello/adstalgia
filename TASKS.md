# Tasks

The one list of open work for Adstalgia. Repo manager pulls from this file.
Priority order within each phase (top first). Tick when done and move to Done with the date.
Who: **You**, **Claude**, **Together**. `#n` is the number in Repo manager.

## Phase 1: a working catalog worth showing
- [ ] Review the site and say what to change (You, #18)
- [ ] Back up the camera originals (Together, #53)
- [ ] Test scan settings on one ad (Together, #52, `docs/scan-research.md`; include AI and Adobe tools)
- [ ] Improve how the modified scans look (Together, #51)
- [ ] Review the first 10 ads (You)
- [ ] Check rights before showing the site around (Together)
- [ ] Design the home page, ad page and one ad treatment (You, #20)
- [ ] Scan the first 10 ads at 600 dpi or higher (You, #19)
- [ ] Security, accessibility and performance checks, in this site's tune-up week (Claude, `openspec/changes/site-reviews/`)
- [ ] Match the deployment setup to the other projects (Claude, issue #4)
- [ ] Tell the owner when a reader sends in an ad (Claude, issue #7)

## Phase 2
- [ ] Choose a home for the original scans that the site can use (Together, #54)
- [ ] Limit AI and bot collection (Claude)
- [ ] Pictures of what people actually received (Together)

## Standards check
Last checked: 2027-01-01 against `CHECKLIST.md` in standards (files and workflows only; secrets and live behavior
are left to the tune-up week).

| Difference | Suggestion |
|---|---|
| Build check does not run on `claude/**` branches | Update (issue #4) |
| `deploy.yml` differs from the template in a few settings | Update, or keep with a reason (issue #4) |
| No Illustrator design files | Discuss: comes with the design task (#20) |

In line: README, CLAUDE.md, STATUS.md, TASKS.md, OpenSpec, `ai-start` tag, Node 22, no email address in site code.

## Done
- [x] Basic site, database, publishing and reader submissions (December 2026)
- [x] First 10 ads rebuilt from camera originals (2026-12-30)
- [x] Analytics and contact form (2026-12-31)
- [x] Scan quality research (2027-01-01)
