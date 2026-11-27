# IA#5 — A REST API from a specification · rubric

**CSC13008 individual assignment · 2% of the course · 100 points**

Start from the IA#5 starter zip attached to this assignment. Write the spec of the reviews API in `docs/api/` from `brief-ia5.md` — every endpoint, field, limit and error, and your decisions D1–D5 — and commit it before any route exists. Then hand the spec to your assistant in `PROMPT.md`, and show with the checks and `contract-check` that the server does what the spec says.

Use your assistant, for the spec draft too. Nothing here asks you to type code yourself: it scores what the spec says, what the server does, and the order you did it in.

---

## What is scored

| # | Criterion | Points |
|---|---|---|
| 1 | The spec — `docs/api/` | 25 |
| 2 | The examples run — `contract-check` against your server | 15 |
| 3 | The given checks — `checks/` | 25 |
| 4 | Spec first, code second — the commit history | 15 |
| 5 | `PROMPT.md` — the spec handed to the assistant | 10 |
| 6 | `AI-LOG.md` | 10 |

Criteria 2 and 3 are marked by running your server from your zip: `npm install`, then the starter's own `checks/` copied back over yours first, and run with `node --test checks/reviews.test.js`, so an edited check or test script changes nothing — then a freshly started `npm start` and `node tools/contract-check.mjs`, exactly as the starter's `README.md` says.

Criteria 1, 5 and 6, and the `## Changes` part of criterion 4, are read.

---

## 1. The spec — 25 points

We read `docs/api/README.md` and `docs/api/reviews.md` against this list. Each item must be in the spec — written as a rule, a table row or an example — not only in the brief or in the code:

| # | The spec states |
|---|---|
| a | the five endpoints, method and path, in the endpoint table of `docs/api/README.md` |
| b | the six fields of a review, with their types and who sets them (R3) |
| c | the error shape, every code with its status, and that `fields` appears only with `VALIDATION` (R2) |
| d | the list answer: its four fields, newest first, `limit` default 10 and at most 50, `page` default 1, a page past the end is empty, `total` (R4) |
| e | for each body field of `POST`: type, required or not, limits — `author` trimmed then 1–60, `rating` a whole JSON number 1–5 (`"5"` refused), `text` at most 500 (R5) |
| f | every invalid field gets its own message, all at once; nothing is created (R5) |
| g | 201 with the review as the body; `id`, `productId`, `createdAt` set by the server; other body fields ignored (R6) |
| h | 409 for a second review by the same author on the same product (R7) |
| i | the rating answer: `count`, `average` rounded to 2 decimals (R8) |
| j | `DELETE`: 204 with no body, 404 for an unknown or already deleted id, ids never reused (R9) |
| k | 404 for an unknown product on the three product endpoints, 400 `INVALID_JSON` for malformed JSON, 404 for an unknown path under `/api` (R10–R12) |
| l | for each endpoint, an answers table: every status it can give and when |
| m–q | D1, D2, D3, D4, D5 — each one sentence that decides (not "may", not "should be reasonable") and names the example that shows it |

| Points | What it looks like |
|---|---|
| 23–25 | Every item a–q is in the spec. |
| 16–22 | One to three items missing or vague — typically an answers table without the 404 of the rating endpoint, `author` without its 60, or one decision left open. |
| 8–15 | Four to eight items missing: the spec repeats the brief's prose without field tables, or D1–D5 mostly missing. |
| 0–7 | More than eight items missing, or no `docs/api/`. |

A rule the spec states that the server does not follow is scored under criterion 2 when an example shows it, and under criterion 3 when a check does.

---

## 2. The examples run — 15 points

On a freshly started server, `node tools/contract-check.mjs` sends every `http` example of `docs/api/` and compares the status and the JSON field names. We also run it with `--strict-values` and read each value that differs: a difference in anything but an `id`, a `createdAt` or a `message` (a wrong `total`, a wrong `average`) counts as a `FAIL` line — the example no longer tells the truth.

| Points | What it looks like |
|---|---|
| 14–15 | 0 `FAIL` line(s) and every endpoint in the table has an example. Among the examples: at least one error answer for each endpoint that has one (400, 404 and 409 on `POST`; 400 or 404 on the list; 404 on the rating; 404 on `DELETE`), the malformed JSON of R11, and one example for each of D1–D5. |
| 9–13 | 0 `FAIL` line(s), but the examples show only successes and a few errors, or one or two of D1–D5 have no example; or one or two `FAIL` lines. |
| 4–8 | Three or more `FAIL` lines, or examples that pass only on a server that has already been running. |
| 0–3 | No `http` examples, or `contract-check` cannot read `docs/api/` (exit code 2). |

---

## 3. The given checks — 25 points

The starter's `checks/reviews.test.js` has 24 checks, C1–C24, each naming the requirement of `brief-ia5.md` it tests. All 24 fail on the starter.

