# Source Registry

## Purpose
This registry defines approved evidence sources, usage boundaries, and verification obligations for the walkthrough.

## Tier Model
1. Tier 1: Highest authority. Use as primary truth when available.
2. Tier 2: High-quality supporting references. Use when Tier 1 detail is incomplete.
3. Tier 3: Edge-case support only. Never use as sole basis for high-confidence claims.

## Source Usage Rules
1. A factual gameplay claim must include at least one registered source ID.
2. If Tier 1 exists for a claim, Tier 1 must be preferred.
3. If Tier 1 is unavailable, require two independent Tier 2 sources for high confidence.
4. Tier 3 can support nuance but cannot independently establish high confidence.
5. Any unresolved contradiction requires an entry in `b-conflict-log.md`.

## Source Table

| source_id | tier | title | url | authority_basis | allowed_uses | disallowed_uses | known_gaps | verification_burden | status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SRC-T1-INGAME-PROGRESS | Tier 1 | In-Game Progress And Compendium Data | N/A | First-party live game state | Completion checks; unlock confirmation; verification | External claim support where game state is ambiguous without context | Some mechanics may not be fully explained in UI | Capture exact observed state notes during validation | Active |
| SRC-T1-ROCKSTAR-SUPPORT | Tier 1 | Rockstar Support And Title Update Notes | https://support.rockstargames.com/ | Official publisher-maintained support material | Patch behavior context; official known issue references | Detailed execution walkthroughs when not provided | May not cover all side-content specifics | Cross-check affected claims against in-game behavior | Active |
| SRC-T1-PIGGYBACK-GUIDE | Tier 1 | Red Dead Redemption 2 Complete Official Guide | https://www.piggyback.com/en/guide/red-dead-redemption-2/ | Officially licensed guide publication | Structured reference for official guide data points | Sole authority if version mismatch or edition ambiguity exists | Edition/version drift risk | Validate against in-game state where feasible | Active |
| SRC-T2-CHECKLIST-GTABASE | Tier 2 | GTABase 100% Checklist | https://www.gtabase.com/red-dead-redemption-2/checklists/red-dead-redemption-2-100-completion-checklist | Structured completion-oriented secondary source | Requirement coverage checks; category breakdown corroboration | Final tie-break without supporting source | Potential omissions or interpretation bias | Pair with another Tier 2 or Tier 1 | Active |
| SRC-T2-WIKI-FANDOM | Tier 2 | Red Dead Wiki 100% Completion Page | https://reddead.fandom.com/wiki/100%25_Completion_(RDR2) | Community-maintained structured reference | Supplemental requirement descriptions; terminology alignment | Single-source authority for edge mechanics | Community edit volatility | Version-check and corroborate critical claims | Active |
| SRC-T2-INTERACTIVE-MAP | Tier 2 | Red Dead Interactive Map | https://reddead.gg/map/ | Structured map-focused secondary source | Location cross-checking and route support | Mechanic rule authority without corroboration | Marker completeness may vary | Validate critical coordinates with additional source | Active |
| SRC-T2-POWERPYX-ROADMAP | Tier 2 | PowerPyx Trophy Guide Roadmap | https://www.powerpyx.com/red-dead-redemption-2-trophy-guide-roadmap/ | High-detail community guide with mission notes | Gold mission tactics and challenge context where relevant | Defining project scope beyond Story 100% | Trophy emphasis can distort 100% priorities | Extract only Story-100%-relevant portions with annotations | Active |
| SRC-T3-EDGE-THREADS | Tier 3 | Community Threads And Forum Discussions | Various | Anecdotal edge-case observations | Edge-case hypothesis generation and conflict investigation | High-confidence publishing without corroboration | Reliability and reproducibility variability | Require Tier 1 or dual Tier 2 confirmation for promotion | Active |
| SRC-T3-VIDEO-DEMONSTRATIONS | Tier 3 | Creator Video Demonstrations | Various | Visual demonstrations of execution patterns | Clarifying complex execution flow after stronger sources are consulted | Standalone authority for deterministic requirements | Version drift and undocumented edits | Use only as supplemental evidence | Active |

## Confidence Mapping Guidance
1. High confidence: Tier 1 confirmation or dual Tier 2 with no conflict.
2. Medium confidence: One Tier 2 plus stable in-game observation, or temporary unresolved nuance.
3. Low confidence: Tier 3-supported edge case without higher-tier resolution.

## Registry Maintenance Protocol
1. Add new sources with complete metadata using `docs/templates/source-note-template.md`.
2. Update status when a source becomes outdated, inaccessible, or superseded.
3. Record reasoning when changing source tier assignments.
