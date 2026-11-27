# AI log

## 2026-11-27 — Specification draft

| Field | Record |
|---|---|
| Tool | ChatGPT Work Mode (Codex) |
| Request | The student asked the assistant to access the starter repository, complete the requirements in the README, slides, and rubric, and rewrite both report files using the supplied templates. The request was written in Vietnamese and is summarized here in English. |
| Result | The assistant read those files and `brief-ia5.md`, drafted both files in `docs/api/`, and selected D1–D5 under the assignment-wide request. The complete specification was committed as `a75cd5d` before implementation. |
| Changed | The assignment's requirements became five endpoint descriptions with field and response tables, named examples, and the shared error schema. The assistant also checked the starter baseline with `npm test` (0 passed, 24 failed). |
| Rejected | No draft was rejected. The assistant compared the spec to R1–R12 and checked that the source, data, dependencies, checker, and tests had no diff from starter commit `d137261` at the specification stage. |

## 2026-11-27 — Implementation and verification

| Field | Record |
|---|---|
| Tool | ChatGPT Work Mode (Codex) |
| Request | [Request 1 in PROMPT.md](PROMPT.md#request-1--implement-the-committed-api-specification). Codex prepared and applied this handoff in the same conversation under the student's initial request. Commit `21ef93b` records its full wording before the code change. |
| Result | Commit `51372f2` implements the reviews API in `src/app.js`. Both `npm test` and `node --test checks/reviews.test.js` passed all 24 starter checks. The default and strict contract runs each passed 24 of 24 examples and covered all five endpoints. |
| Changed | The first attempt to reach the contract servers from separate command sessions failed to connect. Starting the server and checker in the same command session resolved the environment issue. Both successful runs checked `GET /api/health` first and used a fresh server. |
| Rejected | The API needed no corrective patch after verification. Additional HTTP checks covered repeated query keys, the largest allowed page, missing and scalar JSON bodies, malformed JSON on an unknown product, 413 and 415 responses, invalid path encoding, Unicode character limits, and concurrent submissions by the same author. Git comparisons confirmed that the committed spec and the protected starter files had zero differences from their respective baselines. |
