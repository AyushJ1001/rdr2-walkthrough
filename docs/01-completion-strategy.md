# Completion Strategy

## Strategic Objective
Reach Story Mode 100% with minimum rework and maximum execution reliability.

## Constraints
1. Scope is Story 100 only (no trophy/platinum requirements in critical path).
2. Audience knows core gameplay but is new to full completion workflows.
3. Detail is prioritized over brevity.

## Route Philosophy
1. Start with low-friction guaranteed progress to build momentum.
2. Start long-tail chains early so they progress passively.
3. Progress challenge trees in parallel, not sequentially.
4. Reserve epilogue-gated objectives for dedicated New Austin phase.
5. Run frequent verification checkpoints instead of one giant final audit.

## Priority Stack
Apply this order when tradeoffs appear:
1. Correctness of completion state.
2. Dependency safety.
3. Recovery resilience.
4. Travel efficiency.
5. Optional optimization (gold, flavor extras).

## Long-Tail Objectives To Start Early
1. Exotics (`Duchesses and Other Animals`).
2. Hunting requests (`A Better World, A New Friend`).
3. Chance encounters count.
4. Challenge categories with RNG/streak gates.

## Common Failure Patterns and Prevention
1. Failure: tracker assumptions without verification.
   Prevention: mandatory verify-after-action loop.
2. Failure: challenge tunnel vision.
   Prevention: rotate trees after repeated fails.
3. Failure: leaving epilogue-only tasks too late.
   Prevention: dedicated New Austin cleanup phase.
4. Failure: random-event procrastination.
   Prevention: passively farm encounters from phase R01 onward.

## Quality Gates (Hard)
A requirement can be marked complete only if:
1. Tracker counter/checkbox is verified in game.
2. Branch issues linked to that requirement are either closed or explicitly deferred with route step.
3. Requirement notes include source IDs for factual claims.

A route phase can be marked complete only if:
1. All phase steps are verified.
2. No unresolved critical branch remains from that phase.

## Data Integrity Rules
1. In-game tracker is authoritative over external sources.
2. Source conflicts must be logged in `docs/appendices/b-conflict-log.md`.
3. Medium-confidence entries require re-verification in final phase.

## Acceptance Criteria For Full Run
1. All five category blocks are checked in Total Completion.
2. No requirement entry remains unverified.
3. Branch backlog contains no completion-impacting open branch.
4. Source conflicts are resolved or explicitly documented with confidence downgrade.

## Test Scenarios
1. Route continuity test: any step can recover through one mapped branch path.
2. Requirement portability test: any requirement can be completed from index entry alone.
3. Tracker integrity test: each completed requirement has explicit in-game verification note.
4. Final audit test: total completion reads 100% with no inferred assumptions.

## Operational Defaults
1. Use route-first mode unless branch recovery is active.
2. Prefer geographic batching when dependency-safe.
3. Defer optional gold optimization if it slows core completion path.
