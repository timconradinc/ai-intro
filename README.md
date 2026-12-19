# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Scaffold: intent-led workflows

## For any AI

Read [INTENT.md](INTENT.md) first. In this repository it is a blank starter template. The first line of this README states the intent for ai-scaffold itself.

Follow [AGENTS.md](AGENTS.md). Skip sections headed `AI-IGNORE` and their subsections. Examine the relevant files and compare what exists with the stated goal. Explain what works, what is missing and what must be preserved. Distinguish evidence from assumptions and recommend one next step. A request for analysis alone does not authorize changes.

# AI-IGNORE

Everything below this heading is for people. The [AI instructions](AGENTS.md#human-only-content) tell agents to skip this section. You can leave it in place.

AI Scaffold helps you describe a goal, explore one decision at a time and review the result before moving on. Adapted from [Ed Donner’s Accountable project](https://github.com/ed-donner/accountable/tree/main/docs).

## Quick start

**Two files, one edit.** You can start with an unfinished idea.

1. Copy [AGENTS.md](AGENTS.md) and [INTENT.md](INTENT.md) into your project. If you [download the ZIP](https://github.com/timconradinc/ai-scaffold/archive/refs/heads/main.zip), take just those two files. Keep any existing project instructions and review differences before merging them.
2. Replace the bracketed text on the first line of your copy of `INTENT.md`. For example, `# Intent: Help first-time visitors find the community garden without getting lost.` Leave the rest alone.
3. Check [memory settings](#memory) in your AI tool. Give it access to both files or attach them to a chat. Try this first message.

> Read AGENTS.md and INTENT.md. Tell me what you understand about my goal. Help me explore one decision at a time. Explain why it matters and wait for my answer before moving on.

## How it works

Start with a conversation. The AI should check what already exists, explain what needs to stay the same and suggest a next step. You can change direction or ask for alternatives. Once you approve the work, the AI should make the agreed change, check it against your goal and report anything it could not verify.

## What you edit

You own the goal in [INTENT.md](INTENT.md) and can change the working rules in [AGENTS.md](AGENTS.md). Add other files only when they help. Ask the AI to create a blank project record when you need one. This repository’s [STATUS.md](STATUS.md) contains the scaffold’s own history.

| When you want to… | File | How to use it |
| --- | --- | --- |
| Go step by step | [STEPS.md](STEPS.md) | Copy it with the [docs](docs/) folder. The AI stops after each step and waits for you. Change the pace in [AGENTS.md](AGENTS.md#pace). |
| Track ideas | [TODO.md](TODO.md) | Add a few words under NEW. Brainstorm there. Move to ACTIVE when approved work begins and DONE after verification. |
| Track results | [STATUS.md](STATUS.md) | Have the AI record what changed, how it was checked and what remains open. |
| Resume a discussion | [SESSION.md](SESSION.md) | Approve a short summary of decisions, proposals, open questions and the next step before saving it. |
| Use Claude Code | [CLAUDE.md](CLAUDE.md) | See how this project references the shared rules with `@AGENTS.md`. Preserve any existing Claude instructions. |
| Coordinate several coding sessions | [AI-LOCK.md](AI-LOCK.md) | Have each session follow the shared lock instructions before editing, building or committing. |

## Using it with different AIs

See [START.md](START.md) for session prompts and [ai-notes](ai-notes/) for tool-specific guidance. When switching tools, share only the project files you want the next tool to read.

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
