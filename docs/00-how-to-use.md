# How To Use This Walkthrough

## Purpose Of This Document
This file explains operational usage of the walkthrough while you are actively playing. It defines how to select a reading mode, how to track progress, and how to handle divergence from the recommended route.

## Reading Modes
Choose one of these modes at session start.

### Mode A: Route-First Execution
Use if you want a near-linear progression experience.
1. Start in `docs/02-master-route.md`.
2. Follow route steps in order.
3. Open linked canonical entries in `docs/03-requirements-index.md` when a step requires full detail.
4. Check `docs/06-branching-logic-matrix.md` if your save state does not match route assumptions.

### Mode B: Requirement-First Execution
Use if you are cleaning up specific categories.
1. Start in `docs/03-requirements-index.md`.
2. Find the target requirement by category or ID.
3. Execute full canonical steps.
4. Use the linked route phase to rejoin chronological progression.

### Mode C: Branch-First Recovery
Use if your current save state diverges heavily from planned order.
1. Start in `docs/06-branching-logic-matrix.md`.
2. Identify matching branch conditions.
3. Apply branch recovery guidance.
4. Return to route or requirement index after state normalization.

## Session Start Protocol
Before each play session:
1. Identify active phase in `docs/02-master-route.md`.
2. Confirm open requirements and unfinished subitems.
3. Review prerequisite states for the next three route steps.
4. Confirm branch risks likely to appear in this session.
5. Queue required loadout, supplies, and traversal setup from canonical entries.

## Session Execution Protocol
During each play session:
1. Execute one route step at a time.
2. For each route step, open canonical requirement detail and follow exact steps.
3. Record deviations immediately using branch IDs.
4. If a failure event occurs, switch to failure mode and recovery instructions before continuing.
5. Mark evidence captured for verification fields.

## Session End Protocol
After each session:
1. Mark completed route steps and requirement IDs.
2. Update branch scenario outcomes.
3. Record unresolved blockers.
4. Add any source ambiguity discovered during execution into conflict log draft notes.
5. Define re-entry point for next session.

## Divergence Handling
If you intentionally or accidentally do actions out of route order:
1. Do not continue blindly.
2. Locate affected requirement IDs.
3. Use branch matrix to classify your new state.
4. Apply branch-specific correction path.
5. Rejoin route only when entry criteria are satisfied.

## Progress Tracking Standard
Track progress at three levels:
1. Requirement level: completion state and verification evidence.
2. Subitem level: partial progress and blockers.
3. Branch level: deviations, trigger conditions, and closure status.

## Confidence And Uncertainty Handling
1. Treat low-confidence instructions as provisional until cross-verified.
2. If two sources conflict, log conflict and proceed with the highest-tier available recommendation.
3. Do not silently overwrite uncertain data.

## Quick Links
1. Route: [`docs/02-master-route.md`](02-master-route.md)
2. Canonical entries: [`docs/03-requirements-index.md`](03-requirements-index.md)
3. Branch matrix: [`docs/06-branching-logic-matrix.md`](06-branching-logic-matrix.md)
4. Source registry: [`docs/appendices/a-source-registry.md`](appendices/a-source-registry.md)
5. Conflict log: [`docs/appendices/b-conflict-log.md`](appendices/b-conflict-log.md)
