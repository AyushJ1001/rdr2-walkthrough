# Requirements Index (Canonical Deep-Dive Layer)

## Purpose
This file holds the canonical, exhaustive entries for requirements used by the route and branch logic. It is the single source of deep execution detail.

## Canonical Entry Contract
Every requirement entry must follow the `RequirementEntry` schema in this exact field order.
1. `requirement_id`
2. `requirement_name`
3. `category`
4. `completion_rule_exact`
5. `best_route_phase`
6. `prerequisites`
7. `state_detection_checklist`
8. `recommended_loadout_setup`
9. `start_location_access`
10. `step_by_step_execution`
11. `branch_scenarios`
12. `subitems`
13. `failure_modes`
14. `recovery_paths`
15. `optimization_tips`
16. `gold_considerations_if_relevant`
17. `verification_check`
18. `reward_progress_impact`
19. `sources`
20. `confidence`
21. `last_verified`

## Category Taxonomy
This taxonomy mirrors Story Mode 100% tracking categories and will be validated during content pass.
1. Missions And Events
2. Collectibles
3. Compendium
4. Player
5. Miscellaneous
6. Equipment
7. Challenges
8. System And Workflow Support Entries

## Canonical Entry Index
Use stable IDs and anchor links for all route references.

### Missions And Events
No canonical entries authored yet.

### Collectibles
No canonical entries authored yet.

### Compendium
No canonical entries authored yet.

### Player
No canonical entries authored yet.

### Miscellaneous
No canonical entries authored yet.

### Equipment
No canonical entries authored yet.

### Challenges
No canonical entries authored yet.

### System And Workflow Support Entries
These scaffold entries support route structure before game-specific content population. Replace or expand as authoring progresses.

#### REQ-SYS-BASELINE-AUDIT
Field map:
1. `requirement_id`: REQ-SYS-BASELINE-AUDIT
2. `requirement_name`: Baseline Completion Audit
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: Baseline percentages and unlocked chains are captured before route execution.
5. `best_route_phase`: R00
6. `prerequisites`: Story completion; free roam access.
7. `state_detection_checklist`: Progress menu available; save selected; current completion visible.
8. `recommended_loadout_setup`: None.
9. `start_location_access`: Any safe location with menu access.
10. `step_by_step_execution`:
   1. Open progress tracking screens and capture current percentages.
   2. Record unlocked/partial side-content chains.
   3. Note requirements already complete.
   4. Map detected states to branch IDs.
11. `branch_scenarios`: BR-SYS-BASELINE-PARTIAL
12. `subitems`: SUB-SYS-BASELINE-001
13. `failure_modes`: Missing or stale baseline records.
14. `recovery_paths`: Repeat audit and overwrite stale records before continuing.
15. `optimization_tips`: Capture all relevant state in one pass to reduce repeated menu checks.
16. `gold_considerations_if_relevant`: Not applicable.
17. `verification_check`: Baseline record exists and includes category-level state.
18. `reward_progress_impact`: Enables branch-safe route execution.
19. `sources`: SRC-T1-INGAME-PROGRESS
20. `confidence`: High
21. `last_verified`: Pending content-pass verification date.

#### REQ-SYS-SETUP-READY
Field map:
1. `requirement_id`: REQ-SYS-SETUP-READY
2. `requirement_name`: Session Setup Readiness
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: Required setup conditions for the next route wave are confirmed.
5. `best_route_phase`: R00
6. `prerequisites`: Baseline audit completed.
7. `state_detection_checklist`: Active objectives selected; required resources identified.
8. `recommended_loadout_setup`: Travel, survival, and utility setup as required by upcoming tasks.
9. `start_location_access`: Camp or vendor-capable location.
10. `step_by_step_execution`:
   1. Review upcoming requirement prerequisites.
   2. Identify missing setup dependencies.
   3. Acquire missing setup prerequisites.
   4. Confirm readiness and log branch exceptions.
11. `branch_scenarios`: BR-SYS-SETUP-GAP
12. `subitems`: SUB-SYS-SETUP-001
13. `failure_modes`: Starting major wave with missing setup.
14. `recovery_paths`: Pause route and complete setup correction checklist.
15. `optimization_tips`: Batch setup tasks to avoid repeated prep interruptions.
16. `gold_considerations_if_relevant`: Not applicable.
17. `verification_check`: Setup readiness checklist marked complete.
18. `reward_progress_impact`: Reduces mid-route breakpoints.
19. `sources`: SRC-T1-INGAME-PROGRESS
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

