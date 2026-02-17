# Requirements Index (Canonical Deep-Dive Layer)

## Purpose
This file is the canonical execution reference for every in-game requirement needed for Story Mode 100% completion in Red Dead Redemption 2.

Design intent:
1. Every requirement is executable from this page without needing to infer missing steps.
2. Every requirement includes prerequisites, branch handling, recovery routes, and verification checks.
3. Every requirement maps to route phases in `docs/02-master-route.md`.

## Reader Assumptions
1. Main story is already completed.
2. Reader is comfortable with controls, map navigation, combat, hunting, and basic economy loops.
3. Reader wants completion-grade detail and explicit edge-case handling.

## Confidence Labels
1. `High`: directly confirmed in-game and corroborated by Tier 1/2 sources.
2. `Medium`: strongly corroborated, but some route optimization notes depend on practical execution variance.
3. `Low`: known edge cases or unresolved source disagreement.

## Requirement Coverage Map

| Category | Requirement Count |
| --- | --- |
| Missions and Events | 6 |
| Collectibles | 10 |
| Compendium | 7 |
| Player | 3 |
| Miscellaneous | 9 |
| Total | 35 |

## Missions and Events

### REQ-MIS-STORY-001
1. `requirement_id`: REQ-MIS-STORY-001
2. `requirement_name`: Complete Story Missions Through `American Venom`
3. `category`: Missions and Events
4. `completion_rule_exact`: Finish all required story missions to clear the in-game Story Mission completion requirement (including Epilogue finale).
5. `best_route_phase`: R00
6. `prerequisites`: None if this project starts post-story; otherwise complete all chapters and epilogues.
7. `state_detection_checklist`:
   1. `Progress > Story` shows main arc complete.
   2. Mission list reaches `American Venom` completion state.
   3. `Progress > Total Completion > Missions` is checked.
8. `recommended_loadout_setup`:
   1. Keep one permanent post-story save slot for completion branch safety.
   2. Keep a secondary save before long challenge pushes.
9. `start_location_access`: Any location; verification is menu-driven.
10. `step_by_step_execution`:
   1. Open `Progress > Story` and confirm all chapter mission chains resolved.
   2. Confirm epilogue end-state mission is completed.
   3. If story is incomplete, prioritize story completion before deep collectibles because several requirements (graves, New Austin access, final hunting request) depend on post-story access.
   4. After confirmation, lock this requirement and continue to side-content phases.
11. `branch_scenarios`: BR-STORY-STATE-DESYNC
12. `subitems`:
   1. Chapter 1: Outlaws from the West; Enter, Pursued by a Memory; The Aftermath of Genesis; Old Friends; Who the Hell is Leviticus Cornwall?; Eastward Bound.
   2. Chapter 2 core path ends at `A Strange Kindness`.
   3. Chapter 3 core path ends at `The Battle of Shady Belle`.
   4. Chapter 4 core path ends at `Banking, the Old American Art`.
   5. Chapter 5 core path includes Guarma arc and return.
   6. Chapter 6 core path ends at `Red Dead Redemption`.
   7. Epilogue Part I and Part II conclude at `American Venom`.
   8. Optional honor missions are not required for Story 100 completion, but may still matter for trophy-only goals.
13. `failure_modes`:
   1. Assuming trophy-missable mission rules apply to Story 100.
   2. Forgetting to verify epilogue completion in tracker.
14. `recovery_paths`:
   1. Reopen story save and complete missing mission chains.
   2. Recheck menu after final mission completion and hard-save.
15. `optimization_tips`:
   1. Lock story completion first to eliminate nearly all progression gates.
   2. Do not mix mission replay with live-save verification assumptions.
16. `gold_considerations_if_relevant`:
   1. Gold medal completion is not required for Story 100.
   2. If you pursue gold anyway, track in `docs/04-gold-medal-methodology.md` without altering this requirement status.
17. `verification_check`: `Missions` objective in Total Completion is checked.
18. `reward_progress_impact`: Unlocks full map and late requirements.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-MIS-STRANGER-001
1. `requirement_id`: REQ-MIS-STRANGER-001
2. `requirement_name`: Complete Any 10 Stranger Mission Strands
3. `category`: Missions and Events
4. `completion_rule_exact`: Complete 10 full stranger mission strands (not just first encounters).
5. `best_route_phase`: R01
6. `prerequisites`: Story chapter gates for specific strands; some strands require Chapter 4+ or Epilogue.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Strangers` count reaches 10.
   2. Journal shows each selected strand fully resolved.
8. `recommended_loadout_setup`:
   1. Carry mixed loadout for travel/combat/collecting.
   2. Keep hunting and fishing tools available because several efficient strands overlap collectibles.
9. `start_location_access`: Valentine, Flatneck, Saint Denis, and Bayou regions are primary stranger hubs.
10. `step_by_step_execution`:
   1. Select 10 strands with high overlap value for other requirements.
   2. Prioritize these route-efficient strands first:
      1. `A Test of Faith` (Dinosaur Bones)
      2. `A Fisher of Fish` (Legendary Fish)
      3. `Geology for Beginners` (Rock Carvings)
      4. `Smoking and Other Hobbies` (Cigarette Cards)
      5. `A Better World, A New Friend` (Hunting Requests)
      6. `Duchesses and Other Animals` (Exotics)
      7. `Arcadia for Amateurs`
      8. `The Noblest of Men, and a Woman`
      9. `The Veteran`
      10. `The Artist's Way` or `He's British, Of Course`
   3. Complete each strand fully before counting it as done in your tracker.
   4. Use sleep/save-reload if a multi-part strand delays the next step.
11. `branch_scenarios`: BR-STRANGER-LOCKED
12. `subitems`:
   1. Full RDR2 stranger strand list: The Noblest of Men, and a Woman; The Smell of the Grease Paint; All That Glitters; American Dreams; Arcadia for Amateurs; A Better World, A New Friend; A Fine Night For It; A Fisher of Fish; A Test of Faith; Fundraiser; Geology for Beginners; Smoking and other Hobbies; To the Ends of the Earth; He's British, of Course; The Iniquities of History; No Good Deed; Oh, Brother; A Bright Bouncing Boy; The Mercies of Knowledge; The Artist's Way; Duchesses and Other Animals; Idealism and Pragmatism for Beginners; Help a Brother Out; Brothers and Sisters, One and All; The Ties That Bind Us; The Wisdom of the Elders; The Widow of Willard's Rest; The Veteran; Of Men and Angels; The American Inferno, Burnt Out.
13. `failure_modes`:
   1. Counting partial strands as complete.
   2. Losing track of delayed next-part spawn windows.
14. `recovery_paths`:
   1. Reopen journal and filter active stranger chains.
   2. Sleep 48 in-game hours and revisit chain start markers.
15. `optimization_tips`:
   1. Choose strands that are already required by collectibles.
   2. Keep Saint Denis chains grouped to reduce travel.
16. `gold_considerations_if_relevant`: Not directly relevant.
17. `verification_check`: Stranger counter in Total Completion reaches 10 and box is checked.
18. `reward_progress_impact`: High overlap with mandatory collectible requirements.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-REDDEADWIKI-STRANGERS
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-MIS-BOUNTY-001
1. `requirement_id`: REQ-MIS-BOUNTY-001
2. `requirement_name`: Complete 5 Sheriff Bounties
3. `category`: Missions and Events
4. `completion_rule_exact`: Finish any 5 sheriff bounty poster missions.
5. `best_route_phase`: R01
6. `prerequisites`: Access to sheriff offices with bounty posters; some targets unlock later.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Bounties` shows 5/5.
   2. Completed posters no longer active in respective towns.
8. `recommended_loadout_setup`:
   1. Lasso, horse reviver, shotgun/repeater, and stamina tonics.
   2. Carry dead-eye tonics for multi-target captures.
