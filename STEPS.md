# Intent: Take a project from idea to finished work, one approved step at a time

## AI-IGNORE

> **How to use this file:** This is the path the AI follows with you. It stops after every step, shows you the result and waits. Say "next" to go on, or say what to change. Copy this file and the `docs` folder into your project with `AGENTS.md` and `INTENT.md`. The files in `docs` start as blank forms, and the AI fills each one in when its step comes. To let the AI do several steps in a row, see [Pace](AGENTS.md#pace).
>
> The path is adapted from the branches of [Ed Donner's Accountable project](https://github.com/ed-donner/accountable/tree/main/docs), where each branch shows the project at the end of one stage. Here it works for any kind of project.

## Rules for every step

1. Say which step this is, what it will produce and what is needed from the human.
2. Do only this step. Fill in a file only when its step begins, and keep what is already filled in. For each change, copy `docs/changes/_template/` to a new folder named after the change. If a form is missing, create it with sensible headings.
3. Review the result against the step's **Done when** line. Fix what fails.
4. Show the result in plain words, say what was not checked, and wait, unless the human has set a wider [pace](AGENTS.md#pace).

If a later step shows that an earlier one was wrong, say so and go back to it. Do not quietly work around it. Skip a step only when the human agrees. A small, clear request is a single step: make the change, check it and show it.

## The steps

| Step | What happens | Done when |
| --- | --- | --- |
| 1. Set up | Read the rules and the intent. Look at what already exists. | The human agrees with the AI's summary of the goal and of what must stay the same. |
| 2. Plan | Agree on one change: the problem, the outcome, the limits and how to check success. | Someone else could tell from `intent.md` whether the change succeeded. |
| 3. Design | Describe the finished result and compare options. Then list the work in order, with risks and proof. | Every success check in `intent.md` has a matching proof in `plan.md`. |
| 4. Build | Follow the plan, one part at a time. | Every part is finished, or listed as not done with the reason. |
| 5. Check | Test real use, then review the whole change. | `review.md` has evidence for each success check and no open "must fix" items. |
| 6. Finish | The human accepts the change. Update the records. | `SPEC.md` and `STATUS.md` match what was really delivered. |
| 7. Improve | Look back at what went wrong and keep the lesson. | Each mistake is in `IMPROVE.md`, or has become a rule the human approved. |

Start the next change at step 2. Steps 8 and 9 are for later, when the first seven work well.

| Step | What happens | Done when |
| --- | --- | --- |
| 8. Work side by side | Several people or AIs each take one change. Agree first on what the changes share and the order they will be combined. | Each change was checked alone, and the combined result was checked again. |
| 9. Hand over more | The human sets a wider pace for the change. The AI runs steps 3 to 5 without stopping. A different AI or a fresh session reviews. The human still approves steps 2 and 6. | The human accepts the result using `review.md`, without redoing the work. |

## What the project looks like

These pictures show the files in use after each stage. Blank forms are left out.

**After step 1**

```text
your-project/
├── AGENTS.md            how the AI works with you
├── INTENT.md            the goal of the whole project
└── STEPS.md             this path
```

**After step 3**

```text
your-project/
├── AGENTS.md
├── INTENT.md
├── STEPS.md
└── docs/
    ├── SPEC.md          what the finished result should be
    └── changes/
        └── first-change/
            ├── intent.md    what this change is for
            └── plan.md      the work, in order
```

**After step 7**

```text
your-project/
├── AGENTS.md
├── INTENT.md
├── STEPS.md
├── STATUS.md            what was done and how it was checked
└── docs/
    ├── SPEC.md          what the project is today
    ├── STANDARDS.md     how good work looks here
    ├── REVIEW.md        what to check in this project
    ├── IMPROVE.md       lessons and mistakes seen once
    └── changes/
        └── first-change/
            ├── intent.md
            ├── plan.md
            └── review.md    what was checked and found
```

**From step 8**

```text
your-project/
├── ...                  everything above
├── AI-LOCK.md           when AIs share one code repository
└── docs/
    ├── SPEC.md          short summary and list of areas
    ├── specs/           one file per area, once SPEC.md gets long
    └── changes/
        ├── first-change/    finished, kept as a record
        ├── change-a/        one person or AI
        └── change-b/        another person or AI
```

## What to read

Read `docs/SPEC.md` and the folder of the current change. Finished changes are records: open one only when the current work needs it. When files disagree, the change's `intent.md` wins over `SPEC.md`, and `SPEC.md` wins over `plan.md`. Tell the human about the conflict and correct the file that was wrong. If a change conflicts with the project's `INTENT.md`, stop and ask.