| Points | What it looks like |
|---|---|
| 25 | 24 of 24 pass. |
| 20 | 22 or 23 pass. |
| 14 | 18 to 21 pass. |
| 8 | 12 to 17 pass. |
| 0–4 | Fewer than 12 pass, or the server does not start. |

**Changed files.** `git diff` against the starter we published — not only against your first commit — for `checks/`, `tools/`, `src/data.js`, and the dependencies and `test` script of `package.json` must print nothing. If it prints anything, this criterion is at most 12, whatever the checks give: the checks are the brief, and an assistant that edits them to pass is the first thing to catch. A change you rejected and reverted leaves no diff — log it in `AI-LOG.md`.

---

## 4. Spec first, code second — 15 points

We read `git log --reverse --name-only` and `git log -p docs/api`.

| Points | What it looks like |
|---|---|
| 14–15 | The untouched starter is the first commit. A commit with the whole spec — every endpoint of the table described in `reviews.md` — comes before the first commit that changes anything in `src/`. `PROMPT.md` is committed before the code it asked for, and there is a commit before each request, so each of the assistant's changes is its own diff. Every change to `docs/api/` after the first `src/` commit has a dated line in that file's `## Changes`. |
| 8–13 | Spec before code, but the first spec commit holds only part of it and the rest arrives with or after the code; or several requests share one commit; or one change to the spec after the code has no `## Changes` line. |
| 3–7 | The spec and the first route code in the same commit; or the spec rewritten after the code to match it, with no `## Changes` lines. |
| 0–2 | The spec committed after the code, one commit with everything, or no `.git` in the zip. |

A history split or rebuilt after the work was finished does not count as one commit per part; it scores at the level for commits that mix several parts.

---

## 5. PROMPT.md — 10 points

The requests you sent your assistant, word for word, one section per request.

| Points | What it looks like |
|---|---|
| 9–10 | The first request names `docs/api/` as the spec to implement and says it wins where anything disagrees; lists what must not be touched (`checks/`, `tools/`, `src/data.js`, `docs/api/`, no new dependency); asks the assistant to stop and ask where the spec is unclear; says what done means (`npm test` and `contract-check` clean). Each later request is one precise sentence or paragraph: what you ran, what you saw, the line of the spec. |
| 5–8 | The spec is handed over, but two of those parts are missing, or later requests say "fix the errors". |
| 1–4 | One line "build the API in `brief-ia5.md`" — the brief, not the spec. |
| 0 | Missing. |

---

## 6. AI-LOG.md — 10 points

| Points | What it looks like |
|---|---|
| 9–10 | One entry per request, the spec draft included: the tool, the request, the result. Changed and Rejected name what the assistant got wrong and which check, example or line of the spec caught it — or say what you ran when nothing was wrong. Matches `PROMPT.md` and the history. |
| 5–8 | Honest, but Changed/Rejected say "none" everywhere without saying what was run, or stay vague. |
| 1–4 | One entry for everything, or clearly written after the fact. |
| 0 | Missing, or contradicted by the history. |

---

## How to submit

Zip your IA#5 folder including its hidden `.git` folder, without `node_modules/`. At the top of the folder: `docs/api/`, `PROMPT.md`, `AI-LOG.md` and `SELF_ASSESSMENT_REPORT.md`. All written files in English. Name the zip after your student ID and the total you give yourself:

`<StudentID>_<total>.zip`, for example `24127001_86.zip`

**Due:** Thursday, December 3, 2026, 22:00.

The zip must contain `SELF_ASSESSMENT_REPORT.md`: one row per criterion in this rubric, the marks you claim, and evidence pointing at a file, a check, an example or a commit — plus a short *what I did not manage*. The total in that table is the number in the file name. Template in Course documents on Classroom.

A wrong file name costs no marks but delays your result — the grading script matches submissions to the class list by that name.

Turn in from your `<StudentID>@student.hcmus.edu.vn` Google account.

---

## Honesty adjustment

Your self-assessment is compared with the mark you actually earn. The gap is your total minus the mark, on the same 100-point scale.

| Gap | Adjustment |
|---|---|
| within $\pm 10$ | none — this is normal calibration |
| +11 to +20 | -3 |
| +21 to +30 | -6 |
| more than +30 | -10 |
| -21 or worse | -3 — read the rubric before you score yourself down |
| no `SELF_ASSESSMENT_REPORT.md` | -10, and the file-name total is ignored |

A criterion you claim with no evidence line counts as claimed-and-not-done for this comparison. The adjustment never takes a submission below 0.

---

## Notes

* Run `npm test` and `contract-check` yourself, on a freshly started server, before you score criteria 2 and 3. The marking runs the same commands.
* Before `contract-check`, open `http://localhost:3001/api/health`: it must answer `{"ok":true}`. If another program holds port 3001, `contract-check` tests that program — use `PORT=3002 npm start` and `--base http://localhost:3002`.
* You may be asked to explain any line in class — including lines your assistant wrote. Explaining what a line does and how you checked it is enough; nobody will ask you to write it from memory.