# Codex notes

Optional tips for OpenAI's Codex CLI, the counterpart to the [Claude Code notes](claude-code.md). Codex reads `AGENTS.md` by itself, so you don't need `/init`, which creates a new `AGENTS.md` scaffold. Checked against Codex CLI 0.177.4 and [OpenAI's slash command list](https://developers.openai.com/codex/cli/slash-commands).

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
- Alternative to the Playwright skill (see [Skills for any AI](../README.md#skills-for-any-ai)): add Playwright as a browser tool with `codex mcp add playwright -- npx @playwright/mcp@latest`, then `/mcp` to confirm it's connected.