9. `start_location_access`: Sheriff offices in Valentine, Rhodes, Saint Denis, Strawberry, Blackwater, Tumbleweed.
10. `step_by_step_execution`:
   1. Start with early and straightforward posters:
      1. Valentine (Benedict Allbright)
      2. Valentine (Ellie Anne Swan)
      3. Strawberry (Joshua Brown)
      4. Rhodes (Mark Johnson)
      5. Saint Denis (Lindsey Wofford)
   2. Prioritize alive captures where practical for cleaner mission flow and better payout.
   3. Ignore optional PC-only posters unless naturally encountered.
11. `branch_scenarios`: BR-BOUNTY-NOT-SPAWNING
12. `subitems`:
   1. Town poster hubs: Valentine, Rhodes, Strawberry, Saint Denis, Blackwater, Tumbleweed.
   2. Commonly available targets: Benedict Allbright, Ellie Anne Swan, Joshua Brown, Mark Johnson, Robbie Laidlaw, Lindsey Wofford.
   3. Epilogue options: Anthony Foreman, Elias Green, Otis Skinner, Joaquin Arroyo, Esteban Cortez.
13. `failure_modes`:
   1. Waiting for a locked poster without chapter progression.
   2. Killing required capture target in edge-case mission scripts.
14. `recovery_paths`:
   1. Sleep and reload town cell.
   2. Move to another sheriff office and clear available poster there.
15. `optimization_tips`:
   1. Combine bounty runs with nearby collectibles and compendium studies.
   2. Use cinematic ride for long return trips after hogtie.
16. `gold_considerations_if_relevant`: Not directly relevant.
17. `verification_check`: Bounty requirement box checked in Total Completion.
18. `reward_progress_impact`: Required mission-and-events progress gate.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-POWERPYX-BOUNTIES; SRC-T2-GTABASE-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-MIS-CHANCE-001
1. `requirement_id`: REQ-MIS-CHANCE-001
2. `requirement_name`: Complete 25 Chance Encounters
3. `category`: Missions and Events
4. `completion_rule_exact`: Resolve 25 random chance encounters.
5. `best_route_phase`: R01
6. `prerequisites`: Free-roam travel across populated roads and wilderness routes.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Chance Encounters` reaches 25.
   2. Encounter events are completed (help, intervene, or resolve through direct interaction).
8. `recommended_loadout_setup`:
   1. Fast horse and general combat loadout.
   2. At least one spare horse stimulant.
9. `start_location_access`: Roads around Valentine, Rhodes, Saint Denis, and Roanoke are high-frequency.
10. `step_by_step_execution`:
   1. Rotate through high-traffic regions during morning/evening cycles.
   2. Engage every white-dot event seen on minimap.
   3. Avoid stagecoach/train fast-traveling for long stretches while farming encounter count.
   4. Keep this requirement passively progressing during every other category run.
11. `branch_scenarios`: BR-ENCOUNTER-STALLED
12. `subitems`:
   1. Prioritize mixed routes: Valentine loop, Rhodes-Bolger road, Saint Denis outskirts, Bayou roads, and Annesburg routes.
   2. Accept that exact encounter composition is RNG-driven; only count total resolves.
13. `failure_modes`:
   1. Ignoring white-dot markers.
   2. Overusing fast travel and reducing encounter opportunities.
14. `recovery_paths`:
   1. Force encounter farming by riding roads at night/day transitions.
   2. Sleep to reset world event pools.
15. `optimization_tips`:
   1. Stack encounter farming while gathering compendium studies.
   2. Maintain moderate wanted level avoidance to keep random events spawning cleanly.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Chance Encounters requirement box checked.
18. `reward_progress_impact`: Mandatory missions-and-events objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-MIS-AMBUSH-001
1. `requirement_id`: REQ-MIS-AMBUSH-001
2. `requirement_name`: Survive 1 Gang Ambush (Bushwhacked)
3. `category`: Missions and Events
4. `completion_rule_exact`: Trigger and survive one gang ambush event.
5. `best_route_phase`: R01
6. `prerequisites`: Free-roam traversal where gang ambush events can spawn.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Bushwhacked` checked.
   2. Event resolves after ambush encounter ends.
8. `recommended_loadout_setup`:
   1. Repeater or shotgun ready while riding.
   2. Horse health and player health tonics.
9. `start_location_access`: Roads outside Rhodes, Roanoke, and Tall Trees frequently produce ambushes.
10. `step_by_step_execution`:
   1. Ride between Rhodes and Saint Denis outskirts, and through Roanoke roads at dusk/night.
   2. When ambush triggers, survive encounter by fighting or escaping.
   3. Confirm tracker update before leaving region.
11. `branch_scenarios`: BR-AMBUSH-NOT-TRIGGERING
12. `subitems`:
   1. Likely ambushers by region: Lemoyne Raiders (Lemoyne), Murfree Brood (Roanoke), Skinners (Tall Trees epilogue), Del Lobos (New Austin).
13. `failure_modes`:
   1. Dying during ambush.
   2. Assuming any random gunfight counts as ambush.
14. `recovery_paths`:
   1. Continue roaming ambush-prone roads and re-trigger event.
   2. Sleep and revisit region to refresh encounter pool.
15. `optimization_tips`:
   1. Combine ambush hunting with chance encounter farming.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Bushwhacked checkbox is marked complete.
18. `reward_progress_impact`: Required for Missions and Events completion block.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-MIS-HIDEOUT-001
1. `requirement_id`: REQ-MIS-HIDEOUT-001
2. `requirement_name`: Clear 6 Gang Hideouts
3. `category`: Missions and Events
4. `completion_rule_exact`: Clear all six required gang hideouts tracked by Total Completion.
5. `best_route_phase`: R01
6. `prerequisites`: Story progression for four automatic hideouts; Epilogue access for final New Austin hideouts.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Gang Hideouts` reaches 6/6.
8. `recommended_loadout_setup`:
   1. Rifle/repeater, shotgun, dead-eye tonics.
   2. Horse reviver and health tonics.
9. `start_location_access`: Six Point Cabin, Shady Belle, Beaver Hollow, Hanging Dog Ranch, Thieves' Landing, Fort Mercer.
10. `step_by_step_execution`:
   1. Confirm first four are already cleared via story.
   2. Visit New Austin in Epilogue and clear Thieves' Landing.
   3. Clear Fort Mercer and loot area to ensure full enemy wipe registration.
11. `branch_scenarios`: BR-HIDEOUT-INACTIVE
12. `subitems`:
   1. Story-cleared hideouts: Six Point Cabin, Shady Belle, Beaver Hollow, Hanging Dog Ranch.
   2. Epilogue hideouts: Thieves' Landing, Fort Mercer.
13. `failure_modes`:
   1. Leaving hideout before all hostiles are eliminated.
   2. Confusing bonus/special hideouts with required six.
14. `recovery_paths`:
   1. Leave area, sleep, and revisit until hideout repopulates.
   2. Re-clear with full wipe.
15. `optimization_tips`:
   1. Pair New Austin hideouts with late collectibles and horse/challenge cleanup.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: `Gang Hideouts` tracker box checked 6/6.
18. `reward_progress_impact`: Required mission-and-events completion gate.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-POWERPYX-GANG-HIDEOUTS; SRC-T2-GTABASE-100; SRC-T2-REDDEADWIKI-HIDEOUTS
20. `confidence`: High
21. `last_verified`: 2026-02-17

## Collectibles

### REQ-COL-POI-001
1. `requirement_id`: REQ-COL-POI-001
2. `requirement_name`: Discover 1 Point of Interest
3. `category`: Collectibles
4. `completion_rule_exact`: Inspect one valid Point of Interest so it records in journal and completion tracker.
5. `best_route_phase`: R01
6. `prerequisites`: None.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Points of Interest` checked.
8. `recommended_loadout_setup`: None.
9. `start_location_access`: Any known POI location.
10. `step_by_step_execution`:
   1. Use an easy POI close to route flow, such as Tiny Church (Bayou Nwa) or Face in Cliff (Moonstone area).
   2. Approach and inspect until journal entry triggers.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`:
   1. Recommended easy POIs: Tiny Church, Face in Cliff, Strange Statues, Meteor House, Obelisk.
13. `failure_modes`: Visiting location without triggering inspect prompt.
14. `recovery_paths`: Revisit and re-inspect at close range.
15. `optimization_tips`: Complete this immediately during first Lemoyne/New Hanover traversal.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: POI checkbox marked complete.
18. `reward_progress_impact`: Fast collectible requirement completion.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-COL-GRAVES-001
1. `requirement_id`: REQ-COL-GRAVES-001
2. `requirement_name`: Visit 9 Graves
3. `category`: Collectibles
4. `completion_rule_exact`: Pay respects at all nine required graves.
5. `best_route_phase`: R03
6. `prerequisites`: Story completion to make all graves available.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Graves` reaches 9/9.
8. `recommended_loadout_setup`: Fast horse, warm gear for Ambarino graves.
9. `start_location_access`: Available after main story completion.
10. `step_by_step_execution`:
   1. Run a north-to-south route to reduce backtracking.
   2. At each grave, interact with marker and wait for acknowledgement.
   3. Validate count after each cluster.
