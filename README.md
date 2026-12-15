# Intent: Build a reusable, discipline-neutral framework for AI-assisted work

# AI Intro — Intent-Led Workflows

A set of reusable Markdown templates and process notes for **creating, examining, improving, and evaluating** work across disciplines. Inspired by the documentation approach in [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs), but not limited to software development.

Use the same core workflow for a software application, a physical product, a website, a service, a process, research, writing, or an existing product that needs improvement.

## The workflow

**Intent → Examine → Specify → Approve → Execute → Verify → Learn**

1. **Intent:** A human states the desired outcome and why it matters.
2. **Examine:** Understand the current state, evidence, users, strengths, failures, and constraints. For a new project, establish a baseline and relevant references instead.
3. **Specify:** Prepare proposed changes, acceptance criteria, alternatives, risks, and unresolved questions.
4. **Approve:** Human authorizes the scope before changes start.
5. **Execute:** Make an approved, manageable change; preserve what already works.
6. **Verify:** Check the result against evidence and success criteria, including real-world use where applicable.
7. **Learn:** Record results, remaining concerns, and potential next steps. Iterate only with appropriate human feedback.

**AI suggestions are proposals, not approvals.** Only user-supplied or explicitly user-approved items belong in `TODO.md`. Do not quietly expand the scope.

## Files

| File | Role |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Short agent entry point and global operating rules |
| [AI-LOCK.md](AI-LOCK.md) | Copyable instructions for letting one AI edit at a time across linked Git worktrees |
| [PROMPT_OUTLINE.txt](PROMPT_OUTLINE.txt) | Reusable prompt to request a specification before action |
| [TODO.md](TODO.md) | Human-authorized NEW → ACTIVE → DONE work |
| [docs/intent.md](docs/intent.md) | Desired result, problem, success criteria, and boundaries |
| [docs/CURRENT_STATE.md](docs/CURRENT_STATE.md) | Evidence-based assessment of what exists today |
| [docs/IMPROVEMENTS.md](docs/IMPROVEMENTS.md) | Ideas, tradeoffs, and proposals awaiting human approval |
| [docs/EVALUATION.md](docs/EVALUATION.md) | How to test and judge whether changes helped |
| [docs/CONSTRAINTS.md](docs/CONSTRAINTS.md) | Resources, materials, rules, budgets, accessibility, and limits |
| [docs/TECH_STACK.md](docs/TECH_STACK.md) | Technical choices **when relevant**; optional outside software |
| [docs/BRAND.md](docs/BRAND.md) | Visual language, voice, or product identity when relevant |
| [docs/STATUS.md](docs/STATUS.md) | Completed work, evidence, current stage, and blockers |
| [docs/WORKFLOWS.md](docs/WORKFLOWS.md) | Discipline-specific examples |
| [docs/AI_PROMPT_NOTES.md](docs/AI_PROMPT_NOTES.md) | Claude Code, MCP, skills, and prompting notes |

## Human-created content

Human-authored instructions and project submissions should begin with a clear `Intent:` statement, such as `# Intent: Improve the comfort of an existing chair`.

Preserve the human's stated intent. Do not manufacture or reinterpret it as approval. If a human-provided item lacks an explicit intent, identify that omission and request clarification before treating it as approved work.

## Reusing the framework

Copy the applicable files to a project. Keep the agent entry point short and link to detailed documents using progressive disclosure. The `docs/` files are templates, not claims that a particular project has already been evaluated.

Use `TECH_STACK.md` for code and infrastructure, or `CONSTRAINTS.md` for materials, production limits, regulations, service obligations, editorial standards, and other non-code requirements.

## Source and adaptation

The [Accountable course repository](https://github.com/ed-donner/accountable) uses separate intent, technology, brand, and status documents. Those are the inspiration for this repository's core organization. The cross-discipline workflow, current-state assessment, proposal gate, and evaluation templates here are adaptations for broader use.
