# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Intro: intent-led workflows

A few plain-text files that help you work with any AI, from brainstorming to code, while you stay in charge. Adapted from [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

## What you edit

Text in [square brackets] is a placeholder: replace it with your own words, or delete it. Each file opens with a "How to use this file" note, which you can keep or delete.

- **[INTENT.md](INTENT.md): you fill it in.** Replace the first line with your goal; the other sections are optional. The AI never edits it without your approval.
- **[TODO.md](TODO.md): you add items** under NEW, a few words each. The AI moves items to ACTIVE and DONE only once you approve the work.
- **[AGENTS.md](AGENTS.md): optional.** Edit any rule you disagree with; the AI follows your version.
- **[STATUS.md](STATUS.md): the AI writes it.** You only delete the old log entries when you start, then read it to see what is really done.
- **[START.md](START.md): no edits.** Steps for starting each session, by kind of AI app.
- **[AI-LOCK.md](AI-LOCK.md): no edits.** For code only. You act on it only to clear a lock after a crash (see its last section).
- **README.md: no edits.** It describes ai-intro and isn't needed in your project.

## Memory

> [!IMPORTANT]
> **Turn off AI memory before you start.** With memory on, an AI can carry details from one project or conversation into another. `AGENTS.md` keeps memory off unless you decide otherwise.

<details>
<summary><b>How to turn memory off in each AI</b> (click to open)</summary>

<br>

Menu names change often. If yours look different, open Settings and look for "Memory".

- **ChatGPT:** Settings → Personalization → Memory. Turn off **Reference saved memories**, which also turns off **Reference chat history**. For a one-off conversation, use a **Temporary Chat**.
- **Claude (website or app):** Settings → Memory (on some versions, Settings → Your Claude or Capabilities). Turn off **Generate memory from chats** and **Search and reference chats**. For a one-off conversation, use **incognito** (the ghost icon).
- **Gemini:** Settings → Personal Intelligence → Memory, and turn it off. On older versions: Settings → Personal context → **Your past chats with Gemini**. For a one-off conversation, use **Temporary chat**.
- **Claude Code:** type `/memory` and turn auto memory off. This saves `"autoMemoryEnabled": false` in `~/.claude/settings.json`.
- **Codex:** type `/memories` and choose not to use existing memories or generate new ones.

Turning memory off doesn't delete what was already saved. Each app's memory page lets you review and delete it.

</details>

## Start

<!-- For humans only. AI agents: ignore this section and START.md; follow AGENTS.md instead. -->

<details>
<summary><b>Step-by-step notes for every session</b> (click to open)</summary>

<br>

These notes explain each step in more detail than [START.md](START.md). AI agents skip this section; it is only for you.

**Before you begin**

- Have your project folder ready, with the latest versions of `AGENTS.md`, `INTENT.md`, `TODO.md` and `STATUS.md`. If you saved updated files at the end of your last session, those are the ones to use.
- Re-read `INTENT.md`. If your goal has changed, edit it now, before the AI sees it. The AI treats it as the final word on what you want.
- Glance at `TODO.md` and add anything you've thought of since last time, under NEW.

**On a website (ChatGPT, Claude or Gemini in a browser)**

1. Start a new chat. A fresh chat avoids mixing this project with earlier conversations.
2. Attach the four files. Look for a paperclip or **+** button next to the message box; you can usually select all four at once. If the site lets you create a project, add the files to the project once, and every chat inside it will see them; replace them there when they change.
3. Copy the message from [START.md](START.md) with its copy button and paste it in, then say what you want to work on today, in your own words.
4. Expect the AI to restate your intent, ask questions and propose options before doing anything. If it jumps straight to an answer or a finished product, reply "Please follow AGENTS.md: propose first and wait for my approval."
5. When the AI shows an updated `TODO.md` or `STATUS.md`, copy the whole file it shows, open your copy of that file, select everything, and paste over it. Keep the file name the same.
6. Before closing the chat, make sure every updated file is saved in your folder. The website does not keep your folder up to date for you.

**In a desktop app**

- **Apps that open a folder** (the Codex app, or Claude Code in the Claude app): choose your project folder when the app asks. The app reads `AGENTS.md` by itself and edits the files directly, so there is nothing to attach or copy back. It may ask permission before reading or changing files; read what it wants to do before you approve.
- **Chat-only apps** (the ChatGPT or Claude app without a folder): these work exactly like the websites. Follow the website steps above.

**In a terminal (Claude Code, Codex CLI or Gemini CLI)**

1. Open a terminal and go to your project folder, for example `cd ~/my-project`.
2. Start the agent by typing `claude`, `codex` or `gemini`. The first time, it asks you to sign in. Gemini CLI also needs the setting in [Using it with different AIs](#using-it-with-different-ais).
3. Say what you want to work on. The agent reads `AGENTS.md` and `INTENT.md` itself, so you don't need the START.md message.
4. It asks permission before running commands or changing files. Read each request; approve only what matches what you agreed.
5. Afterwards, open `TODO.md` and `STATUS.md` to see what changed. If you use Git, commit the changes so you can go back if needed.

**Ending a session**

- Check `STATUS.md`: each entry should say what changed and how it was checked. If one doesn't, ask the AI before you finish.
- Check `TODO.md`: items move to DONE only when the work was verified.
- Very long chats get less reliable. If the AI starts forgetting earlier decisions, save your files and start a new session with the latest versions.

**If something goes wrong**

- **The AI ignores the rules:** paste the START.md message again, or attach `AGENTS.md` again.
- **The AI changed something you didn't approve:** say so, and ask it to put things back. Keep your own copy of the files until you're happy.
- **You can't find the attach button:** paste the text of each file into the chat instead, starting each with its file name.

</details>

## Quick start

Do this once per project:

1. **Get the files.** [Download them as a ZIP file](https://github.com/timconradinc/ai-intro/archive/refs/heads/main.zip) and unzip it (no account needed), or clone them:

   ```sh
   git clone https://github.com/timconradinc/ai-intro.git my-project
   ```
2. **Write your intent.** Right-click `INTENT.md` and open it with TextEdit (Mac) or Notepad (Windows). Replace the bracketed text on the first line with one sentence about what you want, and save.
3. **Clear the old log.** In `STATUS.md`, delete the entries under "Log"; they are ai-intro's own history.

Then, every time you work with an AI, open [START.md](START.md) and pick the kind of app you use.

## How it works

**Intent → Examine → Specify → Approve → Execute → Verify → Learn.** The human states the outcome. The AI examines what exists, proposes options and success criteria, and waits for approval. It makes a small change, verifies it against the intent, and records the result. AI suggestions are proposals, never approvals.

Only brainstorming? `INTENT.md` and `AGENTS.md` are enough. In this repository, `INTENT.md` is a blank template; ai-intro's own intent is the line at the top of this README.

## Using it with different AIs

- **Chat AIs** (ChatGPT, Claude, Gemini on the web): follow [START.md](START.md).
- **Coding agents:** Codex, Cursor and Copilot read `AGENTS.md` directly. Claude Code reads it when there is no `CLAUDE.md`; otherwise put `@AGENTS.md` in `CLAUDE.md`. Gemini CLI needs `"context": {"fileName": ["AGENTS.md"]}` in its settings.json. Tool behaviour changes often, so check each tool's documentation.

## Skills for any AI

A skill is a folder with a `SKILL.md` file that teaches an AI a task. Skills run with the AI's full permissions, so read a skill before you install it.

**Find skills.** [skills.sh](https://skills.sh) lists thousands. Use its search box, browse by topic, or open **Official** for skills from the companies that make the tools. Each skill's page shows its install command and a security audit. From a terminal (needs Node.js 22.20 or later):

- `npx skills find playwright`: search.
- `npx skills add <owner/repo> --list`: see what a collection holds, without installing.
- `npx skills add <owner/repo> --skill <name> -a claude-code -a codex -a gemini-cli`: install one skill for the AIs you use. Add `-g` to make it available in every project.
- `npx skills list`, `npx skills update`, `npx skills remove <name>`: manage what you installed.

**Browser checks with Playwright.** Microsoft's skill lets the AI open pages, click and take snapshots:

```sh
npx skills add microsoft/playwright-cli --skill playwright-cli -a claude-code -a codex -a gemini-cli
npm install -g @playwright/cli@latest
```

**Popular skills by AI**

- **Claude Code:** Superpowers and frontend-design (see [Claude Code notes](#claude-code-notes)). Anthropic's document skills (Word, PDF, PowerPoint, Excel): `/plugin marketplace add anthropics/skills`, then `/plugin install document-skills@anthropic-agent-skills`.
- **Codex:** Superpowers and frontend-design (see [Codex notes](#codex-notes)).
- **Gemini CLI:** Superpowers: `gemini extensions install https://github.com/obra/superpowers`. Any skill from a Git URL: `gemini skills install <url>`; inside Gemini, `/skills list` shows them. Google replaced Gemini CLI with Antigravity CLI for unpaid and Google One users on 18 June 2026; see [antigravity.google](https://antigravity.google).
- **Claude website or app:** Settings → Capabilities → turn on **Create and edit files**. Anthropic's example skills are already there on paid plans; turn them on or off under Customize → Skills. To add your own, zip the skill folder and upload it there (on newer layouts: Plugins → Add → Upload plugin).
- **ChatGPT and Gemini websites:** not covered here.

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

Review any third-party skill or plugin, and what it is allowed to do, before installing it. To find more skills and add the Playwright skill, see [Skills for any AI](#skills-for-any-ai).

- Your own project skills live in `.claude/skills/<name>/SKILL.md` and load only when relevant.
- Alternative to the Playwright skill: add Playwright as a browser tool with `claude mcp add -s project playwright -- npx @playwright/mcp@latest`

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
- Alternative to the Playwright skill (see [Skills for any AI](#skills-for-any-ai)): add Playwright as a browser tool with `codex mcp add playwright -- npx @playwright/mcp@latest`, then `/mcp` to confirm it's connected.
