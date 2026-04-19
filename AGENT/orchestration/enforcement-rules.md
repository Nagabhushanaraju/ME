# ENFORCEMENT RULES (Race Condition Prevention)

This spec prevents two agents (or two workstreams) from modifying overlapping code/resources at the same time.

## 1) Single Source of Truth
- **State file:** `ME/AGENT/orchestration/state.json`
- **Template:** `ME/AGENT/orchestration/state.template.json`
- **Rule:** Only the **Master** updates `state.json` (to avoid state-file races).

## 2) State Model (required keys)
```json
{
  "phase": "implementation",
  "completed_features": [],
  "in_progress": {},
  "blocked": {},
  "locks": {}
}
```

### Field semantics
- `phase`: high-level mode (e.g. `analysis` | `integration` | `implementation` | `verification`).
- `completed_features`: ordered list of completed feature/task IDs.
- `in_progress`: map `{ [featureId]: { agent, startedAt, locks, dependsOn } }`.
- `blocked`: map `{ [featureId]: { agent, blockedOn, reason, retryHint } }`.
- `locks`: map `{ [lockKey]: { heldBy, featureId, acquiredAt } }`.

> Note: `in_progress/blocked/locks` are intentionally objects so the Master can update entries atomically per feature.

## 3) Locking
### Lock key namespaces (pick the smallest that prevents overlap)
- `feature:<id>` — the task/feature itself
- `file:<repoRelativePath>` — exact file write lock
- `dir:<repoRelativePath>` — used when creating many files in a folder
- `api:<route>` — route handler ownership (e.g. `api:/api/resume/generate`)
- `config:<repoRelativePath>` — config ownership (e.g. `config:package.json`)

### Deadlock prevention rules
1. **Deterministic lock order:** acquire locks sorted lexicographically by `lockKey`.
2. **No partial work without full locks:** if any required lock is unavailable, do not edit any file; mark feature as `blocked`.
3. **Release order:** release locks in reverse acquisition order.

## 4) Dependency gating
- A feature may start only if **all** its `dependsOn` IDs exist in `completed_features`.
- If dependencies aren’t satisfied, the Master must place it in `blocked` with `blockedOn` listing missing IDs.

## 5) Execution protocol (Master)
For each feature/task:
1. **Preflight:** compute `featureId`, `dependsOn`, and `requiredLocks`.
2. **Dependency check:** if unmet → write `blocked[featureId]` and stop.
3. **Acquire locks:** if any lock held → write `blocked[featureId]` and stop.
4. **Mark in progress:** write `in_progress[featureId]` with `locks`.
5. **Implement:** apply code changes.
6. **Verify:** run the smallest relevant checks (typecheck/tests) when available.
7. **Complete:** append to `completed_features`, delete `in_progress[featureId]`, release locks.

## 6) Worker agent contract (if you’re spawning helper agents)
Worker agents must be **read-only** and return a JSON payload:
```json
{
  "featureId": "...",
  "status": "ready|blocked|needs-master",
  "dependsOn": ["..."],
  "requestedLocks": ["feature:...", "file:..."],
  "plannedChanges": ["..."],
  "risks": ["..."],
  "testsToRun": ["..."]
}
```

## 7) Stale locks (recovery)
If a feature is `in_progress` but no progress is made (e.g. agent crash), the Master may:
- move it to `blocked` with reason `stale-lock`, and
- remove its locks.

Recommended: treat any lock older than a session boundary as stale unless explicitly renewed.
