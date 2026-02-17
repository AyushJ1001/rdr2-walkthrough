# Subitem Entry Template

## Usage
Use this template for each subitem associated with a canonical requirement.

## Required Field Order
1. `subitem_id`
2. `parent_requirement_id`
3. `unlock_trigger`
4. `order_constraints`
5. `location`
6. `walkthrough_steps`
7. `failure_recovery`
8. `source_refs`

## Template Block

### subitem_id
Value format: `SUB-<PARENT-SHORT>-<NUMBER>`

### parent_requirement_id
Reference canonical `requirement_id`.

### unlock_trigger
Describe exact condition that unlocks this subitem.

### order_constraints
State any strict ordering constraints.

### location
Provide region and access details.

### walkthrough_steps
Provide full step-by-step instructions.

### failure_recovery
Provide subitem-specific recovery instructions.

### source_refs
List source IDs from source registry.

## Quality Checklist
1. Parent requirement exists.
2. Unlock conditions are explicit and testable.
3. Steps are executable without inferred assumptions.
4. Recovery path exists for realistic failure events.
5. Source refs support key claims.
