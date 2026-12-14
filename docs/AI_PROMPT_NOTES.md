# AI Prompt Notes

Course repository: https://github.com/ed-donner/accountable

## Progressive disclosure

Keep core agent instructions short. Point to specialized documents and skills so the assistant can load relevant details when needed.

## Playwright

Microsoft browser automation tool. Add its MCP server to a Claude Code project:

```sh
claude mcp add -s project playwright -- npx @playwright/mcp@latest
```

## Skills

Skills are packaged instructions for specific tasks, typically organized as a directory containing SKILL.md and optional supporting files. Project skills can live in `.claude/skills/<skill-name>/SKILL.md`. Skills can be discovered automatically; their full instructions are generally loaded when relevant rather than inserted into every prompt.

Example source for a brand skill: https://github.com/ed-donner/accountable/blob/main/docs/BRAND.md

Explore https://skills.sh and the Superpowers brainstorming skill. Explore the frontend-design plugin. Review third-party skills and permissions before installation.

## Scopes

| Scope | Purpose |
| --- | --- |
| Managed | Organization or IT-managed policy |
| Local | Personal settings for this project, not shared |
| Project | Shared project settings |
| User | Personal settings across repositories |

## Claude Code commands

| Command | Purpose |
| --- | --- |
| `/model` | Switch models |
| `/effort` | Adjust reasoning effort |
| `/context` | Inspect context usage |
| `/memory` | Manage memory; review automatic memory settings to avoid unwanted persistence |
| `/usage` | View usage |
| `/permissions` | Review and set permissions |
| Shift-Tab | Cycle permission modes |
| `/compact` | Summarize conversation context |
| `/statusline` | Configure status line |

Status line request: `Please show a context usage bar with a percentage.`

Course note: consider compacting around 30% usage; this is a workflow preference, not a fixed technical requirement. Commands and settings may vary by installed Claude Code version.

## Project workflow

1. Write PROMPT_OUTLINE.txt.
2. Ask for a detailed specification before development.
3. Document intent, stack, brand and status.
4. Maintain AGENTS.md as the entry point.
5. Track only user-requested work in TODO.md, moving NEW to ACTIVE to DONE with implementation links.

## Human-created content

All human-created content must include an explicit `Intent: <description>` statement. Place it at the beginning of the content, using `# Intent: <description>` for Markdown or plain-text prompt files. Preserve the human's stated intent when editing or implementing their requests. If intent is missing or unclear, ask the human rather than inventing it.

## TODO as a human thinking space

The existing TODO.md structure intentionally creates a gap between capturing an idea and acting on it. The human adds ideas to NEW as they occur, without needing to specify, prioritize, or resolve them immediately. Adding an item to NEW is not authorization to start work. The human decides when to proceed; move the item to ACTIVE when authorized work starts, and to DONE when completed and verified, with a link to the change.

Keep TODO.md simple and unchanged: NEW, ACTIVE, DONE. Do not automatically expand, prioritize, or implement newly captured ideas. AI suggestions remain separate unless the human explicitly adopts them.

## Deliberate, model-independent collaboration

Use brainstorming and incremental reflection across AI providers and models; do not depend on a particular plugin or skill. Explore alternatives before settling on a solution. Work through one meaningful decision or step at a time, examining assumptions, evidence, tradeoffs, consequences and uncertainty. Give the human room to reconsider, ask questions, revise or abandon an idea. Ask for feedback before advancing beyond the agreed step; do not treat brainstorming as approval to implement. Offer concise explanations of decision rationale and evidence rather than requesting private model reasoning. Adapt the pace to the human's needs. The objective is better thinking and decisions, not simply faster completion. Keep new ideas separate from authorized work and preserve the human's stated Intent.

## Memory is opt-in

Across all AI agents, providers and models, persistent memory and cross-project or cross-conversation personalization should be disabled by default where supported. Enable them only with explicit human approval, for a defined purpose and scope. Do not silently import prior conversations, personal preferences or unrelated project information. Current-session context and explicitly supplied project documents remain available; they are distinct from persistent agent memory. If the platform cannot disable or isolate memory, disclose that limitation and let the human decide how to proceed. Do not claim memory has been disabled unless the setting is verified.
