# Branching Logic Matrix

## Purpose
This file defines fallback logic when the route or tracker state diverges from expectations.

## How To Use
1. Identify failed requirement or stalled route step.
2. Match it to one branch ID below.
3. Execute branch recovery steps.
4. Rejoin at the listed route step.

## Branch Schema
Each branch includes:
1. `branch_id`
2. `trigger_condition`
3. `how_to_detect_condition`
4. `branch_steps`
5. `branch_risks`
6. `branch_recovery`
7. `source_refs`

### BR-STORY-STATE-DESYNC
1. `branch_id`: BR-STORY-STATE-DESYNC
2. `trigger_condition`: Story tracker and assumption of post-story state do not match.
3. `how_to_detect_condition`: `REQ-MIS-STORY-001` verification fails.
4. `branch_steps`:
   1. Open story progression menu and isolate missing chapter mission chain.
   2. Complete missing story chain before side-content deep work.
5. `branch_risks`: Side-content chains stay locked and route order breaks.
6. `branch_recovery`: Rejoin at `R00-S02` after story requirement verifies.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-STRANGER-LOCKED
1. `branch_id`: BR-STRANGER-LOCKED
2. `trigger_condition`: Selected stranger strand marker not available.
3. `how_to_detect_condition`: Marker missing despite expected availability.
4. `branch_steps`:
   1. Check chapter/prerequisite gate for that strand.
   2. Sleep 24-48h and revisit spawn location.
   3. Swap to another qualifying strand meanwhile.
5. `branch_risks`: Dead time waiting for one chain while others are available.
6. `branch_recovery`: Rejoin at `R01-S01` once 10-strand plan remains on pace.
7. `source_refs`: SRC-T2-REDDEADWIKI-STRANGERS; SRC-T2-GTABASE-100

### BR-BOUNTY-NOT-SPAWNING
1. `branch_id`: BR-BOUNTY-NOT-SPAWNING
2. `trigger_condition`: Target bounty poster is unavailable.
3. `how_to_detect_condition`: Sheriff board has no eligible poster in expected town.
4. `branch_steps`:
   1. Move to next sheriff town and complete available poster.
   2. Return later after time reset.
5. `branch_risks`: Losing route momentum on one blocked office.
6. `branch_recovery`: Rejoin at `R01-S03` after bounties count reaches 5.
7. `source_refs`: SRC-T2-POWERPYX-BOUNTIES; SRC-T1-INGAME-PROGRESS

### BR-ENCOUNTER-STALLED
1. `branch_id`: BR-ENCOUNTER-STALLED
2. `trigger_condition`: Chance encounter count plateaus.
3. `how_to_detect_condition`: Encounter counter unchanged after long travel segment.
4. `branch_steps`:
   1. Switch region and travel at dawn/dusk/night transitions.
   2. Reduce fast travel usage for next session loop.
5. `branch_risks`: Late-game forced random-event grind.
6. `branch_recovery`: Rejoin at `R01-S04` once counter advances again.
7. `source_refs`: SRC-T2-GTABASE-100; SRC-T1-INGAME-PROGRESS

### BR-AMBUSH-NOT-TRIGGERING
1. `branch_id`: BR-AMBUSH-NOT-TRIGGERING
2. `trigger_condition`: No ambush event triggered in target region.
3. `how_to_detect_condition`: Bushwhacked objective remains unchecked after multiple loops.
4. `branch_steps`:
   1. Rotate among Lemoyne, Roanoke, and Tall Trees roads.
   2. Sleep/reset world events and retry.
5. `branch_risks`: Objective delays route transition.
6. `branch_recovery`: Rejoin at `R01-S05` once bushwhacked check completes.
7. `source_refs`: SRC-T2-POWERPYX-100; SRC-T1-INGAME-PROGRESS

### BR-HIDEOUT-INACTIVE
1. `branch_id`: BR-HIDEOUT-INACTIVE
2. `trigger_condition`: Required hideout is not populated.
3. `how_to_detect_condition`: No active enemy presence at required hideout.
4. `branch_steps`:
   1. Leave region and sleep 24h.
   2. Re-enter and clear full wave.
5. `branch_risks`: Final hideout count stuck below 6.
6. `branch_recovery`: Rejoin at `R01-S05` after hideouts count updates.
7. `source_refs`: SRC-T2-POWERPYX-GANG-HIDEOUTS; SRC-T1-INGAME-PROGRESS

### BR-CARD-SET-INCOMPLETE
1. `branch_id`: BR-CARD-SET-INCOMPLETE
2. `trigger_condition`: Large card inventory but no complete set.
3. `how_to_detect_condition`: Collection menu shows missing single cards across multiple sets.
4. `branch_steps`:
   1. Pick one target set.
   2. Farm premium cigarettes until target set completes.
   3. Mail immediately.
