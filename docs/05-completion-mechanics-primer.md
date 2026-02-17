# Completion Mechanics Primer

## Purpose
This primer focuses on systems that usually block post-story players attempting full Story Mode 100 completion for the first time.

## What This Primer Covers
1. Tracker interpretation and verification discipline.
2. Dependency and spawn behavior that causes hidden stalls.
3. Practical mechanics for long-tail side content.
4. Recovery protocols when progress appears desynced.

## 1) Completion Tracker Discipline

### Why It Matters
Most failed 100% runs fail from assumption drift, not from difficulty.

### Rules
1. Never assume completion from memory; verify in `Progress > Total Completion`.
2. Update checklist immediately after each objective increment.
3. If objective did not increment, treat it as incomplete until proven otherwise.

### Fast Verification Loop
1. Perform objective action.
2. Open progress menu.
3. Confirm exact counter/checkbox changed.
4. Only then mark checklist item complete.

## 2) Dependency Management

### Common Dependency Traps
1. Epilogue/New Austin gates on bones, fish, hideouts, and specific challenge requirements.
2. Stranger chain part-locking by chapter or cooldown.
3. Request quests requiring full bundles (exotics/hunting requests) before acceptance.

### Practical Strategy
1. Start every long-tail chain early.
2. Defer only clearly gated endpoints.
3. Keep a `blocked by` note for every stalled requirement.

## 3) RNG and Spawn Handling

### Typical Spawn-Sensitive Systems
1. Random encounters.
2. Gang ambushes.
3. Exotics plume birds and some orchids.
4. Small-animal hunting requests.

### Reset Pattern
1. Leave immediate area.
2. Sleep 24-48 hours.
3. Re-enter from different direction.
4. Run a different objective between attempts.

## 4) Hunting and Carcass Quality Control

### Perfect Carcass Rules
1. Use species-appropriate weapon.
2. Avoid body over-damage.
3. Do not skin when quest needs whole carcass.

### Practical Setup
1. Carry varmint rifle + small game arrows.
2. Keep horse storage free for large carcass request items.
3. Mail request bundle immediately once complete.

## 5) Fishing Efficiency

### Core Mechanics
1. Match lure to water body type.
2. Adjust time of day if bites stall.
3. Keep post office handoff cadence for legendary chain.

### Recovery
1. Wrong lure suspected -> swap lure and retest.
2. No bite windows -> rotate spot/time and return.

## 6) Challenge Progression Strategy

### Why Parallel Progress Wins
Single-tree grinding creates high reset fatigue and late blockers.

### Working Pattern
1. Keep 2-3 active categories at all times.
2. Rotate after hard fail streaks.
3. Save before high-reset ranks.

### High-Risk Ranks (Plan Ahead)
1. Gambler streak ranks.
2. Horseman timed rides.
3. Sharpshooter precision streaks.
4. Weapons Expert bear/knife constraints.

## 7) Compendium Counting Behavior

### Frequent Mistakes
1. Acquiring without using/studying.
2. Killing without study registration.
3. Duplicate actions on already-registered species.

### Anti-Desync Method
1. For each target, perform explicit required action (`study`, `use`, `discover`).
2. Reopen compendium section after every 5-10 additions.

## 8) Robbery, Misc, and One-Off Objective Nuances

### One-Off Desync Sources
1. Leaving activity before objective registers (show/theater/table games).
2. Completing wrong robbery type repeatedly.
3. Passing through shack/POI without full discovery trigger.

### Fix
1. Repeat with explicit start-to-finish interaction.
2. Track required category labels, not just action theme.

## 9) Save Management

### Required Save Structure
1. `Primary Progress Save` (current run state).
2. `Pre-High-Risk Save` (before difficult challenge/chain).
3. `Rollback Safety Save` (periodic clean checkpoints).

### Rule
Never overwrite all three with unverified state.

## 10) Final Verification Readiness

Before final phase, confirm:
1. No unresolved branch blockers in `docs/06-branching-logic-matrix.md`.
2. All medium-confidence entries in `docs/03-requirements-index.md` rechecked in-game.
3. Tracker shows all five category blocks complete (Missions/Collectibles/Compendium/Player/Misc).

## Linked Requirements
1. Route flow: `docs/02-master-route.md`
2. Canonical entries: `docs/03-requirements-index.md`
3. Branch fallback logic: `docs/06-branching-logic-matrix.md`
