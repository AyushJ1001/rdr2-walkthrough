# Source Note Template

## Usage
Use this template when adding or revising source entries in `docs/appendices/a-source-registry.md`.

## Required Field Order
1. `source_id`
2. `tier`
3. `authority_basis`
4. `allowed_uses`
5. `disallowed_uses`
6. `known_gaps`
7. `verification_burden`

## Template Block

### source_id
Value format: `SRC-<TIER>-<SOURCE-NAME>`

### tier
Allowed values: Tier 1, Tier 2, Tier 3.

### authority_basis
Explain why this source belongs to its tier.

### allowed_uses
List claim types this source is valid for.

### disallowed_uses
List claim types this source cannot independently establish.

### known_gaps
List limitations or reliability caveats.

### verification_burden
Define what corroboration is required before high-confidence use.

## Quality Checklist
1. Tier assignment is justified.
2. Allowed/disallowed boundaries are explicit.
3. Known gaps are concrete.
4. Verification burden is actionable.