11. `branch_scenarios`: BR-GRAVE-NOT-ACTIVE
12. `subitems`:
   1. Jenny Kirk (Spider Gorge area, north-west Ambarino).
   2. Davey Callander (Colter churchyard region).
   3. Sean MacGuire (north of Clemens Point).
   4. Kieran Duffy (east of Braithwaite Manor/Bolger side roads).
   5. Hosea Matthews (north of Saint Denis).
   6. Lenny Summers (same burial site cluster as Hosea).
   7. Susan Grimshaw (near Beaver Hollow approach).
   8. Eagle Flies (Donner Falls area).
   9. Arthur Morgan (high ridge grave site in north-east map region).
13. `failure_modes`: Missing interaction prompt at grave marker.
14. `recovery_paths`: Return and interact again until count increments.
15. `optimization_tips`: Do this as one dedicated fast-travel sweep after epilogue.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Graves count 9/9 with checked box.
18. `reward_progress_impact`: Mandatory collectible block.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COL-CIGCARD-001
1. `requirement_id`: REQ-COL-CIGCARD-001
2. `requirement_name`: Complete 1 Cigarette Card Set
3. `category`: Collectibles
4. `completion_rule_exact`: Submit one full cigarette card set through `Smoking and Other Hobbies`.
5. `best_route_phase`: R01
6. `prerequisites`: Start `Smoking and Other Hobbies` stranger chain.
7. `state_detection_checklist`:
   1. `Progress > Total Completion > Cigarette Cards` checked.
   2. Stranger log for Phineas chain advances after mailing one set.
8. `recommended_loadout_setup`: Enough cash to buy cigarette packs rapidly.
9. `start_location_access`: Start mission near Flatneck area and any general store route.
10. `step_by_step_execution`:
   1. Start `Smoking and Other Hobbies`.
   2. Use fast completion method: buy premium cigarettes in bulk, discard packs, repeat until one set completes.
   3. Mail completed set at post office.
11. `branch_scenarios`: BR-CARD-SET-INCOMPLETE
12. `subitems`:
   1. Any one set is valid; full 144-card completion is not required for Story 100.
   2. High-speed method is money-heavy but time-optimal.
13. `failure_modes`:
   1. Collecting cards but not mailing completed set.
   2. Tracking duplicates without set completion view.
14. `recovery_paths`:
   1. Open card collection menu and target missing cards for one set.
   2. Mail set immediately after completion.
15. `optimization_tips`:
   1. Farm cash from treasure gold before doing card spam purchases.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Cigarette card requirement checked in Total Completion.
18. `reward_progress_impact`: Fast collectible requirement with high time efficiency.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-COL-DINOBONE-001
1. `requirement_id`: REQ-COL-DINOBONE-001
2. `requirement_name`: Find 30 Dinosaur Bones (`A Test of Faith`)
3. `category`: Collectibles
4. `completion_rule_exact`: Locate all 30 bones and resolve mission completion for Deborah MacGuiness.
5. `best_route_phase`: R02
6. `prerequisites`: Start `A Test of Faith`; epilogue access required for all New Austin bones.
7. `state_detection_checklist`:
   1. Total Completion bone requirement checked.
   2. Stranger chain progresses to completion state.
8. `recommended_loadout_setup`: Fast horse, long-distance travel supplies, dead-eye for defense.
9. `start_location_access`: Deborah near Heartlands starts chain.
10. `step_by_step_execution`:
   1. Start quest and collect all available non-New-Austin bones first.
   2. Enter New Austin during epilogue to finish final subset.
   3. Mail findings as required and complete final handoff.
11. `branch_scenarios`: BR-DINO-NEW-AUSTIN-LOCKED
12. `subitems`:
   1. Cluster strategy: New Hanover + Ambarino pass, then Lemoyne/West Elizabeth, then New Austin cleanup.
   2. Keep manual checklist because missed single bones are common.
13. `failure_modes`: Forgetting New Austin subset after finishing eastern map.
14. `recovery_paths`: Use map checklist and revisit unconfirmed bone sites.
15. `optimization_tips`: Pair with dreamcatcher and rock carving routes in New Hanover.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Dinosaur Bones completion requirement checked.
18. `reward_progress_impact`: Major collectible gate.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COL-LEGFISH-001
1. `requirement_id`: REQ-COL-LEGFISH-001
2. `requirement_name`: Catch 13 Legendary Fish (`A Fisher of Fish`)
3. `category`: Collectibles
4. `completion_rule_exact`: Catch and mail all 13 required legendary fish.
5. `best_route_phase`: R02
6. `prerequisites`: Start `A Fisher of Fish`; obtain special lures from Lagras bait shop.
7. `state_detection_checklist`:
   1. Legendary fish tracker advances to completion.
   2. Total Completion fish objective checked.
8. `recommended_loadout_setup`: River/lake lure set, weather gear, horse stow capacity for travel supplies.
9. `start_location_access`: Jeremy Gill at Flat Iron Lake.
10. `step_by_step_execution`:
   1. Start quest and buy all special lures.
   2. Run fish by geography: central lakes, north mountains, east rivers, then New Austin.
   3. Mail each fish batch promptly.
11. `branch_scenarios`: BR-FISH-BAIT-LOADOUT
12. `subitems`:
   1. Required fish: Legendary Bluegill, Bullhead Catfish, Chain Pickerel, Lake Sturgeon, Largemouth Bass, Longnose Gar, Muskie, Perch, Redfin Pickerel, Rock Bass, Smallmouth Bass, Sockeye Salmon, Steelhead Trout.
13. `failure_modes`:
   1. Missing proper lure for target water type.
   2. Not mailing catches after capture loops.
14. `recovery_paths`:
   1. Re-equip correct lure type and fish at dawn/dusk windows.
   2. Use post office handoff immediately after capture clusters.
15. `optimization_tips`:
   1. Combine with nearby legendary animal hunts and compendium fish studies.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Legendary Fish requirement checked in Total Completion.
18. `reward_progress_impact`: Major collectible requirement.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-COL-EXOTIC-001
1. `requirement_id`: REQ-COL-EXOTIC-001
2. `requirement_name`: Complete All Exotics Requests (`Duchesses and Other Animals`)
3. `category`: Collectibles
4. `completion_rule_exact`: Finish all five request rounds from Algernon Wasp.
5. `best_route_phase`: R02
6. `prerequisites`: Complete Chapter 4 mission `The Gilded Cage`; start stranger in Saint Denis.
7. `state_detection_checklist`:
   1. Exotics objective checked in Total Completion.
   2. Stranger chain resolves final delivery.