#### REQ-SYS-DEPENDENCY-WAVE-A
Field map:
1. `requirement_id`: REQ-SYS-DEPENDENCY-WAVE-A
2. `requirement_name`: Dependency Unlock Wave A
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: First set of global prerequisites are unlocked.
5. `best_route_phase`: R01
6. `prerequisites`: R00 complete.
7. `state_detection_checklist`: Required chains and features assessed.
8. `recommended_loadout_setup`: Depends on unlocked targets.
9. `start_location_access`: Varies.
10. `step_by_step_execution`:
   1. Build dependency target list for this wave from active requirements.
   2. Mark each target as unlocked, partially unlocked, or blocked.
   3. Execute unlock actions in dependency-order, highest reuse first.
   4. Recheck state after each unlock to prevent hidden blocker carryover.
   5. Record unresolved blockers for branch handling.
11. `branch_scenarios`: BR-DEP-WAVE-A
12. `subitems`: SUB-SYS-DEPWAVEA-001
13. `failure_modes`: Unlock skipped; downstream requirement blocked.
14. `recovery_paths`: Return to dependency wave and clear blockers before category sweeps.
15. `optimization_tips`: Order unlocks by multi-category reuse value.
16. `gold_considerations_if_relevant`: Include only if direct efficiency gain.
17. `verification_check`: All dependency IDs in wave A resolved.
18. `reward_progress_impact`: Enables broad category execution.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-CHECKLIST-GTABASE
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

#### REQ-SYS-DEPENDENCY-WAVE-B
Field map:
1. `requirement_id`: REQ-SYS-DEPENDENCY-WAVE-B
2. `requirement_name`: Dependency Unlock Wave B
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: Secondary unlock set is completed and validated for category sweep entry.
5. `best_route_phase`: R01
6. `prerequisites`: REQ-SYS-DEPENDENCY-WAVE-A completed.
7. `state_detection_checklist`: Late-wave unlock requirements identified; unresolved blockers list available.
8. `recommended_loadout_setup`: Travel and interaction setup for remaining unlock tasks.
9. `start_location_access`: Variable by unresolved unlock location.
10. `step_by_step_execution`:
   1. Gather remaining blocked dependencies after wave A.
   2. Group blockers by shared prerequisite or shared travel region.
   3. Resolve blockers in order of downstream impact on category sweeps.
   4. Re-validate each unlocked dependency immediately after action completion.
   5. Update branch registry if any blocker remains unresolved.
11. `branch_scenarios`: BR-DEP-WAVE-B
12. `subitems`: SUB-SYS-DEPWAVEB-001
13. `failure_modes`: Carrying unresolved blockers into category sweeps.
14. `recovery_paths`: Pause route progression and close blocker list before entering R02.
15. `optimization_tips`: Solve blockers with highest cross-category reuse first.
16. `gold_considerations_if_relevant`: Not applicable by default.
17. `verification_check`: Secondary unlock checklist fully passes with no critical blockers.
18. `reward_progress_impact`: Stabilizes entry conditions for category sweeps.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-CHECKLIST-GTABASE
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

#### REQ-CAT-SWEEP-01
Field map:
1. `requirement_id`: REQ-CAT-SWEEP-01
2. `requirement_name`: Category Sweep Cycle 1
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: First grouped category cycle completes all planned requirement IDs for cycle 1.
5. `best_route_phase`: R02
6. `prerequisites`: Dependency unlock waves complete; cycle target set defined.
7. `state_detection_checklist`: All cycle 1 target requirement IDs and branch risk flags listed.
8. `recommended_loadout_setup`: Region and objective-specific setup bundle prepared.
9. `start_location_access`: First cycle-1 region start point with access confirmed.
10. `step_by_step_execution`:
   1. Execute cycle targets in dependency-safe order.
   2. For each requirement, complete canonical entry and verification check before advancing.
   3. For failed or blocked objectives, trigger linked branch scenario immediately.
   4. Track partials at subitem granularity for later cleanup prevention.
   5. Close cycle only after all cycle-1 targets are complete or explicitly branched.
