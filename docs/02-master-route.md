# Master Route (Chronological Execution Plan)

## Purpose
This route is the recommended order to finish Story Mode 100% completion with minimal rework. It is tuned for post-story players and assumes full map access.

Use this document for order, and use `docs/03-requirements-index.md` for deep execution details.

## Route Design Principles
1. Finish fast, low-friction objectives first.
2. Start long-tail collectibles early (exotics, hunting requests, chance encounters).
3. Progress all challenge trees in parallel to avoid late hard-lock grind.
4. Reserve New Austin and epilogue-locked tasks for a dedicated phase.
5. Keep verification passes between major phases.

## Route Step Schema
Every step includes:
1. `step_id`
2. `objective_summary`
3. `primary_requirement_ids`
4. `entry_criteria`
5. `execution_window`
6. `branch_refs`
7. `verification_refs`
8. `rejoin_point`

## Phase R00: Baseline Lock
Goal: Lock state assumptions before deep side-content.

| step_id | objective_summary | primary_requirement_ids | branch_refs | verification_refs | rejoin_point |
| --- | --- | --- | --- | --- | --- |
| R00-S01 | Confirm story-complete baseline and unlock status | [REQ-MIS-STORY-001](03-requirements-index.md#req-mis-story-001) | [BR-STORY-STATE-DESYNC](06-branching-logic-matrix.md#br-story-state-desync) | Story tracker checkbox | R00-S02 |
| R00-S02 | Set up reusable loadout and travel economy | [REQ-COL-TREASURE-001](03-requirements-index.md#req-col-treasure-001) | [BR-TREASURE-MAP-MISSING](06-branching-logic-matrix.md#br-treasure-map-missing) | Treasure objective check | R01-S01 |

## Phase R01: Fast Mandatory Progress (City/Town Sweep)
Goal: Quickly clear low-time requirements while starting mission/event chains.

| step_id | objective_summary | primary_requirement_ids | branch_refs | verification_refs | rejoin_point |
| --- | --- | --- | --- | --- | --- |
| R01-S01 | Start 10-strand plan with overlap-heavy strangers | [REQ-MIS-STRANGER-001](03-requirements-index.md#req-mis-stranger-001) | [BR-STRANGER-LOCKED](06-branching-logic-matrix.md#br-stranger-locked) | Strangers counter | R01-S02 |
| R01-S02 | Clear table games, bath, show, theater in one urban loop | [REQ-MSC-TABLE-001](03-requirements-index.md#req-msc-table-001), [REQ-MSC-BATH-001](03-requirements-index.md#req-msc-bath-001), [REQ-MSC-SHOW-001](03-requirements-index.md#req-msc-show-001), [REQ-MSC-THEATER-001](03-requirements-index.md#req-msc-theater-001) | [BR-MISC-TRACKER-DESYNC](06-branching-logic-matrix.md#br-misc-tracker-desync) | Misc tracker checks | R01-S03 |
| R01-S03 | Finish 5 bounty missions from closest sheriff sequence | [REQ-MIS-BOUNTY-001](03-requirements-index.md#req-mis-bounty-001) | [BR-BOUNTY-NOT-SPAWNING](06-branching-logic-matrix.md#br-bounty-not-spawning) | Bounties 5/5 | R01-S04 |
| R01-S04 | Trigger 1 ambush and passively farm chance encounters | [REQ-MIS-AMBUSH-001](03-requirements-index.md#req-mis-ambush-001), [REQ-MIS-CHANCE-001](03-requirements-index.md#req-mis-chance-001) | [BR-AMBUSH-NOT-TRIGGERING](06-branching-logic-matrix.md#br-ambush-not-triggering), [BR-ENCOUNTER-STALLED](06-branching-logic-matrix.md#br-encounter-stalled) | Bushwhacked + encounter count | R01-S05 |
| R01-S05 | Clear remaining gang hideouts (including New Austin pair if available) | [REQ-MIS-HIDEOUT-001](03-requirements-index.md#req-mis-hideout-001) | [BR-HIDEOUT-INACTIVE](06-branching-logic-matrix.md#br-hideout-inactive) | Hideouts 6/6 | R02-S01 |

## Phase R02: Long-Tail Collectible Backbone
Goal: Start all major collectible chains that can stall late if postponed.

| step_id | objective_summary | primary_requirement_ids | branch_refs | verification_refs | rejoin_point |
| --- | --- | --- | --- | --- | --- |
| R02-S01 | Complete one POI and establish checklist discipline | [REQ-COL-POI-001](03-requirements-index.md#req-col-poi-001) | [BR-MISC-TRACKER-DESYNC](06-branching-logic-matrix.md#br-misc-tracker-desync) | POI check | R02-S02 |
| R02-S02 | Complete cigarette card set using money-fast method | [REQ-COL-CIGCARD-001](03-requirements-index.md#req-col-cigcard-001) | [BR-CARD-SET-INCOMPLETE](06-branching-logic-matrix.md#br-card-set-incomplete) | Cards check | R02-S03 |
| R02-S03 | Run rock carvings and dreamcatchers by geography | [REQ-COL-ROCK-001](03-requirements-index.md#req-col-rock-001), [REQ-COL-DREAM-001](03-requirements-index.md#req-col-dream-001) | [BR-ROCK-CARVING-MISCOUNT](06-branching-logic-matrix.md#br-rock-carving-miscount), [BR-DREAMCATCHER-MISCOUNT](06-branching-logic-matrix.md#br-dreamcatcher-miscount) | Rock + Dream trackers | R02-S04 |
| R02-S04 | Run dinosaur bones (non-New-Austin first) | [REQ-COL-DINOBONE-001](03-requirements-index.md#req-col-dinobone-001) | [BR-DINO-NEW-AUSTIN-LOCKED](06-branching-logic-matrix.md#br-dino-new-austin-locked) | Bone count progression | R02-S05 |
| R02-S05 | Start and push exotics while in Bayou/Lemoyne route | [REQ-COL-EXOTIC-001](03-requirements-index.md#req-col-exotic-001) | [BR-EXOTIC-SPAWN-DRY](06-branching-logic-matrix.md#br-exotic-spawn-dry) | Exotics request completion states | R02-S06 |
| R02-S06 | Start hunting requests and complete first four poster rounds | [REQ-COL-HUNTREQ-001](03-requirements-index.md#req-col-huntreq-001) | [BR-HUNT-REQUEST-SPOILAGE](06-branching-logic-matrix.md#br-hunt-request-spoilage) | Poster chain progress | R03-S01 |

## Phase R03: Compendium + Challenge Parallel Sweep
Goal: Build compendium and challenge progress together to avoid separate grinds.

| step_id | objective_summary | primary_requirement_ids | branch_refs | verification_refs | rejoin_point |
| --- | --- | --- | --- | --- | --- |
| R03-S01 | Push all 9 challenge trees in parallel to rank checkpoints | [REQ-PLY-CHALLENGE-001](03-requirements-index.md#req-ply-challenge-001) | [BR-CHALLENGE-HARDBLOCK](06-branching-logic-matrix.md#br-challenge-hardblock) | Challenge tree progress grid | R03-S02 |
| R03-S02 | Farm compendium animals/plants/horse breeds during challenge travel | [REQ-COM-ANIMAL-001](03-requirements-index.md#req-com-animal-001), [REQ-COM-PLANT-001](03-requirements-index.md#req-com-plant-001), [REQ-COM-HORSE-001](03-requirements-index.md#req-com-horse-001) | [BR-COMPENDIUM-NOT-COUNTING](06-branching-logic-matrix.md#br-compendium-not-counting) | Compendium counters | R03-S03 |
| R03-S03 | Complete fish compendium and legendary fish chain in tandem | [REQ-COM-FISH-001](03-requirements-index.md#req-com-fish-001), [REQ-COL-LEGFISH-001](03-requirements-index.md#req-col-legfish-001) | [BR-FISH-BAIT-LOADOUT](06-branching-logic-matrix.md#br-fish-bait-loadout), [BR-COMPENDIUM-NOT-COUNTING](06-branching-logic-matrix.md#br-compendium-not-counting) | Fish + legendary fish checks | R03-S04 |
| R03-S04 | Complete weapon/equipment compendium objectives | [REQ-COM-WEAPON-001](03-requirements-index.md#req-com-weapon-001), [REQ-COM-EQUIP-001](03-requirements-index.md#req-com-equip-001), [REQ-COM-GANG-001](03-requirements-index.md#req-com-gang-001) | [BR-COMPENDIUM-NOT-COUNTING](06-branching-logic-matrix.md#br-compendium-not-counting) | Weapon/equipment/gang checks | R03-S05 |
| R03-S05 | Complete robbery types, recipe crafting, shacks, ranters | [REQ-MSC-ROBBERY-001](03-requirements-index.md#req-msc-robbery-001), [REQ-MSC-RECIPE-001](03-requirements-index.md#req-msc-recipe-001), [REQ-MSC-SHACK-001](03-requirements-index.md#req-msc-shack-001), [REQ-MSC-RANTER-001](03-requirements-index.md#req-msc-ranter-001) | [BR-ROBBERY-COUNT-FAILED](06-branching-logic-matrix.md#br-robbery-count-failed), [BR-MISC-TRACKER-DESYNC](06-branching-logic-matrix.md#br-misc-tracker-desync) | Misc tracker status | R03-S06 |
| R03-S06 | Complete 5 legendary animals and stabilize horse/core progress | [REQ-MSC-LEGANIMAL-001](03-requirements-index.md#req-msc-leganimal-001), [REQ-PLY-BOND-001](03-requirements-index.md#req-ply-bond-001), [REQ-PLY-CORE-001](03-requirements-index.md#req-ply-core-001) | [BR-HORSE-BOND-RESET](06-branching-logic-matrix.md#br-horse-bond-reset), [BR-CORE-CAP-LOCKED](06-branching-logic-matrix.md#br-core-cap-locked) | Player + misc checks | R04-S01 |

## Phase R04: Epilogue/New Austin Cleanup
Goal: Close all epilogue-gated leftovers.

| step_id | objective_summary | primary_requirement_ids | branch_refs | verification_refs | rejoin_point |
| --- | --- | --- | --- | --- | --- |
| R04-S01 | Finish New Austin portions of bones/fish/challenges if pending | [REQ-COL-DINOBONE-001](03-requirements-index.md#req-col-dinobone-001), [REQ-COL-LEGFISH-001](03-requirements-index.md#req-col-legfish-001), [REQ-PLY-CHALLENGE-001](03-requirements-index.md#req-ply-challenge-001) | [BR-DINO-NEW-AUSTIN-LOCKED](06-branching-logic-matrix.md#br-dino-new-austin-locked), [BR-CHALLENGE-HARDBLOCK](06-branching-logic-matrix.md#br-challenge-hardblock) | Remaining objective list | R04-S02 |
| R04-S02 | Finish final hunting request and grave sweep | [REQ-COL-HUNTREQ-001](03-requirements-index.md#req-col-huntreq-001), [REQ-COL-GRAVES-001](03-requirements-index.md#req-col-graves-001) | [BR-HUNT-REQUEST-SPOILAGE](06-branching-logic-matrix.md#br-hunt-request-spoilage), [BR-GRAVE-NOT-ACTIVE](06-branching-logic-matrix.md#br-grave-not-active) | Hunt requests + graves checks | R05-S01 |

## Phase R05: Final Verification and Closeout
Goal: Validate every counter and resolve desyncs.

| step_id | objective_summary | primary_requirement_ids | branch_refs | verification_refs | rejoin_point |
| --- | --- | --- | --- | --- | --- |
| R05-S01 | Run full in-game completion audit against requirement index | All 35 requirement IDs from `docs/03-requirements-index.md` | All unresolved branch IDs in `docs/06-branching-logic-matrix.md` | `Progress > Total Completion` all boxes checked | R05-S02 |
| R05-S02 | Resolve any desyncs and re-run audit until 100% reads complete | Pending requirement IDs only | Targeted branch by failure type | Final 100% confirmation | END |

## Recommended Session Cadence
1. Start each session with one route step, one fallback branch, one verification target.
2. End each session by updating checked items in the web checklist and noting unresolved branches.
3. Never advance phase with unresolved critical blockers from prior phase.

## Route Integrity Rules
1. If a step changes, update linked requirement IDs and branch IDs in the same commit.
2. Do not mark route phase complete without in-game verification evidence.
3. If requirement logic changes in `docs/03-requirements-index.md`, revisit this route order for dependency impact.
