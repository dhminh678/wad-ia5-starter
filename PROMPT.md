# IA#5 implementation prompt

## Request 1 — Implement the committed API specification

Implement the reviews API defined in `docs/api/`. Treat `docs/api/README.md` and `docs/api/reviews.md` as the specification to implement. The committed specification takes precedence wherever the brief, starter code, or other material disagrees with it.

Keep `checks/`, `tools/`, `src/data.js`, and `docs/api/` untouched. Do not change the `test` script or add any dependencies. Use Express 5 and Node's built-in modules, and keep the server's `PORT` environment override working.

If anything in the specification is unclear, stop and ask for a decision before implementing that behavior.

The work is done when `npm test` passes all 24 starter checks and `node tools/contract-check.mjs` reports zero failures and covers all five endpoints on a freshly started server. Run the contract checker with `--strict-values` on a separate fresh server as well.
