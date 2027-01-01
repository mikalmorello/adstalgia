# Tasks

The one list of open work for Adstalgia. Repo manager pulls from this file.
Priority order within each phase (top first). Tick when done and move to Done with the date.
Line format: `- [ ] **Who**: task (#n, notes)`. Who is **You**, **Claude** or **Together**. `#n` is the number in Repo manager.

## Phase 1: a working catalog worth showing
- [ ] **You**: Review the site and say what to change (#18)
- [ ] **Together**: Back up the camera originals (#53)
- [ ] **Together**: Test scan settings on one ad (#52, `docs/scan-research.md`; include AI and Adobe tools)
- [ ] **Together**: Improve how the modified scans look (#51)
- [ ] **You**: Review the first 10 ads (#74)
- [ ] **Together**: Check rights before showing the site around (#75)
- [ ] **You**: Design the home page, ad page and one ad treatment (#20)
- [ ] **You**: Scan the first 10 ads at 600 dpi or higher (#19)
- [ ] **Claude**: Security, accessibility and performance checks, in this site's tune-up week (`openspec/changes/site-reviews/`)
- [ ] **Claude**: Match the deployment setup to the other projects (#76, issue #4)
- [ ] **Claude**: Tell the owner when a reader sends in an ad (#77, issue #7)

## Phase 2
- [ ] **Together**: Choose a home for the original scans that the site can use (#54)
- [ ] **Claude**: Limit AI and bot collection (#78)
- [ ] **Together**: Pictures of what people actually received (#79)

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
