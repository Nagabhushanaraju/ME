# Unified Knowledge Base (Phase 2)

Generated: 2026-04-20

## What this is
Single source of truth combining:
- Phase 1 codebase analysis JSON reports
- Project documentation (PRD, context map, phase reports)
- Extracted feature requirements + constraints

## Sources
- Phase 1 reports: `ME/AGENT/reports/phase1/*.json`
- Docs: `aimemory.md`, `CONTEXT.md`, `NEXT-STEPS.md`, `prd.md`, `design.md`, `spcl-unique-design.md`, `PHASE2-ANIMATIONS.md`, `PHASE2-COMPLETE.md`, `README-DOCUMENTATION.md`, `SESSION-SUMMARY.md`, `ME/STAGE3_ARCHITECTURE.md`, `ME/PERFORMANCE.md`, `ME/TESTING.md`, `ME/CONTRIBUTING.md`

## Project snapshot
- App: Next.js 14 App Router portfolio in `ME/`
- Status: Phase 1 ✅, Phase 2 ✅, Phase 3 🔄, Phase 4–7 ⏳
- Differentiators: premium animations + AI resume generator + hologram face

## Hard requirements (from docs)
- Animations: glass morphism, liquid glass, skeuomorphism, scroll, popup/bubbles, touch.
- Phase 3: hologram face (MediaPipe 468 landmarks → shapes → animated reconstruction + controls).
- Reactive background.
- Themes: light/medium/dark modes + multiple variants per mode; 3-dot switcher with tree-like grouping; persist in localStorage + support URL params.
- Resume generator: company/job requirements → Claude analysis → LaTeX → PDF + cold email workflow.
- Performance: 60 FPS animations; Lighthouse 90+.
- Accessibility: WCAG 2.1 AA; target a11y score 100.

## Key architecture rules
- ALL Claude calls must go through `ME/lib/aiAgent.ts`.
- Animation components live in `ME/lib/animations/*` and are showcased at `/animations-showcase`.
- Data persistence is currently file-based JSON (`ME/data/*.json`) via `ME/lib/portfolio-store.ts`.

## Key risks (from analysis)
- Default admin creds if env missing.
- Public Claude endpoint (`/api/resume/generate`) without rate limiting.
- File-based JSON write races under concurrency.
- CI/docs refer to scripts that may be missing in `ME/package.json`.

## Next step
Your Phase 3 prompt section “Dependency Graph (NON-RACE CONDITION ENFORCEMENT)” is truncated; paste that section and I can generate the 10-agent strict-ordered implementation plan exactly.
