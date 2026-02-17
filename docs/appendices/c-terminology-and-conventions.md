# Terminology and Conventions

## ID Conventions

### Requirement IDs
Pattern: `REQ-<DOMAIN>-<TOPIC>-<NUMBER>`

Domains used in this repository:
1. `MIS` = Missions and Events
2. `COL` = Collectibles
3. `COM` = Compendium
4. `PLY` = Player
5. `MSC` = Miscellaneous

Examples:
1. `REQ-COL-EXOTIC-001`
2. `REQ-PLY-CHALLENGE-001`

### Branch IDs
Pattern: `BR-<TOPIC>-<STATE>`

Examples:
1. `BR-EXOTIC-SPAWN-DRY`
2. `BR-COMPENDIUM-NOT-COUNTING`

### Conflict IDs
Pattern: `CFG-<NUMBER>`

## Route Phase Conventions
1. `R00` Baseline Lock
2. `R01` Fast mandatory progress
3. `R02` Long-tail collectible backbone
4. `R03` Compendium + challenge parallel sweep
5. `R04` Epilogue/New Austin cleanup
6. `R05` Final verification and closeout

## Requirement Field Order (Canonical)
Always keep this exact order in `docs/03-requirements-index.md`:
1. requirement_id
2. requirement_name
3. category
4. completion_rule_exact
5. best_route_phase
6. prerequisites
7. state_detection_checklist
8. recommended_loadout_setup
9. start_location_access
10. step_by_step_execution
11. branch_scenarios
12. subitems
13. failure_modes
14. recovery_paths
15. optimization_tips
16. gold_considerations_if_relevant
17. verification_check
18. reward_progress_impact
19. sources
20. confidence
21. last_verified

## Writing Conventions
1. Use explicit verbs: `start`, `collect`, `mail`, `verify`, `rejoin`.
2. Avoid ambiguous wording like `maybe`, unless tagged low confidence.
3. When giving location guidance, include region first, then landmark.
4. Keep optimization tips optional; baseline steps must stand alone.

## Verification Conventions
1. In-game tracker state is the final truth source.
2. `verification_check` field must map to exact tracker checkbox/counter.
3. Never mark complete from external source alone.

## Confidence Conventions
1. High: stable and repeatedly verifiable behavior.
2. Medium: valid but sensitive to spawn timing/state.
3. Low: unresolved edge case pending confirmation.

## Date Format
Use `YYYY-MM-DD` for `last_verified` and conflict log dates.

## Linking Conventions
1. Route links always target requirement heading anchors.
2. Requirements link branch IDs for each likely failure mode.
3. Any unresolved behavior must reference a `CFG-` record in conflict log.
