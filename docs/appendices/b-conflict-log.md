# Conflict Log

## Purpose
Track disagreements or uncertain claims so the walkthrough never presents uncertain guidance as guaranteed truth.

## Status Legend
1. `Open`: unresolved, requires more verification.
2. `Investigating`: evidence gathering in progress.
3. `Provisional`: temporary route decision chosen.
4. `Resolved`: final decision locked.
5. `Superseded`: replaced by later verified decision.

## Conflict Table

| conflict_id | date_opened | status | severity | affected_requirement_ids | claim_statement | source_claims | provisional_resolution | final_resolution | confidence_after_resolution | owner | date_closed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CFG-0001 | 2026-02-17 | Provisional | Medium | REQ-MSC-RANTER-001 | Exact NPC set that counts for ranters/ravers/campaigners differs by guide phrasing | SRC-T2-POWERPYX-100 gives broad interaction requirement; SRC-T2-RDR2ORG-SPECIAL-CHARS gives candidate list | Use Saint Denis dense-interaction route and rely on in-game tracker increments | Pending in-game field verification pass | Medium | Repo Maintainer | Pending |
| CFG-0002 | 2026-02-17 | Provisional | Medium | REQ-COL-GRAVES-001 | Regional grave naming/position wording varies across sources | SRC-T2-GTABASE-100 confirms 9 grave requirement; exact per-grave phrasing differs by community maps | Keep 9-name checklist and verify each through objective count increments | Pending coordinate pass with map screenshots | Medium | Repo Maintainer | Pending |
| CFG-0003 | 2026-02-17 | Open | Medium | REQ-COM-WEAPON-001 | Whether some special/variant weapons contribute to the fastest 48-weapon route differs by source | SRC-T2-GTABASE-100 gives count target; weapon-level optimization varies in community guides | Use broad class coverage list and verify by compendium counter, not assumed weapon list | Pending practical fastest-path test run | Medium | Repo Maintainer | Pending |

## Conflict Handling Workflow
1. Record conflict immediately when discovered.
2. List affected requirement IDs and exact claim in dispute.
3. Choose conservative provisional route that still advances completion.
4. Verify against in-game tracker and update confidence.
5. Close conflict only after reproducible confirmation.

## Closeout Rule
No `Critical` or `High` severity conflict may remain open at final publication state.
