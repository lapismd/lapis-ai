# Dependency contract policy

Routine version updates and lockfile refreshes use content-based specification
classification for every author on PRs and main. Stable contract slots replace
repeated versions and hashes; actual registry identity, source scope, catalog
immutability, release intent and complete functional gates remain required.
The source dependency graph is unchanged. Released validator adoption follows
as a separate package/workspace/lock-only update.

Exact regression: one failure before, six cases passing after.
All 78 dependency-intake tests pass. Native aggregate spec checks stop at the
existing offline Cargo fixture cache missing tauri 2.12.4. Hosted Linux remains
required; no Cargo, runtime or model qualification is claimed.
