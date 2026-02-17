# Branching Logic Matrix

## Purpose
This document is the control plane for alternate player states. It captures if/then logic so readers can recover from sequence deviations, partial completion states, and failed attempts without breaking route integrity.

## Branch Schema
Every branch entry must include these fields.
1. `branch_id`
2. `trigger_condition`
3. `how_to_detect_condition`
4. `branch_steps`
5. `branch_risks`
6. `branch_recovery`
7. `source_refs`

## Branch Classification Model
Classify each branch by origin type.
1. Baseline-state variance: save already has partial completion.
2. Dependency lock variance: expected unlock not available.
3. Failure variance: objective attempt failed or became invalid.
4. Sequence variance: objectives were completed out of recommended order.
5. Data variance: observed in-game state conflicts with guide assumptions.

## Rejoin Protocol
Every branch must define:
1. Exact rejoin target route step.
2. Conditions required before rejoin.
3. Any required canonical entry updates before rejoin.

## Branch Index

### BR-SYS-BASELINE-PARTIAL
1. `branch_id`: BR-SYS-BASELINE-PARTIAL
2. `trigger_condition`: Baseline audit reveals significant pre-completed side content.
3. `how_to_detect_condition`: Multiple target requirements already complete or partially complete.
4. `branch_steps`:
   1. Map pre-completed requirements to category sections.
   2. Skip redundant route actions.
   3. Reorder upcoming steps to preserve dependency logic.
5. `branch_risks`: Duplicate effort; missing revalidation after skips.
6. `branch_recovery`: Run verification check on skipped requirements and continue at R01-S01.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-SYS-SETUP-GAP
1. `branch_id`: BR-SYS-SETUP-GAP
2. `trigger_condition`: Required setup conditions missing at route start.
3. `how_to_detect_condition`: Loadout or access prerequisites fail setup checklist.
4. `branch_steps`:
   1. Pause route progression.
   2. Resolve setup deficits.
   3. Re-run setup readiness verification.
5. `branch_risks`: Progress interruption and cascading inefficiency.
6. `branch_recovery`: Resume route at R01-S01 only after setup readiness passes.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-DEP-WAVE-A
1. `branch_id`: BR-DEP-WAVE-A
2. `trigger_condition`: Dependency unlock wave A cannot be completed as planned.
3. `how_to_detect_condition`: One or more expected unlock conditions remain blocked.
4. `branch_steps`:
   1. Identify blocked unlocks and blockers.
   2. Execute blocker-clearing requirements.
   3. Re-attempt dependency wave objectives.
5. `branch_risks`: Downstream route steps become invalid.
6. `branch_recovery`: Revalidate unlock checklist and rejoin at R01-S02.
7. `source_refs`: SRC-T1-INGAME-PROGRESS; SRC-T2-CHECKLIST-GTABASE

### BR-DEP-WAVE-B
1. `branch_id`: BR-DEP-WAVE-B
2. `trigger_condition`: Secondary dependency unlock wave blocked.
3. `how_to_detect_condition`: Prerequisite checks fail in late unlock pass.
4. `branch_steps`:
   1. Trace unmet prerequisites.
   2. Apply corrective prerequisite actions.
   3. Resume secondary unlock flow.
5. `branch_risks`: Cleanup phase overload from deferred dependencies.
6. `branch_recovery`: Rejoin route at R02-S01 after dependency set is complete.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-CAT-SWEEP-01
1. `branch_id`: BR-CAT-SWEEP-01
2. `trigger_condition`: Category sweep cycle 1 interrupted or partially invalidated.
3. `how_to_detect_condition`: Missing subitems or failed objective markers found during verification.
4. `branch_steps`:
   1. Isolate incomplete subitems.
   2. Execute corresponding subitem recovery paths.
   3. Reconfirm category completion status.
5. `branch_risks`: Hidden partial state leading to false completion.
6. `branch_recovery`: Rejoin route at R02-S02 after subitem-level verification.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-CAT-SWEEP-02
1. `branch_id`: BR-CAT-SWEEP-02
2. `trigger_condition`: Category sweep cycle 2 sequence broken.
3. `how_to_detect_condition`: Route assumptions for location/dependency order no longer hold.
4. `branch_steps`:
   1. Reclassify current state by requirement ID.
   2. Apply priority recovery for blocked requirements.
   3. Execute remaining cycle tasks by dependency safety order.
5. `branch_risks`: Compounded travel inefficiency and missed dependencies.
6. `branch_recovery`: Rejoin at R03-S01 when cycle completion criteria are met.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-CLEANUP-ALL
1. `branch_id`: BR-CLEANUP-ALL
2. `trigger_condition`: Multiple unresolved branches remain entering cleanup phase.
3. `how_to_detect_condition`: Open branch backlog count above threshold.
4. `branch_steps`:
   1. Rank open branches by completion-blocking severity.
   2. Resolve branches in dependency order.
   3. Re-run completion-state verification after each closure.
5. `branch_risks`: Cleanup loop churn.
6. `branch_recovery`: Continue cleanup until no critical open branch remains.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-OUTLIER-CLEANUP
1. `branch_id`: BR-OUTLIER-CLEANUP
2. `trigger_condition`: Isolated high-friction objectives remain late in route.
3. `how_to_detect_condition`: Low-count but high-time objectives remain incomplete.
4. `branch_steps`:
   1. Isolate objective-level blockers.
   2. Apply objective-specific retries and branch logic.
   3. Confirm closure and remove from outlier set.
5. `branch_risks`: Last-mile fatigue and repeated failures.
6. `branch_recovery`: Rejoin at R04-S01 after outlier closure.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-VERIFY-DISCREPANCY
1. `branch_id`: BR-VERIFY-DISCREPANCY
2. `trigger_condition`: Verification pass reveals mismatch between expected and observed completion state.
3. `how_to_detect_condition`: One or more requirements fail verification despite marked completion.
4. `branch_steps`:
   1. Audit failed verification requirements.
   2. Re-run affected canonical steps.
   3. Update confidence and source notes if discrepancy implies data uncertainty.
5. `branch_risks`: False 100% completion assertion.
6. `branch_recovery`: Resume verification cycle after mismatch closure.
7. `source_refs`: SRC-T1-INGAME-PROGRESS; SRC-T2-CHECKLIST-GTABASE

### BR-CLOSEOUT-UNRESOLVED
1. `branch_id`: BR-CLOSEOUT-UNRESOLVED
2. `trigger_condition`: Final closeout still has unresolved source conflicts.
3. `how_to_detect_condition`: Conflict log contains open critical entries.
4. `branch_steps`:
   1. Prioritize high-impact unresolved claims.
   2. Collect additional evidence from approved source tiers.
   3. Downgrade confidence where unresolved uncertainty remains.
5. `branch_risks`: Publishing high-confidence guidance without sufficient evidence.
6. `branch_recovery`: Only finalize release after conflict status is acceptable and transparent.
7. `source_refs`: SRC-T1-ROCKSTAR-SUPPORT; SRC-T2-CHECKLIST-GTABASE; SRC-T3-EDGE-THREADS

## Branch Authoring Rules
1. Every branch must link to at least one canonical requirement entry.
2. Every branch must define explicit rejoin conditions.
3. Every branch must include source refs and confidence-aware notes.
4. Branch entries should be expanded when recurring divergence patterns are observed.
