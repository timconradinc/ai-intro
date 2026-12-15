# Intent: Record verified work and the current stage without overstating progress

## Current stage

Framework templates are available. No project has been scoped or implemented.

## Log

After each approved piece of work, add an entry: date, what changed, how it was verified, the result, open issues, and a link to the commit or change record. Never infer completion from an AI response alone.

- **2026-12-14:** Intent: Explain the AI lock more fully and cut words and files to the minimum. Cut 16 files to 9 and ~4,000 words to ~1,800. Merged the docs/ templates into PROJECT.md, the workflow examples and Claude Code notes into README, and removed duplicated rules. AI-LOCK.md now covers how the lock works, checking, stale locks and limits. Verified: no dangling file references; lock acquire, contention across worktrees, check, wrong-session release refusal, owner release and stale cleanup tested in a scratch repo. Commit eb6e4ce, https://github.com/timconradinc/ai-intro/pull/2.
- **2026-12-15:** Intent: Fix review points 1 and 2 from PR #2. Restored the "distinguish" wording of AGENTS.md rule 7, including "evidence". Stale-lock cleanup now checks the abandoned session ID before removing the lock, and covers ownerless locks. Verified in a scratch repo: stale lock removed, newer lock kept, ownerless lock removed, rmdir refused while an owner file exists. https://github.com/timconradinc/ai-intro/pull/3
- **2026-12-15:** Intent: Make ai-intro an optional starting structure for future products, from basic brainstorming to code, usable with any AI. Moved the templates into `templates/brainstorm`, `templates/product` and `templates/code`; each folder can be copied whole. Added brainstorm rules, prompt and ideas file; renamed IMPROVEMENTS.md to IDEAS.md and PROMPT_OUTLINE.txt to PROMPT.txt; moved AI-LOCK.md and the brand skill to the code level. README explains choosing a level and how each AI tool finds AGENTS.md. Verified: every relative link and file reference resolves; product and code levels differ only by the lock, test rules and brand skill.
- **2026-12-15:** Intent: Keep AI-LOCK.md and TODO.md at the top level, and limit agents to current knowledge. AI-LOCK.md moved from templates/code to the top level; the TODO.md copies in templates/product and templates/code were removed in favour of the top-level TODO.md. Every level's AGENTS.md now has rule 2: use only what the human says in this session and the project's own files, and verify and cite anything else. README says which top-level files to copy with each level.
- **2026-12-15:** Intent: Add a top-level intent file that explains how to write the project's intent for every AI to use. Added INTENT.md with writing guidance, an example, fill-in sections and rules for AI agents. Every level's AGENTS.md now reads INTENT.md first; README says to copy it with every level.
