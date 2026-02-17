# Completion Strategy

## Purpose
This document defines the strategic framework used to sequence and author the 100% walkthrough. It explains why route decisions are made and how quality is enforced.

## Strategy Priorities
Priorities are ordered and must be applied in sequence.
1. Completion correctness: instructions must satisfy actual in-game completion rules.
2. Dependency safety: prerequisites and unlock gates must be explicit and validated.
3. Recovery resilience: failure events must have documented correction paths.
4. Route efficiency: among correct paths, prefer lower travel and lower rework.
5. Reader confidence: uncertain data must be marked and traceable to sources.

## Route Design Principles
1. Group tasks by geographic and dependency adjacency when possible.
2. Minimize backtracking unless required by unlock constraints.
3. Isolate high-failure-probability objectives into controlled execution windows.
4. Reserve cleanup phases for requirements with loose prerequisites or broad map spread.
5. Route placement must be justified in each requirement entry.

## Requirement Authoring Principles
1. Each canonical entry is self-sufficient and executable.
2. Step-by-step instructions must define start conditions and success verification.
3. Branch scenarios must cover realistic alternate player states.
4. Failure and recovery sections must be operational, not advisory.
5. Optimization tips can improve pathing but cannot replace baseline required steps.

## Branching Philosophy
1. The happy path is always documented.
2. Common divergence states are documented with explicit triggers and detection checks.
3. High-impact uncommon states are also documented when they can block progress.
4. Branch paths must indicate when and how to rejoin the master route.

## Gold Guidance Boundary
1. Gold content is included only to strengthen mission execution quality.
2. Gold strategy is not treated as trophy-platinum optimization.
3. Gold notes should not distort the primary 100% route unless a direct efficiency benefit is proven.

## Source Governance Policy
1. Factual instructions require source linkage.
2. Source quality is tiered and enforced through registry constraints.
3. Contradictory claims must be logged before a final instruction is promoted to high confidence.
4. Confidence levels are mandatory for non-trivial claims.

## Authoring Workflow
1. Draft requirement entry using template.
2. Fill baseline step sequence.
3. Add branch scenarios for alternate states.
4. Add failure and recovery logic.
5. Add source references and confidence tags.
6. Link requirement in master route and branch matrix.
7. Run quality gate checklist.

## Quality Gates
A requirement entry cannot be marked complete unless all checks pass.
1. Includes all required schema fields.
2. Includes at least one branch section, or includes justified linear-only classification.
3. Includes at least one failure mode and one recovery path.
4. Every factual claim maps to source IDs.
5. Route step links to canonical requirement entry.
6. Unresolved conflicts are tracked in conflict log.
7. No placeholder section markers are present in complete entries.

## Acceptance Test Scenarios
1. Navigation test: from `README.md` to any requirement entry in three clicks or fewer.
2. Coverage test: all in-game 100% categories have schema-valid canonical entries.
3. Branch robustness test: partial save states still map to executable guidance.
4. Recovery test: failed attempts include recovery instructions and route rejoin conditions.
5. Source governance test: unsupported claims are blocked from complete status.
6. Route integrity test: phase ordering and requirement linkage stay synchronized.

## Operating Assumptions
1. Reader has finished main story.
2. Reader understands basic controls and game systems.
3. Reader may lack experience with completion-heavy side content.
4. Spoiler constraints are intentionally not applied.
5. Document size is unconstrained when additional detail increases execution reliability.
