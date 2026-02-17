# Master Route

## Purpose
This is the chronological execution layer. It is optimized for practical completion flow and links every step to canonical requirement entries in `docs/03-requirements-index.md`.

## How To Use This File
1. Work phase by phase.
2. For each route step, execute the linked canonical requirement entry.
3. If your save state differs from assumptions, open `docs/06-branching-logic-matrix.md` before proceeding.
4. Treat this file as order logic, not as the only source of execution detail.

## Route Step Schema
Each route step must include these fields.
1. `step_id`
2. `phase_id`
3. `objective_summary`
4. `primary_requirement_ids`
5. `entry_criteria`
6. `execution_window`
7. `branch_refs`
8. `failure_recovery_refs`
9. `verification_refs`
10. `estimated_effort`
11. `rejoin_point`

## Phase Framework
The following phase structure is the route backbone for future content population.

### Phase R00: Save-State Audit And Tracker Initialization
Purpose:
1. Establish baseline progress snapshot.
2. Detect prior side-content completion status.
3. Establish active branch set for this save.

Entry criteria:
1. Story completed.
2. Player has free-roam access.

Exit criteria:
1. Active branch profile is documented.
2. First objective batch selected.

Step ledger template for this phase:

| step_id | objective_summary | primary_requirement_ids | branch_refs | rejoin_point |
| --- | --- | --- | --- | --- |
| R00-S01 | Record baseline completion percentages and unlocked chains | [REQ-SYS-BASELINE-AUDIT](03-requirements-index.md#req-sys-baseline-audit) | [BR-SYS-BASELINE-PARTIAL](06-branching-logic-matrix.md#br-sys-baseline-partial) | R01-S01 |
| R00-S02 | Confirm inventory, travel, and setup prerequisites for next wave | [REQ-SYS-SETUP-READY](03-requirements-index.md#req-sys-setup-ready) | [BR-SYS-SETUP-GAP](06-branching-logic-matrix.md#br-sys-setup-gap) | R01-S01 |

### Phase R01: Dependency Unlock Wave
Purpose:
1. Open broad access needed by multiple categories.
2. Remove common lock conditions early.

Entry criteria:
1. R00 completed.
2. Baseline branch decisions captured.

Exit criteria:
1. Global dependency blockers reduced.

Step ledger template for this phase:

| step_id | objective_summary | primary_requirement_ids | branch_refs | rejoin_point |
| --- | --- | --- | --- | --- |
| R01-S01 | Execute dependency-unlock objectives batch A | [REQ-SYS-DEPENDENCY-WAVE-A](03-requirements-index.md#req-sys-dependency-wave-a) | [BR-DEP-WAVE-A](06-branching-logic-matrix.md#br-dep-wave-a) | R01-S02 |
| R01-S02 | Execute dependency-unlock objectives batch B | [REQ-SYS-DEPENDENCY-WAVE-B](03-requirements-index.md#req-sys-dependency-wave-b) | [BR-DEP-WAVE-B](06-branching-logic-matrix.md#br-dep-wave-b) | R02-S01 |

### Phase R02: Category Sweep Cycles
Purpose:
1. Complete grouped categories in efficient map order.
2. Keep branch and recovery handling explicit for partial completion saves.

Entry criteria:
1. Dependency unlock wave completed.

Exit criteria:
1. Core category requirements mostly complete.

Step ledger template for this phase:

| step_id | objective_summary | primary_requirement_ids | branch_refs | rejoin_point |
| --- | --- | --- | --- | --- |
| R02-S01 | Execute category sweep cycle 1 | [REQ-CAT-SWEEP-01](03-requirements-index.md#req-cat-sweep-01) | [BR-CAT-SWEEP-01](06-branching-logic-matrix.md#br-cat-sweep-01) | R02-S02 |
| R02-S02 | Execute category sweep cycle 2 | [REQ-CAT-SWEEP-02](03-requirements-index.md#req-cat-sweep-02) | [BR-CAT-SWEEP-02](06-branching-logic-matrix.md#br-cat-sweep-02) | R03-S01 |

### Phase R03: Targeted Cleanup And Edge Cases
Purpose:
1. Resolve remaining partials and high-friction outliers.
2. Apply branch-specific recovery for missed or failed objectives.

Entry criteria:
1. Category sweep cycles completed.

Exit criteria:
1. Remaining objectives are isolated and explicitly tracked.

Step ledger template for this phase:

| step_id | objective_summary | primary_requirement_ids | branch_refs | rejoin_point |
| --- | --- | --- | --- | --- |
| R03-S01 | Resolve unresolved branch backlog items | [REQ-SYS-BRANCH-CLEANUP](03-requirements-index.md#req-sys-branch-cleanup) | [BR-CLEANUP-ALL](06-branching-logic-matrix.md#br-cleanup-all) | R03-S02 |
| R03-S02 | Resolve unresolved category outliers | [REQ-SYS-OUTLIER-CLEANUP](03-requirements-index.md#req-sys-outlier-cleanup) | [BR-OUTLIER-CLEANUP](06-branching-logic-matrix.md#br-outlier-cleanup) | R04-S01 |

### Phase R04: Final Verification Pass
Purpose:
1. Confirm all requirements and subitems are marked complete.
2. Validate evidence and source confidence tags.

Entry criteria:
1. No open critical blockers.

Exit criteria:
1. 100% requirement set validated.

Step ledger template for this phase:

| step_id | objective_summary | primary_requirement_ids | branch_refs | rejoin_point |
| --- | --- | --- | --- | --- |
| R04-S01 | Execute full verification checklist | [REQ-SYS-FINAL-VERIFY](03-requirements-index.md#req-sys-final-verify) | [BR-VERIFY-DISCREPANCY](06-branching-logic-matrix.md#br-verify-discrepancy) | R04-S02 |
| R04-S02 | Close conflict records and finalize status | [REQ-SYS-CLOSEOUT](03-requirements-index.md#req-sys-closeout) | [BR-CLOSEOUT-UNRESOLVED](06-branching-logic-matrix.md#br-closeout-unresolved) | END |

## Route Authoring Rules
1. Every `primary_requirement_ids` value must link to a canonical entry anchor in `docs/03-requirements-index.md`.
2. Every `branch_refs` value must link to an anchor in `docs/06-branching-logic-matrix.md`.
3. Route steps may summarize, but cannot replace canonical deep-detail instructions.
4. Route phases must include explicit entry and exit criteria.
5. If route assumptions change, update phase logic and linked branch scenarios together.

## Current Scaffold Status
1. Phase and step scaffolds are defined.
2. Canonical game-specific requirement entries are pending population.
3. All placeholder system requirement IDs above must be replaced or expanded during content authoring.
