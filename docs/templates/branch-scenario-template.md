# Branch Scenario Template

## Usage
Use this template for each branch entry in `docs/06-branching-logic-matrix.md`.

## Required Field Order
1. `branch_id`
2. `trigger_condition`
3. `how_to_detect_condition`
4. `branch_steps`
5. `branch_risks`
6. `branch_recovery`
7. `source_refs`

## Template Block

### branch_id
Value format: `BR-<DOMAIN>-<SCENARIO>`

### trigger_condition
Describe exactly when this branch applies.

### how_to_detect_condition
List observable checks to confirm branch activation.

### branch_steps
Provide ordered correction steps.

### branch_risks
List execution risks if this branch is ignored.

### branch_recovery
Define explicit route rejoin conditions and target step.

### source_refs
List source IDs supporting branch logic.

## Quality Checklist
1. Trigger is specific and testable.
2. Detection method is operational.
3. Steps produce a known-good state.
4. Rejoin point is explicit.
5. Source refs are included.
