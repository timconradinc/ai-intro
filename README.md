# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Scaffold: intent-led workflows

A few plain-text files that help you work with any AI, from brainstorming to code, while you stay in charge. Adapted from [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

## What you edit

Text in [square brackets] is a placeholder: replace it with your own words, or delete it. Each file opens with a "How to use this file" note, which you can keep or delete.

- **[INTENT.md](INTENT.md): you fill it in.** Replace the first line with your goal; the other sections are optional. The AI never edits it without your approval.
- **[TODO.md](TODO.md): you add items** under NEW, a few words each. The AI moves items to ACTIVE and DONE only once you approve the work.
- **[AGENTS.md](AGENTS.md): optional.** Edit any rule you disagree with; the AI follows your version.
- **[STATUS.md](STATUS.md): the AI writes it.** You only delete the old log entries when you start, then read it to see what is really done.
- **[START.md](START.md): no edits.** Steps for starting each session, by kind of AI app.
- **[AI-LOCK.md](AI-LOCK.md): no edits.** For code only. You act on it only to clear a lock after a crash (see its last section).
- **[ai-notes/](ai-notes/): no edits, optional.** Tips for each AI app; leave the folder out of your project if you like.
- **README.md: no edits.** It describes ai-scaffold and isn't needed in your project.

## Memory

> [!IMPORTANT]
> **Check memory settings in each AI tool before you start.** Turn memory off wherever possible. [The scaffold’s rules](AGENTS.md#memory-is-opt-in) tell agents to keep conversations separate by default. They cannot enforce provider settings.
>
> Anyone with access to the project, including other AI tools, may read its files. Approve only what you want shared before saving a handoff in [SESSION.md](SESSION.md).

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
2. Start the agent by typing `claude`, `codex` or `gemini`. The first time, it asks you to sign in. Gemini CLI also needs the setting in [ai-notes/gemini-cli.md](ai-notes/gemini-cli.md).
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

1. **Get the files.** [Download them as a ZIP file](https://github.com/timconradinc/ai-scaffold/archive/refs/heads/main.zip) and unzip it (no account needed), or clone them:

   ```sh
   git clone https://github.com/timconradinc/ai-scaffold.git my-project
   ```
2. **Write your intent.** Right-click `INTENT.md` and open it with TextEdit (Mac) or Notepad (Windows). Replace the bracketed text on the first line with one sentence about what you want, and save.
3. **Clear the old log.** In `STATUS.md`, delete the entries under "Log"; they are ai-scaffold's own history.

Then, every time you work with an AI, open [START.md](START.md) and pick the kind of app you use.

## How it works

**Intent → Examine → Specify → Approve → Execute → Verify → Learn.** The human states the outcome. The AI examines what exists, proposes options and success criteria, and waits for approval. It makes a small change, verifies it against the intent, and records the result. AI suggestions are proposals, never approvals.

Only brainstorming? `INTENT.md` and `AGENTS.md` are enough. In this repository, `INTENT.md` is a blank template; ai-scaffold's own intent is the line at the top of this README.

## Using it with different AIs

- **Chat AIs** (ChatGPT, Claude, Gemini on the web): follow [START.md](START.md).
- **Coding agents:** Codex, Cursor and Copilot read `AGENTS.md` directly. Claude Code reads it when there is no `CLAUDE.md`; otherwise put `@AGENTS.md` in `CLAUDE.md`. Gemini CLI needs a setting first; see [ai-notes/gemini-cli.md](ai-notes/gemini-cli.md). Tips for each AI are in [ai-notes](ai-notes/). Tool behaviour changes often, so check each tool's documentation.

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

## Popular skills by AI

Each AI installs its own favourites differently, such as the Superpowers brainstorming skill. See [ai-notes](ai-notes/):

- [Claude Code](ai-notes/claude-code.md): commands, Superpowers, frontend-design, Anthropic's document skills.
- [Codex](ai-notes/codex.md): commands, Superpowers, frontend-design.
- [Gemini CLI](ai-notes/gemini-cli.md): reading AGENTS.md, Superpowers, skills.
- [Claude website or app](ai-notes/claude-website.md): turning skills on and uploading your own.
- ChatGPT and Gemini websites: not covered here.
