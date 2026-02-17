# Source Registry

## Purpose
This registry defines which sources are allowed, how they can be used, and the verification burden for promoting a claim to high confidence.

## Source Tier Rules
1. Tier 1: Preferred whenever available.
2. Tier 2: Structured secondary sources used for route and requirement detail.
3. Tier 3: Edge-case support only; cannot independently justify high-confidence gameplay claims.

## Active Source Catalog

| source_id | tier | title | url | authority_basis | allowed_uses | disallowed_uses | known_gaps | verification_burden |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SRC-T1-INGAME-PROGRESS | Tier 1 | In-game Progress / Total Completion / Compendium | N/A | First-party game state | Final completion truth, objective counters, checkbox validation | None when objective is explicitly tracked in game | Some mechanics not fully explained by UI | Always verify final state in-game before marking complete |
| SRC-T1-ROCKSTAR-SUPPORT | Tier 1 | Rockstar Support RDR2 Update Notes | https://support.rockstargames.com/articles/360010941613/Red-Dead-Redemption-2-Title-Update-1-09-Notes-PS4-Xbox-One | Publisher-maintained technical notes | Patch-era behavior context and known issues | Route-level collectible optimization | Not a full 100% guide | Use for behavior context, not as sole collectible source |
| SRC-T1-PIGGYBACK-GUIDE | Tier 1 | Red Dead Redemption 2 Complete Official Guide | https://www.piggyback.com/en/guide/red-dead-redemption-2/ | Official licensed guide | Canonical reference checks where available | Live patch-specific behavior confirmation | Edition/version coverage differences | Cross-check high-impact claims against in-game tracker |
| SRC-T2-GTABASE-100 | Tier 2 | GTABase 100% Completion Checklist | https://www.gtabase.com/red-dead-redemption-2/checklists/red-dead-redemption-2-100-completion-checklist | Structured full-checklist secondary source | Requirement counts, top-level completion checklist structure | Final arbitration against in-game tracker | Some details concise rather than step-by-step | Pair with in-game verification and at least one additional source for nuanced claims |
| SRC-T2-POWERPYX-100 | Tier 2 | PowerPyx RDR2 100% Guide Checklist | https://www.powerpyx.com/red-dead-redemption-2-100-guide-checklist/ | Structured completion walkthrough source | Efficient route hints and requirement sequencing support | Sole authority for tracker truth | Strategy-biased shortcuts may vary by player state | Verify each requirement via in-game tracker |
| SRC-T2-POWERPYX-BOUNTIES | Tier 2 | PowerPyx All Bounty Hunting Missions | https://www.powerpyx.com/red-dead-redemption-2-all-bounty-hunting-missions-locations/ | Focused secondary guide for bounty chains | Bounty poster ordering and location planning | Completion truth independent of tracker | Some posters chapter-gated | Cross-check with in-game bounty counter |
| SRC-T2-POWERPYX-GANG-HIDEOUTS | Tier 2 | PowerPyx All Gang Hideout Locations | https://www.powerpyx.com/red-dead-redemption-2-all-gang-hideout-locations/ | Focused hideout reference | Required 6-hideout list and epilogue note | General gang lore beyond completion use | Variant behavior across editions | Validate against in-game hideout objective |
| SRC-T2-POWERPYX-SHACKS | Tier 2 | PowerPyx All Shack Locations | https://www.powerpyx.com/red-dead-redemption-2-all-shack-locations/ | Focused shack checklist source | Discoverable shack coverage and route support | Exact discovery trigger behavior in all cases | Some entries are map-only media-first | Confirm each shack increment in tracker |
| SRC-T2-REDDEADWIKI-STRANGERS | Tier 2 | Red Dead Wiki - Strangers | https://reddead.fandom.com/wiki/Strangers | Broad stranger mission catalog | Full stranger strand list and chapter availability context | Final completion truth independent of tracker | Community-maintained edits | Pair with in-game stranger count verification |
| SRC-T2-REDDEADWIKI-HIDEOUTS | Tier 2 | Red Dead Wiki - Gang Hideouts / Gangs in RDR2 | https://reddead.fandom.com/wiki/Gang_Hideouts | Community-maintained hideout context | Supplemental hideout and gang compendium context | Sole authority for required hideout set | Includes RDR/RDO mixed context | Validate against in-game 6/6 requirement |
| SRC-T2-REDDEADWIKI-HUNTREQ | Tier 2 | Red Dead Wiki - A Better World, A New Friend | https://reddead.fandom.com/wiki/A_Better_World%2C_A_New_Friend | Quest-specific community reference | Hunting request structure and epilogue gating context | Sole source for perfect carcass strategy | Limited tactical detail vs dedicated guides | Pair with GTABase/RDR2.org and in-game poster progression |
| SRC-T2-REDDEADWIKI-CHALLENGES | Tier 2 | RDR2.org Challenges Wiki | https://www.rdr2.org/wiki/challenges/ | Structured all-challenge table | Challenge rank requirement text | Final challenge completion truth independent of in-game tracker | Wording variants across regions/patches | Confirm rank completion in challenge menu |
| SRC-T2-GTABASE-HUNTREQ | Tier 2 | GTABase Hunting Request Checklist | https://www.gtabase.com/red-dead-redemption-2/side-missions/stranger-missions/a-better-world-a-new-friend | Structured hunting request breakdown | Request-by-request animal lists | Exact animal spawn troubleshooting | May omit niche spawn tricks | Validate with poster progression and mail acceptance |
| SRC-T2-RDR2ORG-EXOTICS | Tier 2 | RDR2.org Exotics Guide | https://www.rdr2.org/guides/red-dead-redemption-2-exotics-guide/ | Focused exotics objective guide | Exotics request item counts and order | Final requirement confirmation independent of tracker | Spawn behavior can vary by state/time | Verify quest and total completion objective updates in-game |
| SRC-T2-RDR2ORG-SPECIAL-CHARS | Tier 2 | RDR2.org Special Characters Guide | https://www.rdr2.org/guides/special-characters-guide/ | NPC encounter reference | Ranters/ravers/campaigner candidate planning | Objective completion truth independent of tracker | Not tailored specifically to 100% misc tracker | Use as candidate pool, verify objective in-game |

## Confidence Promotion Rules
1. High confidence requires in-game verification plus at least one structured source for guidance claims.
2. Medium confidence is used when guidance is reproducible but spawn/trigger variance is common.
3. Low confidence is reserved for unresolved edge-case behavior.

## Source Conflict Rule
1. In-game tracker state overrides external source disagreement.
2. If two Tier 2 sources disagree, pick conservative route and log issue in conflict log.
3. Do not silently remove disputed claims.