11. `branch_scenarios`: BR-CAT-SWEEP-01
12. `subitems`: SUB-CAT-SWEEP01-001
13. `failure_modes`: Silent partials, skipped verifications, and branch drift.
14. `recovery_paths`: Reopen unresolved targets and clear branch backlog before moving to cycle 2.
15. `optimization_tips`: Batch geographically adjacent objectives when dependencies allow.
16. `gold_considerations_if_relevant`: Include mission-specific notes only when route efficiency improves.
17. `verification_check`: All cycle-1 target IDs marked complete or resolved through branch reclassification.
18. `reward_progress_impact`: Delivers first major completion percentage jump.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-CHECKLIST-GTABASE; SRC-T2-INTERACTIVE-MAP
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

#### REQ-CAT-SWEEP-02
Field map:
1. `requirement_id`: REQ-CAT-SWEEP-02
2. `requirement_name`: Category Sweep Cycle 2
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: Second grouped category cycle completes all planned requirement IDs for cycle 2.
5. `best_route_phase`: R02
6. `prerequisites`: Cycle 1 closed; unresolved partials recorded.
7. `state_detection_checklist`: Cycle 2 target list validated against current completion state.
8. `recommended_loadout_setup`: Setup tuned to cycle 2 regions and objective types.
9. `start_location_access`: Cycle 2 start region reachable with required access state.
10. `step_by_step_execution`:
   1. Reorder cycle tasks only when branch-state requires correction.
   2. Execute requirements in grouped route batches with checkpoint verification.
   3. Trigger branch recovery immediately on state mismatch.
   4. Reconcile overlap with cycle 1 targets to avoid duplicate execution.
   5. Confirm cycle closure criteria before entering cleanup phase.
11. `branch_scenarios`: BR-CAT-SWEEP-02
12. `subitems`: SUB-CAT-SWEEP02-001
13. `failure_modes`: Sequence drift causing hidden dependency breakage.
14. `recovery_paths`: Apply branch correction and rerun affected requirement verification set.
15. `optimization_tips`: Use map-adjacent clustering while preserving unlock order.
16. `gold_considerations_if_relevant`: Optional and isolated from baseline requirements.
17. `verification_check`: Cycle 2 completion ledger has no unresolved high-impact items.
18. `reward_progress_impact`: Positions route for targeted cleanup with minimal unknowns.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-CHECKLIST-GTABASE; SRC-T2-INTERACTIVE-MAP
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

#### REQ-SYS-BRANCH-CLEANUP
Field map:
1. `requirement_id`: REQ-SYS-BRANCH-CLEANUP
2. `requirement_name`: Branch Backlog Cleanup
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: All high-severity open branch records are resolved or downgraded with documented rationale.
5. `best_route_phase`: R03
6. `prerequisites`: Category sweep cycles complete.
7. `state_detection_checklist`: Open branch inventory created with severity ranking.
8. `recommended_loadout_setup`: Variable by branch targets.
9. `start_location_access`: First highest-severity branch objective location.
10. `step_by_step_execution`:
   1. Sort open branches by completion-blocking severity.
   2. Resolve branches in dependency-safe order.
   3. After each branch resolution, rerun linked requirement verification.
   4. Log any unresolved claims in conflict log with confidence downgrade.
   5. Close branch backlog gate before moving to outlier cleanup.
11. `branch_scenarios`: BR-CLEANUP-ALL
12. `subitems`: SUB-SYS-BRANCHCLEAN-001
13. `failure_modes`: Carrying unresolved critical branches into final verification.
14. `recovery_paths`: Reopen branch cleanup cycle until critical blockers are eliminated.
15. `optimization_tips`: Resolve shared-root-cause branches together to reduce repeat work.
16. `gold_considerations_if_relevant`: Not applicable.
17. `verification_check`: Critical branch count equals zero; remaining branches are documented non-blocking.
18. `reward_progress_impact`: Stabilizes completion state before final passes.
19. `sources`: SRC-T1-INGAME-PROGRESS
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

#### REQ-SYS-OUTLIER-CLEANUP
Field map:
1. `requirement_id`: REQ-SYS-OUTLIER-CLEANUP
2. `requirement_name`: Outlier Objective Cleanup
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: Remaining outlier requirements are completed or reclassified with valid branch logic.
5. `best_route_phase`: R03
6. `prerequisites`: Branch backlog reduced below critical threshold.
7. `state_detection_checklist`: Outlier requirement list confirmed by latest progress state.
8. `recommended_loadout_setup`: Setup optimized for final high-friction objectives.
9. `start_location_access`: First outlier objective location with shortest dependency path.
10. `step_by_step_execution`:
   1. Identify objective-specific blockers for each outlier.
   2. Apply tailored retries and branch recovery paths.
   3. Verify completion after each outlier closure.
   4. Update route rejoin checkpoints in case additional retries are needed.
   5. Close outlier list before entering final verification.