8. `recommended_loadout_setup`: Varmint/regular firearms for birds, herbs route map, large satchel capacity.
9. `start_location_access`: Algernon's greenhouse north of Saint Denis.
10. `step_by_step_execution`:
   1. Start chain and farm plume-heavy requests first in Bayou Nwa.
   2. Collect orchids in named regions using Eagle Eye.
   3. Turn in each request as a full bundle.
11. `branch_scenarios`: BR-EXOTIC-SPAWN-DRY
12. `subitems`:
   1. Request 1: 5 Snowy Egret Plumes, 5 Little Egret Plumes, 5 Reddish Egret Plumes, 15 Lady of the Night Orchids.
   2. Request 2: 20 Heron Plumes, 7 Lady Slipper Orchids, 10 Moccasin Flower Orchids.
   3. Request 3: 25 Gator Eggs, 3 Acuna's Star Orchids, 7 Cigar Orchids, 5 Ghost Orchids.
   4. Request 4: 30 Spoonbill Plumes, 5 Night Scented Orchids, 10 Rat Tail Orchids, 5 Spider Orchids.
   5. Request 5: 5 Clamshell Orchids, 5 Dragon's Mouth Orchids, 5 Queen's Orchids, 10 Sparrow's Egg Orchids.
13. `failure_modes`:
   1. Over-farming wrong birds and stalling required plume type.
   2. Missing that request-gated orchid behavior can throttle progression.
14. `recovery_paths`:
   1. Sleep/reset in Bayou and rotate spawn corridors.
   2. Revisit orchid regions after chapter/quest state refresh.
15. `optimization_tips`:
   1. Collect most Bayou bird plumes early while already in Lemoyne loops.
   2. Do not finalize this chain without route-planned orchid sweeps.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Exotics requirement checked in Total Completion.
18. `reward_progress_impact`: Required collectible gate with high route cost if delayed.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-RDR2ORG-EXOTICS
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-COL-ROCK-001
1. `requirement_id`: REQ-COL-ROCK-001
2. `requirement_name`: Find 10 Rock Carvings (`Geology for Beginners`)
3. `category`: Collectibles
4. `completion_rule_exact`: Locate all 10 carvings and complete Francis Sinclair chain.
5. `best_route_phase`: R02
6. `prerequisites`: Start `Geology for Beginners`.
7. `state_detection_checklist`:
   1. Rock Carvings requirement checked.
   2. Quest progression resolves mailing/report steps.
8. `recommended_loadout_setup`: Scope/binoculars, fast horse, mountain traversal readiness.
9. `start_location_access`: Francis Sinclair cabin in Big Valley.
10. `step_by_step_execution`:
   1. Start quest and run carvings in geographic loop (West Elizabeth -> New Hanover north -> Roanoke).
   2. Inspect each carving until confirmation trigger.
   3. Complete follow-up correspondence/handoff as required.
11. `branch_scenarios`: BR-ROCK-CARVING-MISCOUNT
12. `subitems`:
   1. Use dedicated 10-slot checklist and mark immediately after each inspect.
   2. Prioritize high-elevation carvings when weather/daylight is clear.
13. `failure_modes`: Visiting carving site but failing interact trigger.
14. `recovery_paths`: Reinspect missed sites and verify from mission log.
15. `optimization_tips`: Pair northern carving run with dinosaur bone segments.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Rock Carvings objective checked.
18. `reward_progress_impact`: Required collectible gate.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-REDDEADWIKI-STRANGERS
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COL-HUNTREQ-001
1. `requirement_id`: REQ-COL-HUNTREQ-001
2. `requirement_name`: Complete All Hunting Requests (`A Better World, A New Friend`)
3. `category`: Collectibles
4. `completion_rule_exact`: Complete all five request posters and finish taxidermist handoff sequence.
5. `best_route_phase`: R03
6. `prerequisites`: Chapter 2+ for first four requests; Epilogue for request five.
7. `state_detection_checklist`:
   1. Total Completion hunting requests objective checked.
8. `recommended_loadout_setup`: Small game arrows, varmint rifle, perfect carcass handling discipline.
9. `start_location_access`: Any request poster at major post offices.
10. `step_by_step_execution`:
   1. Take poster and collect all listed perfect carcasses before mailing.
   2. Do not skin requested animals.
   3. Mail full set in one submission.
   4. Repeat for all five requests.
11. `branch_scenarios`: BR-HUNT-REQUEST-SPOILAGE
12. `subitems`:
   1. Request 1: Perfect Rabbit, Perfect Squirrel.
   2. Request 2: Perfect Cardinal, Perfect Woodpecker, Perfect Rat.
   3. Request 3: Perfect Chipmunk, Perfect Oriole, Perfect Robin, Perfect Opossum.
   4. Request 4: Perfect Songbird, Perfect Sparrow, Perfect Toad, Perfect Bullfrog, Perfect Skunk.
   5. Request 5 (Epilogue): Perfect Cedar Waxwing, Perfect Blue Jay, Perfect Crow, Perfect Bat, Perfect Beaver.
13. `failure_modes`:
   1. Mailing partial set.
   2. Carcass spoilage before turn-in.
14. `recovery_paths`:
   1. Hunt missing animals again and mail full bundle.
   2. Use satchel management and fast post-office route once set is complete.
15. `optimization_tips`:
   1. Hunt all small birds in one biome pass with small game arrows.
   2. Save the carried large carcass for last pickup before mailing.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Hunting Requests objective checked.
18. `reward_progress_impact`: Mandatory collectible block and high-time task.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-HUNTREQ; SRC-T2-REDDEADWIKI-HUNTREQ
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-COL-TREASURE-001
1. `requirement_id`: REQ-COL-TREASURE-001
2. `requirement_name`: Complete 1 Treasure Hunter Chain
3. `category`: Collectibles
4. `completion_rule_exact`: Finish one full treasure map chain.
5. `best_route_phase`: R01
6. `prerequisites`: Acquire a starting treasure map.
7. `state_detection_checklist`:
   1. Treasure objective checked in Total Completion.
8. `recommended_loadout_setup`: Warm gear for north runs, climbing-safe horse route.
9. `start_location_access`: Jack Hall chain start near Flatneck/Riggs region.
10. `step_by_step_execution`:
   1. Use `Jack Hall Gang` chain as route-standard option.
   2. Acquire initial map from Máximo and solve all chain steps.
   3. Confirm tracker checkmark.
11. `branch_scenarios`: BR-TREASURE-MAP-MISSING
12. `subitems`:
   1. Recommended chains: Jack Hall Gang, Poisonous Trail, High Stakes, Landmarks of Riches.
   2. Explorer challenges naturally advance while doing chain steps.
13. `failure_modes`:
   1. Finding map fragments without completing chain endpoint.
   2. Losing thread across multiple simultaneous treasure lines.
14. `recovery_paths`: Focus one chain to completion before chasing others.
15. `optimization_tips`:
   1. Use treasure income to fund cigarette-card bulk buying and fast loadout purchases.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Treasure objective checked.
18. `reward_progress_impact`: Required collectible gate plus high cash injection.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COL-DREAM-001
1. `requirement_id`: REQ-COL-DREAM-001
2. `requirement_name`: Find 20 Dreamcatchers
3. `category`: Collectibles
4. `completion_rule_exact`: Inspect all 20 dreamcatchers and resolve final mural clue location.
5. `best_route_phase`: R02
6. `prerequisites`: None.
7. `state_detection_checklist`:
   1. Dreamcatcher objective checked in Total Completion.
8. `recommended_loadout_setup`: Eagle Eye usage, forest traversal horse.
9. `start_location_access`: New Hanover and West Elizabeth tree lines.
10. `step_by_step_execution`:
   1. Sweep region clusters systematically and mark each find immediately.
   2. Inspect each dreamcatcher until recorded.
   3. Resolve final cave clue reward state.
