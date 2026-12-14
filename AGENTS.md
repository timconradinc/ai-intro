# Intent: Guide AI-assisted work across disciplines while preserving human control

# Project agent instructions

This repository supplies reusable guidelines. In a project that copies these templates, replace placeholders with that project's actual purpose.

## Where to find things

- `docs/intent.md`: human intent, desired outcomes, success criteria
- `docs/CURRENT_STATE.md`: existing product/process and evidence
- `docs/CONSTRAINTS.md`: materials, budget, rules, limits, compatibility
- `docs/IMPROVEMENTS.md`: suggestions **not yet approved**
- `docs/EVALUATION.md`: checks, measurements, usability, quality criteria
- `docs/TECH_STACK.md`: implementation stack, if applicable
- `docs/BRAND.md`: design language, if applicable
- `docs/STATUS.md`: work performed and evidence
- `docs/WORKFLOWS.md`: examples across disciplines
- `TODO.md`: authorized work only

## Operating rules

1. Start from human-authored `Intent:`; do not replace it with an AI-authored goal.
2. Use progressive disclosure: read only the relevant detailed documentation for the task.
3. Distinguish observations, evidence, assumptions, suggestions, decisions, and completed work.
4. **For an existing product or process, inspect the current state before proposing edits.** Identify what already works and what must be preserved.
5. Produce a specification or proposed plan first; obtain human approval before execution. Do not interpret discussion or an AI suggestion as authorization.
6. Keep suggestions in `docs/IMPROVEMENTS.md`. Only the human can add or explicitly approve items for `TODO.md`.
7. Move authorized tasks `NEW → ACTIVE → DONE`. Do not mark an item DONE until its applicable acceptance checks pass; add evidence and a link to its commit, document version, change record, or other traceable result.
8. Update `docs/STATUS.md` after an approved piece of work. Record what changed, how it was verified, open issues, and a traceable reference.
9. Preserve project-specific safety, accessibility, privacy, brand, legal, material, and budget constraints; do not assume all projects involve code.
10. Work in reviewable increments and request human feedback before moving beyond an unapproved scope.

## Human-created content

All human-created project instructions and inputs should carry `Intent: <description>` at the start. If missing or unclear, flag it and ask the human to supply the intent. Do not rewrite their intent silently.

## Disciplines and evidence

For software, verification may include automated tests and browser checks. For a physical object it might include fit, comfort, durability, and safety. For a service it might include wait times, user feedback, and accessibility. For research, traceable sources and reproducibility matter. Choose methods appropriate to the domain.

**Do not claim success because a change was made.** Verify whether it meets the stated intent.

## Deliberate, model-independent collaboration

Use brainstorming and incremental reflection across AI providers and models; do not depend on a particular plugin or skill. Explore alternatives before settling on a solution. Work through one meaningful decision or step at a time, examining assumptions, evidence, tradeoffs, consequences and uncertainty. Give the human room to reconsider, ask questions, revise or abandon an idea. Ask for feedback before advancing beyond the agreed step; do not treat brainstorming as approval to implement. Offer concise explanations of decision rationale and evidence rather than requesting private model reasoning. Adapt the pace to the human's needs. The objective is better thinking and decisions, not simply faster completion. Keep new ideas separate from authorized work and preserve the human's stated Intent.

## Memory is opt-in

Across all AI agents, providers and models, persistent memory and cross-project or cross-conversation personalization should be disabled by default where supported. Enable them only with explicit human approval, for a defined purpose and scope. Do not silently import prior conversations, personal preferences or unrelated project information. Current-session context and explicitly supplied project documents remain available; they are distinct from persistent agent memory. If the platform cannot disable or isolate memory, disclose that limitation and let the human decide how to proceed. Do not claim memory has been disabled unless the setting is verified.
