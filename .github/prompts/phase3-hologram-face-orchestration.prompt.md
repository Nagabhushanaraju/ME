---
name: "Phase 3 Orchestration (Strict Locks)"
description: "Use when: implementing Phase 3 Hologram Face with strict dependency ordering and lock-based race prevention."
---

# Phase 3: Hologram Face — Strict-Order Multi-Agent Orchestration

## Goal
Implement Phase 3 (Hologram Face Reconstruction) exactly as specified in `NEXT-STEPS.md`, using a dependency graph and an explicit lock protocol to prevent concurrent edits to the same resources.

## Inputs (files)
- Knowledge base: `AGENT/reports/phase2/knowledge-base.json`
- Phase 3 task spec: `../../../NEXT-STEPS.md`
- Enforcement rules: `AGENT/orchestration/enforcement-rules.md`
- Dependency graph: `AGENT/orchestration/dependency-graph.phase3.json`
- State template: `AGENT/orchestration/state.template.json`

## Non-negotiables
- No file edits without acquiring all required locks.
- No starting a node until all `dependsOn` nodes are completed.
- If blocked by locks or dependencies: record it in state and stop that node.

## Orchestration algorithm (Master)
1. Ensure `AGENT/orchestration/state.json` exists (copy template if missing).
2. Load dependency graph nodes.
3. Loop:
   - Compute `readyNodes`: nodes not in `completed_features`, not in `in_progress`, and with all `dependsOn` satisfied.
   - For each `readyNode`:
     - Attempt lock acquisition in lexicographic order.
     - If any lock is held → mark node `blocked` and skip.
     - Else → mark node `in_progress` and execute.
   - After execution:
     - On success: append to `completed_features`, clear `in_progress`, release locks.
     - On failure/partial: mark `blocked` with reason, release locks.
4. Stop when all nodes are completed or everything remaining is blocked.

## Worker agent contract (if using helper agents)
Workers must be read-only and return only this JSON:
```json
{
  "featureId": "ph3.*",
  "status": "ready|blocked|needs-master",
  "dependsOn": ["..."],
  "requestedLocks": ["feature:...", "file:..."],
  "plannedChanges": ["..."],
  "risks": ["..."],
  "testsToRun": ["..."]
}
```

## Output
- Implemented Phase 3 code + minimal verification (typecheck/tests when available)
- Updated `AGENT/orchestration/state.json`
- Short execution report: completed nodes, blocked nodes, and why
