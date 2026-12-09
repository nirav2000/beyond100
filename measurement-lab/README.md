# Measurement Discovery Lab · 0.16.0
Standalone, full-page Beyond100 learning lab, linked from the homepage and Maths Thinking Lab. Routes: `measurement-lab/`, `?stage=1` through `?stage=7`, and `?stage=parent`.

- Five concept definitions, visual actions and dimensions; distinguish a mathematical plane region from physical paper.
- Resize rectangles and cuboids, reveal measurements after predicting, compare fixed perimeter/area, show cuboid nets and individual cube layers.
- Reusable data-driven engine: concept records, six assessment dimensions, generated variants, first-response marking, numeric/unit correctness separately, role-scoped evidence, and adaptive 1/3/7/14/30 day recall. Baseline and independent checks with feedback deferred until completion.
- Explanation what/why/evidence, model comparison, revision and manual parent ratings. Free text is not automatically graded. Discovery predictions are stored but not automatically graded as reasoning.
- First attempts are stored locally immediately. Parent rehearsal is excluded from learner metrics and cloud sync. Authenticated Firebase uses existing learner resolver and a dedicated document within the learner's progress collection, merged by immutable event ID in a transaction; no new credentials. Cloud status is explicit; export is available.
- Shared evidence bridge imports local measurement responses on the main Beyond100 Evidence Plan; dedicated ledger remains the authoritative detail and retention schedule. The parent can amend support labels. The parent's review screen is accessible on this device, not a separately authenticated parent-only view.
- Tests: `node measurement-lab/engine.test.mjs`, Playwright `tests/measurement-lab.spec.cjs` (Pages CI).
- Uses native controls and SVG, no paid API. Existing Thinking Lab activities remain unchanged.
