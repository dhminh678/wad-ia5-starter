# IA#5 self-assessment report

| Item | Value |
|---|---|
| Student ID | 24120090 |
| Assignment | CSC13008 IA#5 — A REST API from a specification |
| Assessment date | 2026-11-27 |
| Self-assessed total | 95/100 |

| # | Criterion | Claimed | Evidence |
|---|---|---:|---|
| 1 | The spec | 25/25 | [API overview](docs/api/README.md) defines the five endpoints, shared error shape, and decisions D1–D5. [API reference](docs/api/reviews.md) specifies the six review fields, request limits and defaults, status tables, per-field validation, server-owned fields, delete behavior, and examples for R1–R12. |
| 2 | Contract examples | 15/15 | `node tools/contract-check.mjs` and a separate fresh-server run with `--strict-values` each passed 24/24 examples with zero failures, covering 5/5 endpoints. The reference includes List-4 and List-5 for D1, Create-1/2/4 for D2, Create-5 for D3, Rating-2 for D4, Create-7 for D5, and Create-8 for malformed JSON. |
| 3 | Starter checks | 25/25 | `npm test` and `node --test checks/reviews.test.js` each passed C1–C24. The diff from `d137261` is empty for `checks/`, `tools/`, `src/data.js`, `package.json`, and `package-lock.json`. |
| 4 | Spec first, code second | 14/15 | Starter `d137261` precedes complete spec `a75cd5d`, prompt `21ef93b`, and first source change `51372f2`. The two spec files have zero differences from `a75cd5d`. The prompt handoff was done within the assignment-wide request in one conversation. |
| 5 | Implementation prompt | 8/10 | [PROMPT.md](PROMPT.md) makes `docs/api/` authoritative, protects starter files and dependencies, requires clarification of ambiguity, and names the passing checks. Codex prepared and followed the committed prompt under the original request. |
| 6 | AI log | 8/10 | [AI-LOG.md](AI-LOG.md) records the initial specification request and the implementation handoff, with the tool, commit references, verification results, and the contract server connection retry. |
| | **Total** | **95/100** | |

## What I did not manage

A separate student-authored implementation prompt and an independent student test run are pending. The test results above are from Codex. The unexpected 500 response is documented and was outside the verified scenarios.
