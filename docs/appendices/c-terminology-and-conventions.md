# Terminology And Conventions

## Purpose
This appendix defines naming conventions, formatting rules, confidence labels, and authoring standards so that all files remain internally consistent.

## Identifier Conventions
Use uppercase IDs with hyphen separators.

Requirement IDs:
1. Prefix: `REQ-`
2. Pattern: `REQ-<DOMAIN>-<TOPIC>-<NUMBER>`
3. Example: `REQ-CHL-HORSEMAN-001`

Subitem IDs:
1. Prefix: `SUB-`
2. Pattern: `SUB-<PARENT-SHORT>-<NUMBER>`
3. Example: `SUB-CHL-HORSEMAN-001`

Branch IDs:
1. Prefix: `BR-`
2. Pattern: `BR-<DOMAIN>-<SCENARIO>`
3. Example: `BR-CHL-HORSEMAN-PARTIAL`

Conflict IDs:
1. Prefix: `CFG-`
2. Pattern: `CFG-<NUMBER>`
3. Example: `CFG-0042`

Source IDs:
1. Prefix: `SRC-`
2. Pattern: `SRC-<TIER>-<SOURCE-NAME>`
3. Example: `SRC-T2-CHECKLIST-GTABASE`

## Field Naming Conventions
1. Use snake_case field labels in schema sections.
2. Keep field names identical across all templates and docs.
3. Do not rename schema fields without a repository-wide update.

## Writing Style Conventions
1. Prioritize operational instructions over narrative commentary.
2. Prefer explicit conditions over implied assumptions.
3. Write in command-capable language suitable for immediate execution.
4. Explain the reason for sequencing when non-obvious.
5. Include branch and recovery details where applicable.

## Detail-First Standard
1. No artificial concision targets.
2. Expand edge cases when they change execution behavior.
3. Repeat critical safety notes in route and canonical layers when needed.

## Location And Access Formatting
1. Include region names and access preconditions.
2. If exact coordinates are used, standardize coordinate format per source.
3. Document time or weather dependencies explicitly when they affect execution.

## Prerequisite Formatting
1. Separate hard prerequisites from recommended setup.
2. Use checkable statements, not vague wording.
3. Record unresolved dependency uncertainties in conflict log.

## Confidence Labels
1. High: strong evidence and no unresolved contradictions.
2. Medium: usable guidance with limited uncertainty.
3. Low: provisional guidance requiring additional verification.

## Date And Verification Format
1. Use ISO format `YYYY-MM-DD` for `last_verified` and log dates.
2. If unverified, use explicit pending note with reason.

## Linking Rules
1. Route steps must link to canonical requirement IDs.
2. Canonical entries must link to branch IDs for alternate states.
3. Claims with disputed evidence must link to conflict IDs.