11. `branch_scenarios`: BR-DREAMCATCHER-MISCOUNT
12. `subitems`:
   1. Run north-to-south cluster route through New Hanover first.
   2. Finish West Elizabeth cluster second.
13. `failure_modes`: Missing one high-canopy dreamcatcher and losing track late.
14. `recovery_paths`: Re-run checklist by region with no skipped forest pockets.
15. `optimization_tips`: Combine with dinosaur and rock routes in overlapping regions.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Dreamcatchers requirement checked.
18. `reward_progress_impact`: Mandatory collectible gate.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

## Compendium

### REQ-COM-ANIMAL-001
1. `requirement_id`: REQ-COM-ANIMAL-001
2. `requirement_name`: Discover 50 Animal Species
3. `category`: Compendium
4. `completion_rule_exact`: Study any 50 species listed in Animal compendium.
5. `best_route_phase`: R02
6. `prerequisites`: None.
7. `state_detection_checklist`:
   1. Animal discovery count in Total Completion reaches 50.
8. `recommended_loadout_setup`: Binoculars, varmint rifle, bow (small game + regular arrows).
9. `start_location_access`: Any biome; Bayou + Heartlands + Big Valley provide broad coverage.
10. `step_by_step_execution`:
   1. Prioritize dense biodiversity zones (Bayou Nwa, Heartlands, Big Valley).
   2. Study first, then kill/skin only if needed for parallel objectives.
   3. Keep a manual species list to avoid duplicate studies.
11. `branch_scenarios`: BR-COMPENDIUM-NOT-COUNTING
12. `subitems`:
   1. Fast 50-species starter checklist: Whitetail Deer, Mule Deer, Pronghorn, Elk, Bison, Black Bear, Grizzly Bear, Wolf, Coyote, Fox, Raccoon, Skunk, Badger, Beaver, Muskrat, Opossum, Rabbit, Squirrel, Chipmunk, Boar, Alligator, Turtle, Snake, Bullfrog, Toad, Duck, Goose, Turkey, Raven, Crow, Eagle, Hawk, Vulture, Songbird, Cardinal, Blue Jay, Robin, Woodpecker, Heron, Egret, Pelican, Sparrow, Pheasant, Quail, Loon, Oriole, Ram, Goat, Moose, Cougar.
13. `failure_modes`: Repeatedly studying duplicates without list tracking.
14. `recovery_paths`: Build manual list and target missing biome-specific animals.
15. `optimization_tips`: Stack with hunting requests and challenge objectives.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Animal compendium objective checked.
18. `reward_progress_impact`: Large compendium block.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COM-FISH-001
1. `requirement_id`: REQ-COM-FISH-001
2. `requirement_name`: Discover 10 Fish Species
3. `category`: Compendium
4. `completion_rule_exact`: Study/catch any 10 fish species.
5. `best_route_phase`: R02
6. `prerequisites`: Fishing rod and basic bait/lure access.
7. `state_detection_checklist`: Fish species count reaches 10 in Total Completion.
8. `recommended_loadout_setup`: River lure, lake lure, swamp lure, basic bait.
9. `start_location_access`: Dakota River, Flat Iron Lake, Bayou Nwa.
10. `step_by_step_execution`:
   1. Catch easy species first in central/eastern waters.
   2. Study each before releasing/keeping.
11. `branch_scenarios`: BR-COMPENDIUM-NOT-COUNTING
12. `subitems`:
   1. Recommended ten: Bluegill, Chain Pickerel, Redfin Pickerel, Rock Bass, Perch, Bullhead Catfish, Largemouth Bass, Smallmouth Bass, Longnose Gar, Steelhead Trout.
13. `failure_modes`: Catching species without compendium update due no study trigger.
14. `recovery_paths`: Re-catch and ensure compendium entry updates.
15. `optimization_tips`: Do this in parallel with legendary fish routes.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Fish compendium objective checked.
18. `reward_progress_impact`: Required compendium block.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-COM-EQUIP-001
1. `requirement_id`: REQ-COM-EQUIP-001
2. `requirement_name`: Obtain 10 Equipment Pieces
3. `category`: Compendium
4. `completion_rule_exact`: Obtain any 10 compendium-tracked equipment items.
5. `best_route_phase`: R02
6. `prerequisites`: Access to Trapper/Gunsmith and challenge unlock flow.
7. `state_detection_checklist`: Equipment count in compendium reaches 10.
8. `recommended_loadout_setup`: Sufficient cash and challenge progression.
9. `start_location_access`: Saint Denis/Trapper + challenge rewards.
10. `step_by_step_execution`:
   1. Complete early challenge ranks to unlock reinforced pieces.
   2. Buy/claim unlocked holsters, gun belts, bandoliers, and off-hand holsters.
   3. Verify count after each purchase batch.
11. `branch_scenarios`: BR-COMPENDIUM-NOT-COUNTING
12. `subitems`:
   1. Fast method: complete rank 1 in all nine challenge trees for nine pieces, then rank 3 in any one tree for piece 10+.
13. `failure_modes`: Unlocking equipment but not buying/claiming from vendor.
14. `recovery_paths`: Visit Trapper and purchase unlocked reinforced pieces.
15. `optimization_tips`: Fold this into 90-challenge progression; avoid separate grind.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Equipment objective checked.
18. `reward_progress_impact`: Required compendium gate and contributes to core maxing route.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-REDDEADWIKI-CHALLENGES
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COM-GANG-001
1. `requirement_id`: REQ-COM-GANG-001
2. `requirement_name`: Encounter All 6 Enemy Gangs
3. `category`: Compendium
4. `completion_rule_exact`: Compendium gang section records all six enemy gangs.
5. `best_route_phase`: R01
6. `prerequisites`: Story/epilogue progression.
7. `state_detection_checklist`: Gangs compendium objective checked.
8. `recommended_loadout_setup`: Standard combat loadout.
9. `start_location_access`: Mostly automatic via story and epilogue activities.
10. `step_by_step_execution`:
   1. Confirm automatic story encounters are registered.
   2. If missing one gang, visit known territory and engage members.
11. `branch_scenarios`: BR-COMPENDIUM-NOT-COUNTING
12. `subitems`:
   1. Typical six: O'Driscolls, Lemoyne Raiders, Murfree Brood, Laramie Gang, Skinner Brothers, Del Lobo Gang.
13. `failure_modes`: Assuming story completion always auto-registers all six.
14. `recovery_paths`: Trigger encounter in gang territory and verify compendium entry.
15. `optimization_tips`: Usually resolves naturally while clearing hideouts.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Gangs objective checked.
18. `reward_progress_impact`: Required compendium objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-REDDEADWIKI-HIDEOUTS
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-COM-HORSE-001
1. `requirement_id`: REQ-COM-HORSE-001
2. `requirement_name`: Discover 10 Horse Breeds
3. `category`: Compendium
4. `completion_rule_exact`: Study 10 distinct horse breeds.
5. `best_route_phase`: R02
6. `prerequisites`: None.
7. `state_detection_checklist`: Horse breed count in Total Completion reaches 10.
8. `recommended_loadout_setup`: Binoculars, horse calm items.
9. `start_location_access`: Valentine stables + wild spawn zones.
10. `step_by_step_execution`:
   1. Study stable horses and wild herds across New Hanover/West Elizabeth.
   2. Use slow approach and calm to prevent despawns.
11. `branch_scenarios`: BR-COMPENDIUM-NOT-COUNTING
12. `subitems`:
   1. Efficient 10-breed list: Morgan, Tennessee Walker, Kentucky Saddler, American Standardbred, American Paint, Appaloosa, Hungarian Halfbred, Nokota, Mustang, Thoroughbred.
