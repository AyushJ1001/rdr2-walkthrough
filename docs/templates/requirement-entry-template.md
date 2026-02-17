# Requirement Entry Template

## Usage
Use this template for every canonical requirement entry in `docs/03-requirements-index.md`.

## Required Field Order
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

## Template Block
Copy and fill every field.

### requirement_id
Value format: `REQ-<DOMAIN>-<TOPIC>-<NUMBER>`

### requirement_name
Write the exact objective name used by the walkthrough.

### category
Select one project category from `docs/03-requirements-index.md`.

### completion_rule_exact
Write the exact condition that marks this requirement complete.

### best_route_phase
Reference route phase ID from `docs/02-master-route.md`.

### prerequisites
List hard prerequisites only.

### state_detection_checklist
List observable checks that confirm current state before execution.

### recommended_loadout_setup
List equipment, items, and setup that reduce execution risk.

### start_location_access
State where to begin and how to access the start point.

### step_by_step_execution
Provide full, ordered, execution-grade steps.

### branch_scenarios
List branch IDs from `docs/06-branching-logic-matrix.md`.

### subitems
List subitem IDs if requirement has component objectives.

### failure_modes
Describe realistic ways execution can fail or become invalid.

### recovery_paths
Provide precise steps to recover and rejoin the route.

### optimization_tips
Add optional efficiency improvements that do not replace baseline steps.

### gold_considerations_if_relevant
If applicable, include optional mission gold considerations.

### verification_check
Define observable proof that requirement is complete.

### reward_progress_impact
State how completion contributes to 100% progress or route unlocks.

### sources
List source IDs from source registry.

### confidence
Assign one of: High, Medium, Low.

### last_verified
Use ISO date `YYYY-MM-DD` or explicit pending note.

## Completion Checklist
1. All required fields present and populated.
2. At least one branch section or explicit linear-only justification.
3. At least one failure mode and one recovery path.
4. Every non-trivial claim has source IDs.
5. Route and branch references are valid IDs.
