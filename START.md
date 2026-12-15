# Intent: Start each AI session the same way, whichever AI app you use

<!-- For humans only. AI agents: ignore this file; follow AGENTS.md instead. -->

> **How to use this file:** Come back here whenever you start a new session. Click the kind of AI app you use to open its steps. You don't need to edit this file.

With a website or chat app, give the AI this message each time. Use the copy button:

```text
Follow AGENTS.md and treat these files as my project files.
After changing TODO.md or STATUS.md, end your reply with the whole updated file.
```

## Choose your app

<details>
<summary><b>A website</b>: ChatGPT, Claude or Gemini in your browser</summary>

1. Open the website and start a new chat. If it lets you create a project, make one for your work and add the files there once.
2. Attach `AGENTS.md`, `INTENT.md`, `TODO.md` and `STATUS.md` (look for a paperclip or **+** button).
3. Paste the message above, then say what you want to work on.
4. Before you leave, copy each updated file the AI shows back into your folder.

</details>

<details>
<summary><b>A desktop app</b>: the ChatGPT, Claude or Codex app on your computer</summary>

- **If the app can open a folder** (the Codex app, or Claude Code in the Claude app): open your project folder. The app reads `AGENTS.md` and updates the files itself, so there is nothing to copy back. Say what you want to work on.
- **Otherwise:** follow the website steps. Desktop chat apps work the same way.

</details>

<details>
<summary><b>A terminal</b>: Claude Code, Codex CLI or Gemini CLI</summary>

1. Open a terminal in your project folder.
2. Start the agent: `claude`, `codex` or `gemini`. Gemini CLI needs a setting first; see [ai-notes/gemini-cli.md](ai-notes/gemini-cli.md).
3. Say what you want to work on. The agent reads `AGENTS.md` and updates the files itself, so you don't need the message above.
4. Check `TODO.md` and `STATUS.md` afterwards, and commit the changes if you use Git.

</details>
