# Gold Medal Methodology (Optional Layer)

## Scope Boundary
This project is Story Mode 100 completion first. Gold medals are optional here.

Why this file exists:
1. Many players running 100% also want mission execution quality.
2. Gold practice can reduce replay friction if done intentionally.
3. Gold logic should be isolated so it never blocks Story 100 route completion.

## Non-Negotiable Rules For Gold Runs
1. Mission medal objectives must be completed in one run for medal credit.
2. Checkpoint restarts do not preserve already-completed medal objectives.
3. Mission replay often forces default loadout and has stricter constraints than live progression.
4. Gold is not required for any Story 100 requirement in this repository.

## Recommended Gold Workflow
1. During Story 100 route, tag missions as `gold candidate`, `gold later`, or `ignore`.
2. Only pursue in-route gold on missions where requirements align with standard completion behavior.
3. Defer high-reset/time-trial gold attempts to dedicated replay blocks.

## Mission Gold Prep Checklist
Before a gold attempt:
1. Read all medal objectives in pause menu.
2. Identify fail-fast objective (usually time, headshots, accuracy, no healing).
3. Plan route and weapon usage around fail-fast objective first.
4. Ensure dead-eye/health management is aligned with mission constraints.
5. If attempting in live play, create a backup save first.

## Common Gold Objective Types
1. Time limit completion.
2. Accuracy threshold.
3. Headshot requirement.
4. No health item usage.
5. Stealth/no damage constraints.
6. Item retrieval/escort protection constraints.

## Gold Execution Tactics
1. Time-limit missions:
   1. Skip cutscenes aggressively.
   2. Pre-aim corners and avoid loot detours.
   3. Use fastest mount routes where mission allows.
2. Accuracy/headshot missions:
   1. Use controlled fire, not spray.
   2. Prioritize repeaters/rifles with predictable recoil.
   3. Use dead-eye for clustered shots.
3. No-healing missions:
   1. Pre-plan cover transitions.
   2. Prioritize threat elimination order over speed spikes.

## Replay-Specific Caveats
1. Replay loadout restrictions can make some objectives harder than first-play attempt.
2. Some mission objective combinations are significantly easier in main-story run due to better preparation and unlocked gear states.
3. If replay is causing repeated failures, mark mission `defer` and continue Story 100 route.

## Gold Status Taxonomy
Use this label set in notes:
1. `Not Evaluated`
2. `Route-Compatible`
3. `Replay Recommended`
4. `High Reset Risk`
5. `Completed Gold`

## Suggested Gold-Optional Integration In This Repo
1. In each requirement where missions are relevant, keep gold notes in `gold_considerations_if_relevant`.
2. Keep notes concise and tactical:
   1. objective type
   2. key fail condition
   3. recommended approach
3. Do not let gold deferrals block requirement completion state.

## High-Risk Gold Scenarios To Avoid During Core 100% Push
1. Missions requiring near-perfect speed plus high accuracy in same run.
2. Missions with long preamble plus late failure points.
3. Missions where replay loadout significantly harms consistency.

## Source and Verification Policy For Gold Notes
1. If a specific objective behavior is documented, attach source IDs.
2. Treat anecdotal single-source tricks as low confidence.
3. Promote to medium/high confidence only when in-game behavior and at least one structured source align.

## Completion Rule For This File
This file is complete for Story 100 project when:
1. Gold guidance is available as optional layer.
2. No core route step depends on gold completion.
3. Branch matrix includes no gold-dependent critical path branch.