5. `branch_risks`: Wasted cash/time with unfocused duplicates.
6. `branch_recovery`: Rejoin at `R02-S03`.
7. `source_refs`: SRC-T2-GTABASE-100; SRC-T1-INGAME-PROGRESS

### BR-DINO-NEW-AUSTIN-LOCKED
1. `branch_id`: BR-DINO-NEW-AUSTIN-LOCKED
2. `trigger_condition`: Bone checklist stalls before full 30 due New Austin entries.
3. `how_to_detect_condition`: Bone count stuck at pre-epilogue ceiling.
4. `branch_steps`:
   1. Defer final bone loop to New Austin phase.
   2. Continue other collectibles.
5. `branch_risks`: Wasted routing against inaccessible map segment.
6. `branch_recovery`: Rejoin at `R04-S01` for final bone sweep.
7. `source_refs`: SRC-T2-GTABASE-100; SRC-T1-INGAME-PROGRESS

### BR-FISH-BAIT-LOADOUT
1. `branch_id`: BR-FISH-BAIT-LOADOUT
2. `trigger_condition`: Legendary or compendium fish not biting.
3. `how_to_detect_condition`: Multiple attempts with wrong lure/water-type pairing.
4. `branch_steps`:
   1. Verify special lure type for river/lake/swamp.
   2. Adjust time/weather and retry.
5. `branch_risks`: False assumption that fish is bugged.
6. `branch_recovery`: Rejoin at `R03-S03` once fish count resumes.
7. `source_refs`: SRC-T2-GTABASE-100; SRC-T1-INGAME-PROGRESS

### BR-EXOTIC-SPAWN-DRY
1. `branch_id`: BR-EXOTIC-SPAWN-DRY
2. `trigger_condition`: Required birds/orchids stop appearing at expected pace.
3. `how_to_detect_condition`: Repeated loops produce no required quest items.
4. `branch_steps`:
   1. Leave area and sleep 24h.
   2. Re-enter through alternate direction.
   3. Rotate to another exotics sub-requirement temporarily.
5. `branch_risks`: Burnout from hard farming one item.
6. `branch_recovery`: Rejoin at `R02-S06` after request batch is complete.
7. `source_refs`: SRC-T2-RDR2ORG-EXOTICS; SRC-T1-INGAME-PROGRESS

### BR-ROCK-CARVING-MISCOUNT
1. `branch_id`: BR-ROCK-CARVING-MISCOUNT
2. `trigger_condition`: Visited carving sites do not match quest count.
3. `how_to_detect_condition`: Checklist says 10, quest log says less.
4. `branch_steps`:
   1. Revisit each marked carving and force inspect interaction.
   2. Update checklist only after on-screen confirmation.
5. `branch_risks`: Late-game search for one unknown missed carving.
6. `branch_recovery`: Rejoin at `R02-S04`.
7. `source_refs`: SRC-T2-GTABASE-100; SRC-T1-INGAME-PROGRESS

### BR-HUNT-REQUEST-SPOILAGE
1. `branch_id`: BR-HUNT-REQUEST-SPOILAGE
2. `trigger_condition`: Perfect carcass set invalidated or incomplete.
3. `how_to_detect_condition`: Mail option unavailable or request not accepted.
4. `branch_steps`:
   1. Re-hunt only missing species from current poster.
   2. Mail full set together.
5. `branch_risks`: Repeating whole request set unnecessarily.
6. `branch_recovery`: Rejoin at `R03-S01` or `R04-S02` depending phase.
7. `source_refs`: SRC-T2-GTABASE-HUNTREQ; SRC-T2-REDDEADWIKI-HUNTREQ

### BR-TREASURE-MAP-MISSING
1. `branch_id`: BR-TREASURE-MAP-MISSING
2. `trigger_condition`: Intended treasure chain cannot start due map not acquired.
3. `how_to_detect_condition`: Starting NPC missing or map absent from satchel.
4. `branch_steps`:
   1. Acquire alternative chain map.
   2. Complete one full chain regardless of route preference.
5. `branch_risks`: Over-dependence on one chain variant.
6. `branch_recovery`: Rejoin at `R01-S01` once treasure objective is checked.
7. `source_refs`: SRC-T2-GTABASE-100

### BR-DREAMCATCHER-MISCOUNT
1. `branch_id`: BR-DREAMCATCHER-MISCOUNT
2. `trigger_condition`: Expected dreamcatcher total does not match tracker.
3. `how_to_detect_condition`: Manual checklist 20/20 but objective unchecked.
4. `branch_steps`:
   1. Revisit suspected skipped-tree sites.
   2. Confirm interact trigger at each revisit.
