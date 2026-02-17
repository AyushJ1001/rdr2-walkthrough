# Gold Medal Methodology

## Scope Boundary
This document defines how gold-medal information is captured and used within the Story Mode 100% walkthrough.

In scope:
1. Gold criteria capture to improve mission execution quality and reduce repeat friction.
2. Gold-related risk notes when they directly influence mission routing decisions.

Out of scope:
1. Trophy-platinum route optimization.
2. Mandatory gold-tracking as a project completion criterion.

## Why Gold Guidance Exists Here
1. Some mission execution techniques overlap with efficient completion behavior.
2. Gold condition awareness can reduce mission replay churn.
3. Readers who want high-quality mission runs benefit from structured guidance, even when gold is optional for 100%.

## Data Capture Standard
For any mission that receives gold notes, capture:
1. Mission identifier and route phase placement.
2. Exact gold conditions as written in verified sources.
3. Condition-by-condition tactics.
4. Common failure causes per condition.
5. Retry strategy and replay caveats.
6. Confidence tag and source references.

## Gold Guidance Format
Use this section structure in canonical entries when gold notes are added.
1. `Gold conditions summary`
2. `Condition execution tactics`
3. `High-risk failure points`
4. `Recovery and replay plan`
5. `Applicability to non-gold 100% route`

## Integration Rules
1. Gold notes must not bloat baseline steps when no practical benefit exists.
2. Gold-specific tactics should be isolated in dedicated subsections.
3. If gold strategy conflicts with efficient 100% route execution, prioritize 100% route and document the tradeoff.
4. Any claim about mission replay behavior requires source linkage and confidence tag.

## Failure And Recovery Handling For Gold Attempts
1. If a gold attempt fails, evaluate if immediate retry is efficient.
2. If immediate retry is inefficient for 100% flow, defer gold retry and continue route.
3. Document precise re-entry conditions for deferred gold attempts.

## Source Requirements For Gold Notes
1. Prefer Tier 1 for mission behavior and mechanics interactions.
2. Use at least two independent Tier 2 references when Tier 1 detail is unavailable.
3. Use Tier 3 only for edge-case support; mark lower confidence where applicable.
4. Log unresolved condition disagreements in conflict log before publishing high-confidence guidance.

## Completion-State Labeling
For each mission with gold notes, track status:
1. `Not evaluated`
2. `Evaluated, low confidence`
3. `Evaluated, medium confidence`
4. `Evaluated, high confidence`

## Authoring Checklist
1. Add or update mission-level gold notes in canonical entry.
2. Add source IDs and confidence value.
3. Add branch note if gold approach changes with save state.
4. Add route rejoin note if retry is deferred.
5. Validate that gold notes are clearly optional for story 100% completion.
