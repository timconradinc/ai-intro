# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Intro: intent-led workflows

A few plain-text files that help you work with any AI, from brainstorming to code, while you stay in charge. Adapted from [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

## Quick start

Pick the path that fits you.

### Path 1: Chat only (no Git or coding tools)

1. **Download** [ai-intro as a ZIP file](https://github.com/timconradinc/ai-intro/archive/refs/heads/main.zip) and unzip it; you get a folder named `ai-intro-main`. No account is needed.
2. **Write your intent.** Right-click `INTENT.md` and open it with TextEdit (Mac) or Notepad (Windows). Replace the bracketed text on the first line with one sentence about what you want, and save.
3. **Start a chat** with any AI. Attach `AGENTS.md`, `INTENT.md`, `CONCEPTS.md`, `TODO.md` and `STATUS.md`, then copy this in with the copy button:

   ```text
   Follow AGENTS.md.
   Treat these files as
   my project files.
   Start STATUS.md with
   an empty log.
   When you change
   CONCEPTS.md, TODO.md
   or STATUS.md, show the
   whole updated file at
   the end of your reply.
   ```
4. **Save as you go.** Before closing the chat, copy each updated file back into your folder. Next time, attach the latest versions.

### Path 2: Working with the files (Git or a coding agent)

1. **Clone:**

   ```sh
   git clone https://github.com/timconradinc/ai-intro.git my-project
   ```
2. **Write your intent** in `INTENT.md`, and delete the old entries under "Log" in `STATUS.md`.
3. **Start your coding agent** in the folder. It reads `AGENTS.md` by itself; see [Using it with different AIs](#using-it-with-different-ais).
4. **Work together.** Grow big ideas in `CONCEPTS.md`, jot things to remember in `TODO.md`, and check `STATUS.md` to see what is really done. Use `AI-LOCK.md` when several AI sessions share the repository.

## How it works

**Intent → Examine → Specify → Approve → Execute → Verify → Learn.** The human states the outcome. The AI examines what exists, proposes options and success criteria, and waits for approval. It makes a small change, verifies it against the intent, and records the result. AI suggestions are proposals, never approvals.

## Files

- [INTENT.md](INTENT.md) (you write it): the outcome you want, the current state, constraints and success criteria. Every AI reads it first.
- [AGENTS.md](AGENTS.md) (you own it): the rules every AI follows, with sections for brainstorming and code.
- [CONCEPTS.md](CONCEPTS.md) (you and the AI): long-running concepts, improved over time and weighed in every proposal.
- [TODO.md](TODO.md) (you write it): things to look at or remember while the AI works. Approved work moves NEW → ACTIVE → DONE.
- [STATUS.md](STATUS.md) (the AI writes it): verified work and its evidence.
- [AI-LOCK.md](AI-LOCK.md) (code only): lets one AI edit at a time when several share a repository.

Only brainstorming? `INTENT.md`, `AGENTS.md` and `CONCEPTS.md` are enough. Every file starts with a short "How to use this file" note. In this repository, `INTENT.md` is a blank template; ai-intro's own intent is the line at the top of this README.

## Using it with different AIs

- **Chat AIs** (ChatGPT, Claude, Gemini on the web): follow [Path 1](#path-1-chat-only-no-git-or-coding-tools).
- **Coding agents:** Codex, Cursor and Copilot read `AGENTS.md` directly. Claude Code reads it when there is no `CLAUDE.md`; otherwise put `@AGENTS.md` in `CLAUDE.md`. Gemini CLI needs `"context": {"fileName": ["AGENTS.md"]}` in its settings.json. Tool behaviour changes often, so check each tool's documentation.

## Claude Code notes

- Browser checks: `claude mcp add -s project playwright -- npx @playwright/mcp@latest`
- Skills live in `.claude/skills/<name>/SKILL.md` and load only when relevant. Review third-party skills before installing them.
- Useful commands: `/model`, `/effort`, `/context`, `/compact`, `/memory`, `/permissions` (Shift-Tab cycles modes), `/statusline`, `/usage`.