11. `branch_scenarios`: BR-OUTLIER-CLEANUP
12. `subitems`: SUB-SYS-OUTLIER-001
13. `failure_modes`: Repeated attempt churn on high-friction objectives.
14. `recovery_paths`: Pause and reset objective state using branch-specific recovery guidance.
15. `optimization_tips`: Alternate between objective types to reduce repeated context switching fatigue.
16. `gold_considerations_if_relevant`: Include only when it materially improves objective completion quality.
17. `verification_check`: Outlier list empty or fully justified with non-blocking branch records.
18. `reward_progress_impact`: Removes final high-friction blockers before verification pass.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-CHECKLIST-GTABASE
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

#### REQ-SYS-FINAL-VERIFY
Field map:
1. `requirement_id`: REQ-SYS-FINAL-VERIFY
2. `requirement_name`: Final Completion Verification
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: All requirement IDs and subitem IDs pass verification with no unresolved completion blockers.
5. `best_route_phase`: R04
6. `prerequisites`: Cleanup phases complete; branch backlog stable.
7. `state_detection_checklist`: Full requirement ledger available; verification evidence present.
8. `recommended_loadout_setup`: Not applicable unless verification requires specific in-game checks.
9. `start_location_access`: Any location with access to verification menus and needed checkpoints.
10. `step_by_step_execution`:
   1. Run verification checklist against every requirement and subitem.
   2. Compare expected completion against observed in-game state.
   3. Open discrepancy branches for any mismatch.
   4. Re-run checks after discrepancy correction.
   5. Produce verification summary with confidence status.
11. `branch_scenarios`: BR-VERIFY-DISCREPANCY
12. `subitems`: SUB-SYS-FINALVERIFY-001
13. `failure_modes`: False completion due to stale or assumed status.
14. `recovery_paths`: Route affected IDs back through canonical and branch recovery steps before re-verifying.
15. `optimization_tips`: Validate in dependency groups to detect systemic errors faster.
16. `gold_considerations_if_relevant`: Optional audit only; not required for story 100%.
17. `verification_check`: Verification report confirms complete and internally consistent state.
18. `reward_progress_impact`: Enables confident closeout publication state.
19. `sources`: SRC-T1-INGAME-PROGRESS
20. `confidence`: High
21. `last_verified`: Pending content-pass verification date.

#### REQ-SYS-CLOSEOUT
Field map:
1. `requirement_id`: REQ-SYS-CLOSEOUT
2. `requirement_name`: Documentation And Conflict Closeout
3. `category`: System And Workflow Support Entries
4. `completion_rule_exact`: Conflict status, confidence tags, and route-entry links are finalized for release readiness.
5. `best_route_phase`: R04
6. `prerequisites`: Final verification completed.
7. `state_detection_checklist`: Open conflicts reviewed; unresolved items categorized by impact.
8. `recommended_loadout_setup`: Not applicable.
9. `start_location_access`: Documentation closeout context.
10. `step_by_step_execution`:
   1. Review all open conflicts and source uncertainties.
   2. Resolve high-impact conflicts or downgrade confidence transparently.
   3. Validate route-to-requirement and branch links are intact.
   4. Confirm no complete entry contains placeholder sections.
   5. Mark release state and archive closeout notes.
11. `branch_scenarios`: BR-CLOSEOUT-UNRESOLVED
12. `subitems`: SUB-SYS-CLOSEOUT-001
13. `failure_modes`: Publishing with unresolved high-impact contradictions.
14. `recovery_paths`: Reopen conflict investigation and hold release state until criteria are met.
15. `optimization_tips`: Resolve conflicts by highest player-impact first.
16. `gold_considerations_if_relevant`: Not applicable.
17. `verification_check`: Closeout checklist passes with explicit confidence disclosures.
18. `reward_progress_impact`: Produces publishable, traceable completion guidance state.
19. `sources`: SRC-T1-ROCKSTAR-SUPPORT; SRC-T2-CHECKLIST-GTABASE; SRC-T3-EDGE-THREADS
20. `confidence`: Medium
21. `last_verified`: Pending content-pass verification date.

## Authoring Notes
1. Full game-specific requirement population begins here.
2. Do not mark any game category complete until every entry in that category passes quality gates.
3. When adding a new requirement ID, update route links and branch links in the same change.
4. Use templates in `docs/templates/` for all new entries.
