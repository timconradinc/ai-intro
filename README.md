# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Intro: intent-led workflows

Markdown templates for creating, examining, improving and evaluating work in any discipline: software, physical products, services, writing, research. Adapted from [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

## Workflow

**Intent → Examine → Specify → Approve → Execute → Verify → Learn**

The human states the outcome. The AI examines what exists (or sets a baseline for new work), proposes a specification with alternatives and success criteria, and waits for approval. It makes a small change, preserves what already works, verifies against the intent, and records the result. AI suggestions are proposals, never approvals.

## Files

| File | Role |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Agent rules; the entry point |
| [AI-LOCK.md](AI-LOCK.md) | One AI editing at a time across Git worktrees |
| [PROMPT_OUTLINE.txt](PROMPT_OUTLINE.txt) | Prompt that asks for a specification before any action |
| [TODO.md](TODO.md) | Human-authorized work: NEW → ACTIVE → DONE |
| [docs/PROJECT.md](docs/PROJECT.md) | Intent, current state, constraints, scope, evaluation |
| [docs/IMPROVEMENTS.md](docs/IMPROVEMENTS.md) | Unapproved ideas and their tradeoffs |
| [docs/STATUS.md](docs/STATUS.md) | Verified work and evidence |

To reuse the framework, copy these files into a project and fill in `docs/PROJECT.md`. Every human-authored file starts with `# Intent: <description>`.

## How verification differs by discipline

| Work | Preserve | Verify by |
| --- | --- | --- |
| Physical product (e.g. a chair) | Stability, look, useful features | Fit, comfort trials, safety, user feedback |
| Website or app | Core functions, data, user expectations | Real tasks on real devices, accessibility, not tests alone |
| Service or process | Compliance, human oversight | Time, errors, customer and staff experience against the baseline |
| Document | Facts, required disclosures, voice | Reader comprehension and factual accuracy |
| Research | Separation of evidence from hypothesis | Source quality, reproducibility, conflicting evidence |

## Claude Code notes

- Add Playwright browser checks: `claude mcp add -s project playwright -- npx @playwright/mcp@latest`
- Skills live in `.claude/skills/<name>/SKILL.md` and load only when relevant. Review third-party skills before installing them.
- Useful commands: `/model`, `/effort`, `/context`, `/compact`, `/memory`, `/permissions` (Shift-Tab cycles modes), `/statusline`, `/usage`.
- Settings scopes: Managed (organization), User (all your repositories), Project (shared), Local (personal, this project).