13. `failure_modes`: Mounting/killing without study registration.
14. `recovery_paths`: Refind breed and perform explicit study action.
15. `optimization_tips`: Pair with Horseman challenges.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Horse breeds objective checked.
18. `reward_progress_impact`: Required compendium objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COM-PLANT-001
1. `requirement_id`: REQ-COM-PLANT-001
2. `requirement_name`: Collect 20 Plant Species
3. `category`: Compendium
4. `completion_rule_exact`: Collect/study 20 plant species tracked by compendium.
5. `best_route_phase`: R02
6. `prerequisites`: None.
7. `state_detection_checklist`: Plant count reaches 20 in Total Completion.
8. `recommended_loadout_setup`: Herbal satchel space; Eagle Eye usage.
9. `start_location_access`: Heartlands and Lemoyne provide dense easy flora.
10. `step_by_step_execution`:
   1. Use biomes to avoid duplicates.
   2. Gather broad set while traveling between objectives.
11. `branch_scenarios`: BR-COMPENDIUM-NOT-COUNTING
12. `subitems`:
   1. Efficient 20-plant list: Yarrow, Burdock Root, Oregano, Creeping Thyme, Wild Mint, Sage, Hummingbird Sage, Prairie Poppy, English Mace, Golden Currant, Red Sage, Desert Sage, Violet Snowdrop, Wintergreen Berry, Evergreen Huckleberry, Blackberry, Raspberry, Oleander Sage, Indian Tobacco, Milkweed.
13. `failure_modes`: Over-collecting single herb types instead of unique species.
14. `recovery_paths`: Track species names manually and target missing biomes.
15. `optimization_tips`: Combined naturally with Herbalist challenges.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Plants objective checked.
18. `reward_progress_impact`: Required compendium objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-COM-WEAPON-001
1. `requirement_id`: REQ-COM-WEAPON-001
2. `requirement_name`: Use 48 Weapon Types
3. `category`: Compendium
4. `completion_rule_exact`: Register usage for 48 distinct weapon types in compendium.
5. `best_route_phase`: R03
6. `prerequisites`: Access to broad weapon pool via shops/loot/challenges.
7. `state_detection_checklist`: Weapon usage count reaches 48 in Total Completion.
8. `recommended_loadout_setup`: Carry at least one weapon in each class during sweeps.
9. `start_location_access`: Gunsmith towns + looted weapons from gangs.
10. `step_by_step_execution`:
   1. Build a weapon-use checklist by class.
   2. Fire/kill once with each unique weapon type.
   3. Confirm compendium increments regularly.
11. `branch_scenarios`: BR-COMPENDIUM-NOT-COUNTING
12. `subitems`:
   1. Revolvers/Pistols: Cattleman, Double-Action, Schofield, LeMat, Volcanic, Semi-Auto Pistol, Mauser, M1899.
   2. Repeaters/Rifles/Snipers: Carbine, Lancaster, Litchfield, Evans, Springfield, Bolt Action, Varmint, Rolling Block, Carcano.
   3. Shotguns: Double-Barreled, Sawed-Off, Pump-Action, Semi-Auto, Repeating.
   4. Bows/Throwables: Bow, Improved Bow, Throwing Knife variants, Tomahawk variants, Dynamite variants, Fire Bottle variants.
   5. Melee: Knife, Hunting Knife, Cleaver, Machete, Hatchet class.
13. `failure_modes`: Assuming acquisition without usage increments compendium count.
14. `recovery_paths`: Equip each candidate weapon and fire confirmed hit/kill.
15. `optimization_tips`: Weapons Expert challenge progression naturally drives this count upward.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Weapon types objective checked.
18. `reward_progress_impact`: Required compendium objective and late-game cleanup hotspot.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-REDDEADWIKI-CHALLENGES
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

## Player

### REQ-PLY-CORE-001
1. `requirement_id`: REQ-PLY-CORE-001
2. `requirement_name`: Reach Maximum Health, Stamina, and Dead Eye
3. `category`: Player
4. `completion_rule_exact`: Max out all three player attributes per Total Completion requirement.
5. `best_route_phase`: R03
6. `prerequisites`: Challenge progression and equipment purchases from Trapper significantly improve cap progression.
7. `state_detection_checklist`: Player objective for core maxing is checked in Total Completion.
8. `recommended_loadout_setup`: Reinforced equipment purchases, tonics, and challenge progress tracking.
9. `start_location_access`: Trapper + normal free-roam activities.
10. `step_by_step_execution`:
   1. Build each attribute XP through normal play and targeted activities.
   2. Complete challenge sets and purchase reinforced sets tied to each attribute.
   3. Recheck player objective once all bars are fully upgraded.
11. `branch_scenarios`: BR-CORE-CAP-LOCKED
12. `subitems`:
   1. Health-linked challenge sets: Horseman, Sharpshooter, Weapons Expert.
   2. Stamina-linked sets: Bandit, Gambler, Master Hunter.
   3. Dead Eye-linked sets: Explorer, Herbalist, Survivalist.
13. `failure_modes`: Hitting practical XP ceiling without buying unlocked reinforced gear.
14. `recovery_paths`: Buy missing reinforced equipment pieces from Trapper.
15. `optimization_tips`: Completing all 90 challenges usually resolves this objective naturally.
16. `gold_considerations_if_relevant`: Better cores help gold mission consistency but not required.
17. `verification_check`: Player cores objective checked.
18. `reward_progress_impact`: Mandatory player category requirement.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-REDDEADWIKI-CHALLENGES
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-PLY-BOND-001
1. `requirement_id`: REQ-PLY-BOND-001
2. `requirement_name`: Reach Horse Bonding Level 4
3. `category`: Player
4. `completion_rule_exact`: Max bond level with one owned horse.
5. `best_route_phase`: R01
6. `prerequisites`: Own at least one horse.
7. `state_detection_checklist`: Total Completion horse bonding objective is checked.
8. `recommended_loadout_setup`: Horse care items and regular mounted travel loops.
9. `start_location_access`: Any stable/camp with active horse.
10. `step_by_step_execution`:
   1. Ride continuously, feed, brush, calm, and avoid horse death.
   2. Perform horse interactions at each camp stop.
11. `branch_scenarios`: BR-HORSE-BOND-RESET
12. `subitems`:
   1. Fast bond actions: feeding, brushing, calming while mounted, hitching and caring regularly.
13. `failure_modes`: Horse death resets practical bonding progress on target mount.
14. `recovery_paths`: Pick stable horse and repeat bond loop with survival focus.
15. `optimization_tips`: Use same horse for most route traversal.
16. `gold_considerations_if_relevant`: Better horse handling helps timed mission objectives.
17. `verification_check`: Horse bonding requirement checked.
18. `reward_progress_impact`: Mandatory player category objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-PLY-CHALLENGE-001
1. `requirement_id`: REQ-PLY-CHALLENGE-001
2. `requirement_name`: Complete All 90 Challenges
3. `category`: Player
4. `completion_rule_exact`: Finish all 10 ranks in all 9 challenge categories.
5. `best_route_phase`: R02
6. `prerequisites`: Various unlock conditions by chapter and tools.
7. `state_detection_checklist`: Total Completion `Challenges` objective checked.
8. `recommended_loadout_setup`: Full weapon kit, fishing tools, crafting pamphlets, and travel supplies.
9. `start_location_access`: Challenge menus unlock contextually through first relevant action per category.
10. `step_by_step_execution`:
   1. Unlock all nine challenge trees early.
   2. Progress each tree in parallel to avoid single-tree grind fatigue.
   3. Do time-sensitive or travel-heavy ranks during map sweeps.
