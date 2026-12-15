# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Intro: intent-led workflows

Optional starting structures for working with any AI, from brainstorming to code. Adapted from [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

**Intent → Examine → Specify → Approve → Execute → Verify → Learn.** The human states the outcome. The AI examines what exists, proposes options and success criteria, and waits for approval. It makes a small change, preserves what works, verifies against the intent, and records the result. AI suggestions are proposals, never approvals.

## Choose a level

Copy one folder's contents into your project, plus the top-level [INTENT.md](INTENT.md), which the human fills in and every AI reads first. For product and code, also copy the top-level [TODO.md](TODO.md); for code, also copy [AI-LOCK.md](AI-LOCK.md). Fill in the `Intent:` lines. Move up a level when you need to.

| Level | Use for | Adds |
| --- | --- | --- |
| [brainstorm](templates/brainstorm) | Exploring an idea; nothing built yet | `AGENTS.md`, `PROMPT.txt`, `docs/IDEAS.md` |
| [product](templates/product) | Any planned work: physical, service, writing, research | `docs/PROJECT.md`, `docs/STATUS.md`, plus top-level `TODO.md` |
| [code](templates/code) | Software, especially with several AI sessions | Test and lock rules, optional Claude brand skill, plus top-level `AI-LOCK.md` |

## Using it with different AIs

- **Chat AIs** (ChatGPT, Claude, Gemini on the web): paste `PROMPT.txt`, then the files the AI asks for.
- **Coding agents:** `AGENTS.md` holds the rules. Codex, Cursor and Copilot read it directly. Claude Code reads it when there is no `CLAUDE.md`; otherwise put `@AGENTS.md` in `CLAUDE.md`. Gemini CLI needs `"context": {"fileName": ["AGENTS.md"]}` in its settings.json. Tool behaviour changes often, so check each tool's documentation.

## How verification differs by discipline

| Work | Preserve | Verify by |
| --- | --- | --- |
| Physical product | Stability, look, useful features | Fit, comfort trials, safety, user feedback |
| Website or app | Core functions, data, user expectations | Real tasks on real devices, accessibility, not tests alone |
| Service or process | Compliance, human oversight | Time, errors, customer and staff experience against the baseline |
| Document | Facts, required disclosures, voice | Reader comprehension and factual accuracy |
| Research | Separation of evidence from hypothesis | Source quality, reproducibility, conflicting evidence |

## Claude Code notes

- Browser checks: `claude mcp add -s project playwright -- npx @playwright/mcp@latest`
- Skills live in `.claude/skills/<name>/SKILL.md` and load only when relevant. Review third-party skills before installing them.
- Useful commands: `/model`, `/effort`, `/context`, `/compact`, `/memory`, `/permissions` (Shift-Tab cycles modes), `/statusline`, `/usage`.
