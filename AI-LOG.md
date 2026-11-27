# AI-LOG

## 2026-11-27 — Specification draft (`docs/api/`)
Tool: ChatGPT Work Mode (Codex).
Asked for: Draft the reviews API specification in `docs/api/README.md` and `docs/api/reviews.md` from `brief-ia5.md`, decide D1–D5 with runnable examples, and commit it before writing any route code.
Kept: The 5-endpoint table, shared JSON error shape, D1–D5 decisions, request/answer tables, and all 24 sequential `http` examples (`b985464`).
Changed: Nothing in `docs/api/` needed rewriting after comparing against R1–R12 and D1–D5 in `brief-ia5.md`; verified the starter baseline with `npm test` (0 passed, 24 failed) and confirmed zero diff on `src/`, `checks/`, `tools/`, `src/data.js`, and `package.json`.
Rejected: Nothing rejected from the spec draft.

## 2026-11-27 — Implementation and verification (`PROMPT.md` Request 1)
Tool: ChatGPT Work Mode (Codex).
Asked for: Implement the committed `docs/api/` specification in `src/app.js` per `PROMPT.md` (`e089444`) without modifying `checks/`, `tools/`, `src/data.js`, `docs/api/`, or `package.json`, and verify with `npm test` and `contract-check`.
Kept: The Express 5 route handlers, per-field `VALIDATION`, D1–D5 logic, unique non-reused IDs, and error middleware in `src/app.js` (`1a7bd64`).
Changed: The initial `contract-check` run from a separate command session failed to connect to the server, so I started each fresh server and ran `node tools/contract-check.mjs` (default and `--strict-values`) inside the same session; both runs passed 24/24 examples across 5/5 endpoints, and `npm test` passed 24/24 (C1–C24).
Rejected: Nothing in `src/app.js` was rejected; confirmed `git diff d137261 -- checks tools src/data.js package.json package-lock.json` is empty (`64a88b4`).

## 2026-11-27 — Patch replay, local verification, and submission reports
Tool: Antigravity.
Asked for: Replay `wad-ia5-complete.patch` onto the repository, set commit authors to `dhminh678`, run local verification, and reformat `SELF_ASSESSMENT_REPORT.md` and `AI-LOG.md` to match the CSC13008 templates.
Kept: The 4 sequential commits replayed via `git am` and rebased to local git author (`b985464`, `e089444`, `1a7bd64`, `64a88b4`), plus the English report content structure.
Changed: Discarded the unstaged starter templates in `AI-LOG.md` and `SELF_ASSESSMENT_REPORT.md` before `git am`, installed `node_modules` (`npm install`), updated commit authors across `b985464..64a88b4` to `dhminh678 <danghongminh1603@gmail.com>`, and rewrote `SELF_ASSESSMENT_REPORT.md` and `AI-LOG.md` to use the official CSC13008 templates and updated commit hashes; ran `npm test` (24/24 pass), `node tools/contract-check.mjs` (24/24 pass), `node tools/contract-check.mjs --strict-values` (24/24 pass), and `git diff d137261 -- checks tools src/data.js package.json package-lock.json` (empty).
Rejected: Rejected `git apply` (`git apply --check` failed on the dirty template files and would have flattened the 4 spec-first commits into working-tree edits), keeping `Codex` in the git commit `Author` header from the patch, Codex's Markdown-table layout in `AI-LOG.md`, and the non-template format of `SELF_ASSESSMENT_REPORT.md`.
