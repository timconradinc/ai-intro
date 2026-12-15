# Gemini CLI notes

Optional tips for Google's Gemini CLI; nothing else here depends on them. Google replaced Gemini CLI with Antigravity CLI for unpaid and Google One users on 18 June 2026; see [antigravity.google](https://antigravity.google). These notes don't cover Antigravity CLI.

**Reading AGENTS.md**

Gemini CLI doesn't read `AGENTS.md` by default. Add this to its settings.json:

```json
"context": {"fileName": ["AGENTS.md"]}
```

**Skills**

- **Superpowers**, with its brainstorming skill: `gemini extensions install https://github.com/obra/superpowers`. Update it with `gemini extensions update superpowers`.
- Any skill from a Git URL: `gemini skills install <url>`. Add `--scope workspace` to install it for the current project only.
- Inside Gemini, `/skills list` shows your skills, and `/skills enable <name>` or `/skills disable <name>` turns one on or off.
- Your own skills go in `~/.gemini/skills/<name>/SKILL.md` (just you) or `.gemini/skills/<name>/SKILL.md` in a project. `.agents/skills/` works in both places too. See [Google's skills guide](https://geminicli.com/docs/cli/using-agent-skills/).
- For skills.sh and the Playwright skill, see [Skills for any AI](../README.md#skills-for-any-ai).
