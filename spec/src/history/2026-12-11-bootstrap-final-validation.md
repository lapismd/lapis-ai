# Bootstrap final validation

LAI-GOV-100 final local qualification passes12 bootstrap cases, **79** intake
cases and73 other governance cases, including all5 real Changesets regressions.
This corrects the preceding receipt's intake undercount of78. All11 specification
lanes and the explicit main-to-head specification check pass. The fixture inputs
retain their exact reviewed source hashes; production validators are unchanged.

Commands: `node --test scripts/dependency-automation/initial-intake.test.mjs`,
`LAPIS_AI_VALIDATION_RUNTIME=native pnpm test:governance`,
`LAPIS_AI_VALIDATION_RUNTIME=native pnpm spec:check`, and
`LAPIS_AI_VALIDATION_RUNTIME=native pnpm spec:first --base main@origin --head @`.
Node24.15.0; SDK0.2.2. Native/model/platform gates remain separate. Hosted final-head
qualification and the separate SDK-only adoption remain pending; no release or
original milestone completion is claimed.
