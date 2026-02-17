# Completion Mechanics Primer

## Purpose
This primer covers completion-specific mechanics for players who already know the story and core gameplay but need high-confidence guidance for side-content completion systems.

## Primer Scope
Included:
1. Systems that directly influence completion efficiency, unlock states, and progress tracking.
2. Patterns that commonly cause completion stalls or route divergence.

Excluded:
1. Basic combat, traversal, and control tutorials.
2. Story recap material.

## Mechanics Domains To Cover During Content Pass
Each section below must be expanded with exhaustive operational detail.

### Progress Tracking Systems
Required coverage:
1. In-game progress views relevant to 100%.
2. How to detect requirement completion versus partial state.
3. Reliable verification behaviors before marking entries complete.

### Requirement Dependency Systems
Required coverage:
1. Common unlock chains and prerequisite patterns.
2. Detection of hidden or indirect blockers.
3. Sequence planning for multi-category dependency reuse.

### Challenge Progression Patterns
Required coverage:
1. Challenge chain behavior and progression locks.
2. Typical failure states and rapid reset methods.
3. Branching guidance for partially advanced challenge chains.

### Collectible And Discovery Patterns
Required coverage:
1. Region sweep planning principles.
2. Missed-node detection logic.
3. Recovery methods after incomplete sweep sessions.

### Compendium And Tracking Interactions
Required coverage:
1. What qualifies as valid compendium progress for relevant goals.
2. State detection for already encountered versus fully completed targets.
3. Common state confusion patterns and correction methods.

### Resource And Setup Management
Required coverage:
1. Inventory and equipment preparation standards for long objective batches.
2. Vendor and crafting preparation windows.
3. Setup failure recovery without route collapse.

### Time, Weather, And Spawn-Sensitive Behavior
Required coverage:
1. State-sensitive objective timing windows.
2. Techniques for controlled retries when timing fails.
3. Branch logic when timing constraints collide with route order.

## Primer Authoring Requirements
1. Every mechanics subsection must include detection, execution, and recovery details.
2. Every non-obvious claim must cite source IDs.
3. Every subsection must include at least one branch-awareness note.
4. Every subsection must define how it changes route decisions.

## Linkage Requirements
1. Primer sections must link to corresponding requirement IDs in `docs/03-requirements-index.md` once authored.
2. Primer branch notes must link to branch IDs in `docs/06-branching-logic-matrix.md`.
3. Any disputed mechanic behavior must be reflected in conflict log.

## Current Scaffold Status
Structure is ready. Game-specific mechanics detail is pending content population.