11. `branch_scenarios`: BR-CHALLENGE-HARDBLOCK
12. `subitems`:
   1. Bandit R1-R10: Hold up 5 townsfolk; rob 2 coaches; rob 4 shop registers in one day; rob/fence 3 coaches in one day; amass $250 bounty in one state; steal and sell 5 horses to Clemens Cove fence; rob $50 from townsfolk/travelers; steal and sell 7 wagons to Emerald Ranch fence; hogtie and leave someone on railroad 3 times; complete 5 train robberies without dying or being caught.
   2. Explorer R1-R10: Find treasure map; then find treasure for ranks 2 through 10.
   3. Gambler R1-R10: Win 5 poker hands; win 5 blackjack double-down hands; win 3 five-finger-fillet games; bust one poker opponent in each location (Flatneck/Saint Denis/Valentine); win 3 domino rounds without drawing against <=2 opponents; beat blackjack dealer in Rhodes and Van Horn; beat five-finger-fillet in Strawberry/Valentine/Van Horn; win 3 blackjack hands with 3 hits or more; win 3 domino games in a row; win 3 poker hands in a row.
   4. Herbalist R1-R10: Pick 6 yarrow; pick and eat 4 berry species; craft 7 items with sage; pick 5 mushrooms and feed to horse; craft 9 items with Indian Tobacco; pick 15 herb species; craft/use 5 special miracle tonics; craft 6 poison weapons with oleander; pick one of each herb species; season and cook all 11 meat types.
   5. Horseman R1-R10: Kill 5 rabbits from horseback; jump 3 obstacles in 15 seconds; ride Valentine->Rhodes under 5 minutes; drag victim 3300 feet while mounted; trample 5 animals; ride Strawberry->Saint Denis under 9 minutes without touching water; kill 7 enemies from horseback without dismounting; kill 9 predators from horseback; ride Van Horn->Blackwater under 17 minutes without touching water; break every wild horse breed.
   6. Master Hunter R1-R10: Skin 3 deer; collect 3 perfect rabbit pelts; track 10 species with binoculars; call and clean-kill animals 5 times; skin 3 black/grizzly bears; kill and skin 5 cougars with bow; use bait to lure and kill one herbivore and one predator; catch 3 small fish without rod; kill an opossum playing possum; kill legendary panther Giaguaro.
   7. Sharpshooter R1-R10: Kill 3 flying birds; kill 2 species in same Dead Eye use; kill 5 flying birds from moving train; kill enemy at 80 feet with thrown tomahawk; kill 6 animals without switching/reloading weapon; kill target at 660+ feet with long-scoped rifle; 7 headshots in a row; disarm 3 enemies without reloading/switching; shoot 3 hats off in one Dead Eye use; kill 3 flying birds with 3 consecutive long-scoped shots.
   8. Survivalist R1-R10: Catch 3 bluegill; hand 5 animals to camp/trapper; kill 5 animals with varmint rifle; craft dynamite/fire/improved/poison/small-game arrows; catch fish in Bayou from riverboat and while standing on train tracks; kill scavenger feeding on corpse 5 times; kill 8 small game with consecutive small-game-arrow shots; craft homing tomahawk, improved tomahawk, volatile dynamite, volatile fire bottle; catch fish weighing >=19 lbs; catch one of each fish type.
   9. Weapons Expert R1-R10: Kill 3 enemies with knife; kill 3 enemies in 10 seconds using throwing knives; kill 3 birds of prey using tomahawk; kill 10 enemies with shotgun using crafted ammo; kill 5 mounted enemies with one throwing knife each; kill 4 enemies simultaneously with one dynamite stick; kill 4 consecutive enemies by throwing/retrieving same tomahawk; kill 15 enemies using long-barreled sidearm; kill 9 unaware enemies from behind using bow; kill grizzly bear without taking damage using only throwing knives.
13. `failure_modes`:
   1. Single-category tunnel vision causing chapter/tool lock stalls.
   2. Reset-prone rank attempts without checkpoint strategy.
14. `recovery_paths`:
   1. Rotate to another category when hard-stuck.
   2. Use dedicated challenge sessions with controlled spawn locations.
15. `optimization_tips`:
   1. Pair Bandit/Gambler early in towns, hunting/fishing categories in biome sweeps.
   2. Save before high-reset ranks (Gambler 8/9, Horseman 9, Sharpshooter 8/10).
16. `gold_considerations_if_relevant`: Completing challenges improves gear/performance for optional mission gold runs.
17. `verification_check`: Challenges objective checked.
18. `reward_progress_impact`: Largest single player-category completion block.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-REDDEADWIKI-CHALLENGES; SRC-T2-GTABASE-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

## Miscellaneous

### REQ-MSC-SHACK-001
1. `requirement_id`: REQ-MSC-SHACK-001
2. `requirement_name`: Discover 5 Shacks
3. `category`: Miscellaneous
4. `completion_rule_exact`: Enter/discover any 5 valid shack locations counted by tracker.
5. `best_route_phase`: R02
6. `prerequisites`: None (most shacks available pre-epilogue, all available post-story).
7. `state_detection_checklist`: `Shacks` objective reaches 5/5.
8. `recommended_loadout_setup`: None.
9. `start_location_access`: New Hanover/West Elizabeth/Lemoyne.
10. `step_by_step_execution`:
   1. Choose five close to existing route paths.
   2. Enter each structure until discovery registers.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`:
   1. Recommended five: Fairvale Shanty, The Loft, Mysterious Hill Home, Bayall Edge, Crawdad Willies.
13. `failure_modes`: Passing by shack without full discovery trigger.
14. `recovery_paths`: Re-enter and remain briefly inside structure.
15. `optimization_tips`: Pair with dreamcatcher or Bayou exotics routes.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Shacks objective checked.
18. `reward_progress_impact`: Required misc block.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-POWERPYX-SHACKS; SRC-T2-GTABASE-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-MSC-LEGANIMAL-001
1. `requirement_id`: REQ-MSC-LEGANIMAL-001
2. `requirement_name`: Kill 5 Legendary Animals
3. `category`: Miscellaneous
4. `completion_rule_exact`: Hunt and kill any 5 legendary animals.
5. `best_route_phase`: R02
6. `prerequisites`: Legendary animal map from Hosea mission line.
7. `state_detection_checklist`: Legendary Animals objective reaches 5/5.
8. `recommended_loadout_setup`: Improved arrows or high-power rifle, scent cover.
9. `start_location_access`: Available across map post-story.
10. `step_by_step_execution`:
   1. Track clues in yellow search areas.
   2. Follow trail sequence and finish hunt.
   3. Repeat with five easy targets.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`:
   1. Efficient five: Legendary Buck, Legendary Beaver, Legendary Ram, Legendary Boar, Legendary Coyote.
13. `failure_modes`: Leaving clue area and resetting trail chain.
14. `recovery_paths`: Re-enter area and restart clue sequence.
15. `optimization_tips`: Hunt these while crossing map for collectibles.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Legendary Animals objective checked.
18. `reward_progress_impact`: Required misc block.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-MSC-TABLE-001
1. `requirement_id`: REQ-MSC-TABLE-001
2. `requirement_name`: Play All 4 Table Games
3. `category`: Miscellaneous
4. `completion_rule_exact`: Play one game each of Blackjack, Dominoes, Five Finger Fillet, and Poker.
5. `best_route_phase`: R01
6. `prerequisites`: Access to relevant towns/saloons.
7. `state_detection_checklist`: Table Games objective checked.
8. `recommended_loadout_setup`: Small cash reserve for buy-ins.
9. `start_location_access`: Valentine, Rhodes, Saint Denis, Van Horn, Strawberry.
10. `step_by_step_execution`:
   1. Play one hand/round in each game type.
   2. Winning is not required.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`:
   1. Poker: Valentine or Saint Denis.
   2. Blackjack: Rhodes or Van Horn.
   3. Dominoes: camp, Emerald Ranch, or Saint Denis.
   4. Five Finger Fillet: Strawberry, Valentine, or Van Horn.
13. `failure_modes`: Leaving table before game officially starts/records.
14. `recovery_paths`: Replay and complete one valid round/hand.
15. `optimization_tips`: Combine with Gambler challenge ranks.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Table Games objective checked.
18. `reward_progress_impact`: Required misc objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-MSC-RANTER-001
1. `requirement_id`: REQ-MSC-RANTER-001
2. `requirement_name`: Interact with 5 Ranters, Ravers, and Campaigners
3. `category`: Miscellaneous
4. `completion_rule_exact`: Interact with 5 qualifying ranting/public-speaking special character encounters.
5. `best_route_phase`: R01
6. `prerequisites`: None.
7. `state_detection_checklist`: Misc objective for Ranters/Ravers/Campaigners checked.
8. `recommended_loadout_setup`: None.
9. `start_location_access`: Saint Denis has highest density.
10. `step_by_step_execution`:
   1. Walk central Saint Denis and interact with loud public speakers.
   2. Accept additional candidates in Valentine/Armadillo if needed.
   3. Confirm count increments after each completed interaction.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`:
   1. Reliable candidate types include campaigners, street preachers, and loud civic ranters in city centers.
