# Conflict Log

## Purpose
This log tracks factual disagreements between approved sources and records resolution outcomes. No unresolved high-impact conflict may be silently ignored.

## Conflict Resolution Workflow
1. Detect contradiction and create conflict record immediately.
2. Identify claim scope and affected requirement IDs.
3. Rank evidence by source tier.
4. Run additional verification if required.
5. Choose provisional or final resolution.
6. Update affected entries and confidence tags.
7. Close record only when resolution criteria are met.

## Conflict Severity Levels
1. Critical: Can cause route blockage, incorrect completion state, or false success claim.
2. High: Can cause significant inefficiency or repeated failure.
3. Medium: Affects optimization or optional branch preference.
4. Low: Terminology or formatting mismatch without execution impact.

## Conflict Record Schema
Each record must contain:
1. `conflict_id`
2. `date_opened`
3. `status`
4. `severity`
5. `affected_requirement_ids`
6. `claim_statement`
7. `source_claims`
8. `analysis_notes`
9. `provisional_resolution`
10. `final_resolution`
11. `confidence_after_resolution`
12. `owner`
13. `date_closed`

## Conflict Table

| conflict_id | date_opened | status | severity | affected_requirement_ids | claim_statement | source_claims | provisional_resolution | final_resolution | confidence_after_resolution | owner | date_closed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CFG-0001 | 2026-02-17 | Open | Medium | REQ-SYS-DEPENDENCY-WAVE-A | Placeholder scaffold conflict record for format validation | SRC-T2-CHECKLIST-GTABASE vs SRC-T2-WIKI-FANDOM claim ordering mismatch | Use conservative dependency order until Tier 1 corroboration | Pending | Medium | Unassigned | Pending |

## Status Values
1. Open
2. Investigating
3. Provisional
4. Resolved
5. Superseded

## Closing Criteria
1. Evidence hierarchy evaluated and documented.
2. Affected requirement entries updated.
3. Confidence tags updated to match available evidence.
4. Route/branch references adjusted if resolution changes sequence.
