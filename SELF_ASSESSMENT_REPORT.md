# Self-assessment — IA#5
Submitted by: 24120090 — Đặng Hồng Minh
Total I claim: 95 / 100

| Criterion | Max | I claim | Evidence |
|---|---|---|---|
| The spec — `docs/api/` | 25 | 25 | `docs/api/README.md:5-39` defines the 5 endpoints, error shape/codes, and D1–D5; `docs/api/reviews.md:5-458` specifies the 6 fields, request/answer tables, and examples for R1–R12. |
| The examples run — `contract-check` | 15 | 15 | `node tools/contract-check.mjs` and a second fresh-server `--strict-values` run each pass 24/24 examples with 0 FAIL lines, covering 5/5 endpoints, D1–D5, and R11 (`Create-8`, `reviews.md:279-293`). |
| The given checks — `checks/` | 25 | 25 | `npm test` (`checks/reviews.test.js`) passes 24/24 (C1–C24); `git diff d137261 -- checks tools src/data.js package.json package-lock.json` is empty. |
| Spec first, code second — commit history | 15 | 14 | Starter `d137261` precedes full spec `b985464`, prompt `e089444`, and code `1a7bd64`; `docs/api/` has 0 diff after `b985464`; all steps ran in one assistant session via patch replay. |
| `PROMPT.md` | 10 | 8 | `PROMPT.md:1-11` names `docs/api/` as authoritative spec, forbids editing starter/spec files or dependencies, asks to stop on ambiguity, and specifies done checks; drafted by assistant in same session. |
| `AI-LOG.md` | 10 | 8 | `AI-LOG.md:3-22` logs spec draft (`b985464`), implementation (`e089444`, `1a7bd64`), local patch replay, verification (`npm test`, `contract-check`, `--strict-values`), and rejected `git apply`/table formats. |

## What I did not manage
The unexpected `500 INTERNAL` handler (`src/app.js:152`) is documented in `docs/api/reviews.md:25,55,165,323,378` and checked by code inspection rather than a fault-injection test. Also, `PROMPT.md` and `src/app.js` were produced within a single assistant-driven session and applied locally via `git am` before fixing the git commit authors and formatting the final reports.

## What I would do differently
Author `PROMPT.md` myself and commit each prompt directly in the local repository before asking the assistant to write code, and log entries in the `AI-LOG.md` template format as each step happens. Add a targeted test that triggers a simulated error to exercise the `500 INTERNAL` middleware directly.
