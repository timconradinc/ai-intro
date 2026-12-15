# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Intro: intent-led workflows

A minimal starting structure for working with any AI, from brainstorming to code. Adapted from [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

**Intent → Examine → Specify → Approve → Execute → Verify → Learn.** The human states the outcome. The AI examines what exists, proposes options and success criteria, and waits for approval. It makes a small change, verifies it against the intent, and records the result. AI suggestions are proposals, never approvals.

## Files

| File | Who writes it | Role |
| --- | --- | --- |
| [INTENT.md](INTENT.md) | Human | The outcome, current state, constraints and success criteria; read first |
| [AGENTS.md](AGENTS.md) | Human | Rules for every AI, with brainstorming and code sections |
| [CONCEPTS.md](CONCEPTS.md) | AI or human | Long-running concepts, improved over time; weighed in every proposal |
| [TODO.md](TODO.md) | Human | Things to look at or remember while the AI works; approved work moves NEW → ACTIVE → DONE |
| [STATUS.md](STATUS.md) | AI | Verified work and evidence |
| [AI-LOCK.md](AI-LOCK.md) | — | One AI editing at a time across Git worktrees |

## Quick start

1. **Get the files.** With Git: `git clone https://github.com/timconradinc/ai-intro.git my-project`. Without Git, see [No Git or coding tools](#no-git-or-coding-tools) below. For brainstorming, `INTENT.md`, `AGENTS.md` and `CONCEPTS.md` are enough. Add `TODO.md` and `STATUS.md` for planned work, and `AI-LOCK.md` when several AI sessions share a code repository.
2. **Write your intent** in `INTENT.md`. One sentence is enough to begin.
3. **Give the AI the rules.** A coding agent reads `AGENTS.md` by itself (see below). In a chat, paste `AGENTS.md` and `INTENT.md` at the start.
4. **Work together.** Grow big ideas in `CONCEPTS.md`, jot things to remember in `TODO.md`, and check `STATUS.md` to see what is really done.
5. **Clear the old log** in `STATUS.md` when you copy it; the entries there are ai-intro's own history.

### No Git or coding tools

You can use all of this with an ordinary chat AI and a few documents. The AI keeps the files up to date in the conversation, and you save its updates.

1. **Download the files.** On the [GitHub page](https://github.com/timconradinc/ai-intro), click the green **Code** button, then **Download ZIP**, and unzip it. No account is needed. Alternatively, open each file on GitHub, click **Raw**, and copy the text into a document.
2. **Fill in `INTENT.md`.** Any plain-text editor works (TextEdit in plain-text mode on a Mac, Notepad on Windows), or a document in Google Docs or Word.
3. **Start a chat** with any AI, and attach or paste `AGENTS.md`, `INTENT.md`, `CONCEPTS.md`, `TODO.md` and `STATUS.md`. If your AI lets you set up a project with saved files, add them there once so that every chat sees them.
4. **Ask the AI to keep the files for you.** Paste this at the start:
   > Treat these as my project's files and follow AGENTS.md. Whenever you change CONCEPTS.md, TODO.md or STATUS.md, show the complete updated file at the end of your reply.
5. **Save the updates.** Copy each updated file back into your copy before you close the chat. Next time, attach the latest versions.

You don't need `AI-LOCK.md` here: it is only for several AI sessions editing the same code.

Every file starts with a short "How to use this file" note. In this repository, `INTENT.md` is a blank template; ai-intro's own intent is the line at the top of this README.

## Using it with different AIs

- **Chat AIs** (ChatGPT, Claude, Gemini on the web): paste `AGENTS.md` and your filled-in `INTENT.md` at the start of the conversation.
- **Coding agents:** Codex, Cursor and Copilot read `AGENTS.md` directly. Claude Code reads it when there is no `CLAUDE.md`; otherwise put `@AGENTS.md` in `CLAUDE.md`. Gemini CLI needs `"context": {"fileName": ["AGENTS.md"]}` in its settings.json. Tool behaviour changes often, so check each tool's documentation.

## Claude Code notes

- Browser checks: `claude mcp add -s project playwright -- npx @playwright/mcp@latest`
- Skills live in `.claude/skills/<name>/SKILL.md` and load only when relevant. Review third-party skills before installing them.
- Useful commands: `/model`, `/effort`, `/context`, `/compact`, `/memory`, `/permissions` (Shift-Tab cycles modes), `/statusline`, `/usage`.
