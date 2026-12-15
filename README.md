# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Intro: intent-led workflows

A few plain-text files that help you work with any AI, from brainstorming to code, while you stay in charge. Adapted from [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

## What you edit

Text in [square brackets] is a placeholder: replace it with your own words, or delete it. Each file opens with a "How to use this file" note, which you can keep or delete.

- **[INTENT.md](INTENT.md): you fill it in.** Replace the first line with your goal; the other sections are optional. The AI never edits it without your approval.
- **[TODO.md](TODO.md): you add items** under NEW, a few words each. The AI moves items to ACTIVE and DONE only once you approve the work.
- **[CONCEPTS.md](CONCEPTS.md): you and the AI both add.** Copy the concept block for each big idea. The AI adds below your words but never rewrites them.
- **[AGENTS.md](AGENTS.md): optional.** Edit any rule you disagree with; the AI follows your version.
- **[STATUS.md](STATUS.md): the AI writes it.** You only delete the old log entries when you start, then read it to see what is really done.
- **[AI-LOCK.md](AI-LOCK.md): no edits.** For code only. You act on it only to clear a lock after a crash (see its last section).
- **README.md: no edits.** It describes ai-intro and isn't needed in your project.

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

Only brainstorming? `INTENT.md`, `AGENTS.md` and `CONCEPTS.md` are enough. In this repository, `INTENT.md` is a blank template; ai-intro's own intent is the line at the top of this README.

## Using it with different AIs

- **Chat AIs** (ChatGPT, Claude, Gemini on the web): follow [Path 1](#path-1-chat-only-no-git-or-coding-tools).
- **Coding agents:** Codex, Cursor and Copilot read `AGENTS.md` directly. Claude Code reads it when there is no `CLAUDE.md`; otherwise put `@AGENTS.md` in `CLAUDE.md`. Gemini CLI needs `"context": {"fileName": ["AGENTS.md"]}` in its settings.json. Tool behaviour changes often, so check each tool's documentation.

## Claude Code notes

Optional tips for Claude Code users; nothing else here depends on them.

**Commands**

- `/model`: switch models.
- `/effort`: set how much reasoning effort Claude uses.
- `/context`: see how much of the context window is in use.
- `/compact`: summarize the conversation so far and drop the older detail, freeing up context. Try it at around 30% usage; that is a preference, not a rule.
- `/memory`: review memory settings. Turn auto memory off so details from one project don't leak into another (see "Memory is opt-in" in `AGENTS.md`).
- `/usage`: show your usage.
- `/permissions`: set what Claude may do without asking. **Shift-Tab** cycles through the permission modes.
- `/statusline`: set up the status line. For a context gauge, type:

  ```text
  /statusline please show a context usage bar with a percentage
  ```

**Skills and plugins (Claude Code only)**

These are add-ons for Claude Code, Anthropic's coding tool. Other AIs don't use them, and `AGENTS.md` works without them.

- **Superpowers:** a third-party collection of skills, from [github.com/obra/superpowers](https://github.com/obra/superpowers). Its brainstorming skill helps you explore an idea before anything is built; Claude uses it when you ask to brainstorm.
- **frontend-design:** Anthropic's plugin for designing user interfaces.

To install one, open Claude Code and type `/plugin`, then follow the menu to find the plugin by name. Or type the install command directly:

```text
/plugin install superpowers@anthropic-plugin-directory
/plugin install frontend-design@anthropic-plugin-directory
```

From a terminal, the same command is `claude plugin install <name>@anthropic-plugin-directory`. These names were checked on Claude Code 2.1.347; if a name isn't found, use the `/plugin` menu. Restart Claude Code if the new skills don't appear.

More skills are listed at [skills.sh](https://skills.sh). Review any third-party skill or plugin, and what it is allowed to do, before installing it.

- Your own project skills live in `.claude/skills/<name>/SKILL.md` and load only when relevant.
- Browser checks with Playwright: `claude mcp add -s project playwright -- npx @playwright/mcp@latest`

## Codex notes

Optional tips for OpenAI's Codex CLI, the counterpart to the Claude Code notes above. Codex reads `AGENTS.md` by itself, so you don't need `/init`, which creates a new `AGENTS.md` scaffold. Checked against Codex CLI 0.177.4 and [OpenAI's slash command list](https://developers.openai.com/codex/cli/slash-commands).

**Commands** (Claude Code equivalent in brackets)

- `/model`: choose the model and its reasoning effort (`/model` and `/effort`).
- `/status`: show session settings and token usage (`/context`).
- `/compact`: summarize the conversation to free up context (`/compact`).
- `/memories`: turn memory on or off. Keep it off unless you need it (`/memory`; see "Memory is opt-in" in `AGENTS.md`).
- `/usage`: show your account usage (`/usage`).
- `/permissions`: set what Codex may do without asking (`/permissions`).
- `/plan`: have Codex propose a plan before it changes anything, which matches rule 4 in `AGENTS.md`.
- `/statusline`: pick the footer items from a menu. Choose the context item for a usage gauge (`/statusline`).
- `/import`: bring over your Claude Code setup, projects and chats, if you already use Claude Code.

**Skills and plugins (Codex only)**

- **Superpowers** is also in Codex's official plugin marketplace, with the same brainstorming skill. In Codex, type `/plugins` and search for `superpowers`. From a terminal:

  ```sh
  codex plugin add superpowers@openai-curated
  ```

- **frontend-design** has no Codex plugin, but Codex skills use the same `SKILL.md` format, so you can copy Anthropic's skill (Apache 2.0 license) into your personal skills folder:

  ```sh
  mkdir -p ~/.codex/skills/frontend-design && cd ~/.codex/skills/frontend-design
  base=https://raw.githubusercontent.com/anthropics/claude-plugins-official/main/plugins/frontend-design/skills/frontend-design
  curl -fLO "$base/SKILL.md" && curl -fLO "$base/LICENSE.txt"
  ```

  Restart Codex, then check that it appears under `/skills`.
- Your own skills go in `~/.codex/skills/<name>/SKILL.md` (just you) or `.agents/skills/<name>/SKILL.md` in a repository (everyone who works on it). See [OpenAI's skills guide](https://developers.openai.com/codex/skills).
- Browser checks with Playwright: `codex mcp add playwright -- npx @playwright/mcp@latest`, then `/mcp` to confirm it's connected.
