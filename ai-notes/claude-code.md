# Claude Code notes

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

Review any third-party skill or plugin, and what it is allowed to do, before installing it. To find more skills and add the Playwright skill, see [Skills for any AI](../README.md#skills-for-any-ai).

**More skills**

- Anthropic's document skills (Word, PDF, PowerPoint, Excel): `/plugin marketplace add anthropics/skills`, then `/plugin install document-skills@anthropic-agent-skills`.
- Your own project skills live in `.claude/skills/<name>/SKILL.md` and load only when relevant.
- Alternative to the Playwright skill: add Playwright as a browser tool with `claude mcp add -s project playwright -- npx @playwright/mcp@latest`
