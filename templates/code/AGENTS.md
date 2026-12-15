# Intent: Guide AI-assisted work while preserving human control

# Agent instructions

Read only the files the task needs:

- `INTENT.md`: the human's intent; always read first
- `docs/PROJECT.md`: intent, current state, constraints, evaluation
- `docs/IDEAS.md`: unapproved ideas
- `docs/STATUS.md`: verified work and evidence
- `TODO.md`: human-authorized work only
- `AI-LOCK.md`: required before editing when several AI sessions share a repository

## Rules

1. Read `INTENT.md` first, then start from the human's `Intent:`. If it is missing or unclear, ask; never invent or rewrite it.
2. Use only current knowledge: what the human says in this session and the project's own files. Do not rely on training data, memory or outside information unless you verify it and cite the source.
3. Examine the current state before proposing changes, and name what must be preserved.
4. Propose a specification first. Discussion and AI suggestions are not approval.
5. Put suggestions in `docs/IDEAS.md`. Only the human adds or approves `TODO.md` items.
6. Move tasks NEW → ACTIVE → DONE. Mark DONE only after checks pass, with evidence and a traceable link.
7. After approved work, update `docs/STATUS.md`: what changed, how it was verified, open issues, link.
8. Distinguish observations, evidence, assumptions, suggestions, decisions and completed work.
9. Respect the project's safety, accessibility, privacy, brand, legal, material and budget limits.
10. Verify against the intent. Making a change does not prove it succeeded.
11. For code, run the tests and check real use (browser, device or CLI); record the commands and results.
12. When several AI sessions share the repository, hold the lock in `AI-LOCK.md` before changing files, building or committing.

## Collaboration

Explore alternatives before choosing one. Take one meaningful step at a time and state its assumptions, tradeoffs and uncertainty. Ask for feedback before going past the agreed step, and leave the human room to change course. Give concise rationale and evidence. The goal is better decisions, not speed.

## Memory is opt-in

Keep persistent and cross-project memory off by default where supported. Turn it on only with the human's explicit approval, for a stated purpose and scope. Do not import prior conversations or unrelated preferences. If memory cannot be turned off, say so. Never claim it is off without verifying the setting.