5. `branch_risks`: Last-item uncertainty causing major delay.
6. `branch_recovery`: Rejoin at `R02-S04` after objective checks.
7. `source_refs`: SRC-T2-GTABASE-100; SRC-T1-INGAME-PROGRESS

### BR-GRAVE-NOT-ACTIVE
1. `branch_id`: BR-GRAVE-NOT-ACTIVE
2. `trigger_condition`: Grave interaction does not register.
3. `how_to_detect_condition`: Grave marker present but no count increase.
4. `branch_steps`:
   1. Re-approach marker and interact from correct side.
   2. Leave and return if interaction fails.
5. `branch_risks`: Endless loop from unconfirmed interact trigger.
6. `branch_recovery`: Rejoin at `R04-S02`.
7. `source_refs`: SRC-T2-POWERPYX-100; SRC-T1-INGAME-PROGRESS

### BR-COMPENDIUM-NOT-COUNTING
1. `branch_id`: BR-COMPENDIUM-NOT-COUNTING
2. `trigger_condition`: Activity performed but compendium counter unchanged.
3. `how_to_detect_condition`: Count remains static after expected valid action.
4. `branch_steps`:
   1. Confirm specific requirement asks for `discovered/studied/used`, not merely killed/owned.
   2. Repeat action with explicit study/use trigger.
5. `branch_risks`: Large hidden deficit discovered at final verification.
6. `branch_recovery`: Rejoin at current compendium step after confirmed increment.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-CORE-CAP-LOCKED
1. `branch_id`: BR-CORE-CAP-LOCKED
2. `trigger_condition`: Attribute bars stall below max.
3. `how_to_detect_condition`: XP progresses slowly but total completion core objective unchecked.
4. `branch_steps`:
   1. Complete missing challenge sets.
   2. Buy reinforced challenge equipment from Trapper.
5. `branch_risks`: Late-game misunderstanding of max-cap dependency.
6. `branch_recovery`: Rejoin at `R03-S06` after objective updates.
7. `source_refs`: SRC-T2-REDDEADWIKI-CHALLENGES; SRC-T1-INGAME-PROGRESS

### BR-HORSE-BOND-RESET
1. `branch_id`: BR-HORSE-BOND-RESET
2. `trigger_condition`: Target horse dies or bond progress effectively reset.
3. `how_to_detect_condition`: Bond level drops or active horse changed unexpectedly.
4. `branch_steps`:
   1. Stabilize with one durable horse.
   2. Run feed/brush/calm travel loop until level 4.
5. `branch_risks`: Repeated horse swaps prevent max bond.
6. `branch_recovery`: Rejoin at `R03-S06`.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-CHALLENGE-HARDBLOCK
1. `branch_id`: BR-CHALLENGE-HARDBLOCK
2. `trigger_condition`: One challenge rank repeatedly fails and stalls entire 90 challenge progress.
3. `how_to_detect_condition`: >30 minutes of no progress on one rank.
4. `branch_steps`:
   1. Switch to another challenge category.
   2. Return with better loadout/spawn setup.
   3. Save before high-reset attempts.
5. `branch_risks`: Burnout and route collapse from single-rank tunnel vision.
6. `branch_recovery`: Rejoin at `R03-S01`.
7. `source_refs`: SRC-T2-REDDEADWIKI-CHALLENGES

### BR-MISC-TRACKER-DESYNC
1. `branch_id`: BR-MISC-TRACKER-DESYNC
2. `trigger_condition`: One-off misc task appears done but tracker remains unchecked.
3. `how_to_detect_condition`: No objective increment after action.
4. `branch_steps`:
   1. Repeat interaction fully (enter/play/watch/complete cycle).
   2. Ensure activity meets required category, not a similar variant.
5. `branch_risks`: Multiple small misc items left unresolved late.
6. `branch_recovery`: Rejoin current misc step once check appears.
7. `source_refs`: SRC-T1-INGAME-PROGRESS

### BR-ROBBERY-COUNT-FAILED
1. `branch_id`: BR-ROBBERY-COUNT-FAILED
2. `trigger_condition`: Robbery objective count fails to register all four types.
3. `how_to_detect_condition`: Repeated robberies but one type remains unfilled.
4. `branch_steps`:
   1. Identify missing robbery class from progress tracker.
   2. Execute that exact class explicitly.
5. `branch_risks`: Repeating wrong class and wasting sessions.
6. `branch_recovery`: Rejoin at `R03-S05` once all four categories are checked.
7. `source_refs`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100

## Branch Priority Order
1. Story-state and map-access blockers.
2. Challenge hardblocks and long-tail collectibles.
3. Compendium counting desyncs.
4. One-off misc tracker mismatches.

## Final Verification Rule
Before closing the run, any open branch with impact on unchecked total completion boxes must be resolved or explicitly mapped to a reproducible follow-up step.
