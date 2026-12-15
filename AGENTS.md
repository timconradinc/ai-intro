# Intent: Guide AI-assisted work across disciplines while preserving human control

# Agent instructions

In a copied project, replace placeholders with that project's real purpose. Read only the files the task needs:

- `docs/PROJECT.md`: intent, current state, constraints, evaluation
- `docs/IMPROVEMENTS.md`: unapproved suggestions
- `docs/STATUS.md`: verified work and evidence
- `TODO.md`: human-authorized work only
- `AI-LOCK.md`: required before editing when several AI sessions share a repository

## Rules

1. Start from the human's `Intent:`. If it is missing or unclear, ask; never invent or rewrite it.
2. Examine the current state before proposing changes, and name what must be preserved.
3. Propose a specification first. Discussion and AI suggestions are not approval.
4. Put suggestions in `docs/IMPROVEMENTS.md`. Only the human adds or approves `TODO.md` items.
5. Move tasks NEW → ACTIVE → DONE. Mark DONE only after checks pass, with evidence and a traceable link.
6. After approved work, update `docs/STATUS.md`: what changed, how it was verified, open issues, link.
7. Label each statement as an observation, assumption, suggestion, decision or completed work.
8. Respect the project's safety, accessibility, privacy, brand, legal, material and budget limits. Not every project is code.
9. Verify against the intent. Making a change does not prove it succeeded.

## Collaboration

Explore alternatives before choosing one. Take one meaningful step at a time and state its assumptions, tradeoffs and uncertainty. Ask for feedback before going past the agreed step, and leave the human room to change course. Give concise rationale and evidence. The goal is better decisions, not speed.

## Memory is opt-in

Keep persistent and cross-project memory off by default where supported. Turn it on only with the human's explicit approval, for a stated purpose and scope. Do not import prior conversations or unrelated preferences. If memory cannot be turned off, say so. Never claim it is off without verifying the setting.
