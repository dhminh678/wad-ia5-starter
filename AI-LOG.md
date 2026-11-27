# AI log

## 2026-11-27 — Specification draft

| Field | Record |
|---|---|
| Tool | ChatGPT Work Mode (Codex) |
| Request | The student asked the assistant to access the starter repository, complete the requirements in the README, slides, and rubric, and rewrite both report files using the supplied templates. The request was written in Vietnamese and is summarized here in English. |
| Result | The assistant read those files and `brief-ia5.md`, drafted both files in `docs/api/`, and selected D1–D5 under the assignment-wide request. The complete specification was committed as `a75cd5d` before implementation. |
| Changed | The assignment's requirements became five endpoint descriptions with field and response tables, named examples, and the shared error schema. The assistant also checked the starter baseline with `npm test` (0 passed, 24 failed). |
| Rejected | No draft was rejected. The assistant compared the spec to R1–R12 and checked that the source, data, dependencies, checker, and tests had no diff from starter commit `d137261` at the specification stage. |