13. `failure_modes`: Listening passively without interaction prompt completion.
14. `recovery_paths`: Revisit dense town zones and trigger explicit interact events.
15. `optimization_tips`: Do this while handling table games and show/theater tasks.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Ranters/Ravers/Campaigners objective checked.
18. `reward_progress_impact`: Required misc objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-POWERPYX-100; SRC-T2-RDR2ORG-SPECIAL-CHARS
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-MSC-BATH-001
1. `requirement_id`: REQ-MSC-BATH-001
2. `requirement_name`: Take 1 Bath
3. `category`: Miscellaneous
4. `completion_rule_exact`: Purchase and complete one bath service.
5. `best_route_phase`: R01
6. `prerequisites`: Access to town with bath service.
7. `state_detection_checklist`: Bath objective checked.
8. `recommended_loadout_setup`: $0.25+.
9. `start_location_access`: Valentine or Strawberry hotel.
10. `step_by_step_execution`:
   1. Rent bath at hotel.
   2. Complete service interaction.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`: One completion only.
13. `failure_modes`: Exiting interaction too early.
14. `recovery_paths`: Pay again and complete full interaction.
15. `optimization_tips`: Do on first Valentine town pass.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Bath objective checked.
18. `reward_progress_impact`: Fast misc progress.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-POWERPYX-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-MSC-SHOW-001
1. `requirement_id`: REQ-MSC-SHOW-001
2. `requirement_name`: Watch 1 Show
3. `category`: Miscellaneous
4. `completion_rule_exact`: Watch one moving picture/magic lantern show.
5. `best_route_phase`: R01
6. `prerequisites`: Show venue open and ticket purchased.
7. `state_detection_checklist`: Show objective checked.
8. `recommended_loadout_setup`: Ticket cash.
9. `start_location_access`: Valentine show is simplest early option; Saint Denis and Blackwater also valid.
10. `step_by_step_execution`:
   1. Buy show ticket.
   2. Sit through initial show segment until objective registers.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`: Valid venues include Valentine, Saint Denis, Blackwater.
13. `failure_modes`: Leaving before show state is counted.
14. `recovery_paths`: Rebuy ticket and stay through opening segment.
15. `optimization_tips`: Pair with theater task when visiting Saint Denis.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Show objective checked.
18. `reward_progress_impact`: Required misc objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-MSC-THEATER-001
1. `requirement_id`: REQ-MSC-THEATER-001
2. `requirement_name`: Visit 1 Theater
3. `category`: Miscellaneous
4. `completion_rule_exact`: Attend one theater performance (Theatre Raleur in Saint Denis).
5. `best_route_phase`: R01
6. `prerequisites`: Saint Denis access and ticket purchase.
7. `state_detection_checklist`: Theater objective checked.
8. `recommended_loadout_setup`: Ticket cash.
9. `start_location_access`: Saint Denis city center.
10. `step_by_step_execution`:
   1. Purchase theater ticket.
   2. Attend performance until objective trigger registers.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`: One attendance required.
13. `failure_modes`: Leaving before attendance registers.
14. `recovery_paths`: Re-enter theater and complete attendance.
15. `optimization_tips`: Execute in same city loop as Ranters and table games.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Theater objective checked.
18. `reward_progress_impact`: Required misc objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100
20. `confidence`: Medium
21. `last_verified`: 2026-02-17

### REQ-MSC-RECIPE-001
1. `requirement_id`: REQ-MSC-RECIPE-001
2. `requirement_name`: Craft 6 Recipe Types
3. `category`: Miscellaneous
4. `completion_rule_exact`: Craft one of each required type: cooking, tonic, ammo, hunting item, horse care item, weapon.
5. `best_route_phase`: R02
6. `prerequisites`: Campfire access and required ingredients/pamphlets.
7. `state_detection_checklist`: Recipe objective checked.
8. `recommended_loadout_setup`: Crafting ingredients from herb and hunting loops.
9. `start_location_access`: Campfire anywhere.
10. `step_by_step_execution`:
   1. Cooking: craft plain seasoned meat.
   2. Tonic: craft a health/dead-eye/stamina tonic.
   3. Ammo: craft split point or other ammo type.
   4. Hunting item: craft predator/herbivore bait.
   5. Horse care item: craft horse ointment/meal.
   6. Weapon item: craft poison throwing knife or similar crafted weapon class.
11. `branch_scenarios`: BR-MISC-TRACKER-DESYNC
12. `subitems`: Six recipe categories above.
13. `failure_modes`: Crafting duplicates in same category and missing another category.
14. `recovery_paths`: Open recipe tabs and fill missing category explicitly.
15. `optimization_tips`: Herbalist and Survivalist challenges naturally satisfy much of this.
16. `gold_considerations_if_relevant`: Craftables can support optional gold mission retries.
17. `verification_check`: Recipes objective checked.
18. `reward_progress_impact`: Required misc objective.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

### REQ-MSC-ROBBERY-001
1. `requirement_id`: REQ-MSC-ROBBERY-001
2. `requirement_name`: Complete 4 Robbery Types
3. `category`: Miscellaneous
4. `completion_rule_exact`: Complete one coach robbery, one home robbery, one shop robbery, and one train robbery.
5. `best_route_phase`: R02
6. `prerequisites`: Basic robbery tools (lasso/firearms) and town access.
7. `state_detection_checklist`: Robbery objective checked with four type boxes filled.
8. `recommended_loadout_setup`: Mask/bandana, lock breaker, shotgun/repeater, horse stamina support.
9. `start_location_access`: Open world towns/routes and train network.
10. `step_by_step_execution`:
   1. Coach robbery: run dedicated coach robbery or rob stagecoach on route.
   2. Home robbery: execute one marked home robbery opportunity.
   3. Shop robbery: rob a valid store register/back-room setup.
   4. Train robbery: board passenger train and rob passengers/cargo.
11. `branch_scenarios`: BR-ROBBERY-COUNT-FAILED
12. `subitems`:
   1. Must be four different robbery types; repeats in same type do not fill missing categories.
13. `failure_modes`: Repeating one robbery class and expecting all four to count.
14. `recovery_paths`: Check which class is unfilled and target that exact class.
15. `optimization_tips`: Bandit challenge progress overlaps heavily with coach/shop/train categories.
16. `gold_considerations_if_relevant`: Not relevant.
17. `verification_check`: Robbery objective checked in Total Completion.
18. `reward_progress_impact`: Final misc category blocker for many saves.
19. `sources`: SRC-T1-INGAME-PROGRESS; SRC-T2-GTABASE-100; SRC-T2-POWERPYX-100
20. `confidence`: High
21. `last_verified`: 2026-02-17

## Completion Declaration Rules
1. Do not mark a requirement complete until its tracker checkbox is confirmed in-game.
2. If source guidance and in-game behavior diverge, in-game behavior wins and conflict must be logged.
3. Re-verify all medium-confidence requirements during final verification phase.
