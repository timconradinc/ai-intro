# Intent: Let one AI edit at a time across linked Git worktrees

## Give this instruction to each AI

> Read AI-LOCK.md before editing. Acquire the shared lock before changing files, building or committing. If another session holds it, stay read-only and retry later. Release only your own lock when finished. Never clear another session’s lock.

This works when all agents follow the rule in the same local Git repository. Separate clones and computers do not share this lock.

## Acquire

Run from your worktree root. Replace the example agent and task with your name and the exact approved TODO.md item. Keep the session ID for release.

```sh
common=$(git rev-parse --path-format=absolute --git-common-dir) &&
lock="$common/agent-lock" &&
session=$(uuidgen) &&
mkdir "$lock" &&
printf 'agent: %s\nbranch: %s\nworktree: %s\ntask: %s\nsince: %s\nsession: %s\n' \
  "codex" "$(git branch --show-current)" "$PWD" "Replace with the TODO item" \
  "$(date -u '+%Y-%m-%dT%H:%M:%SZ')" "$session" > "$lock/owner" &&
printf 'Acquired by session %s\n' "$session"
```

Proceed only if you see your acquisition message. If the directory exists, even without an owner file, wait. Read `"$lock/owner"` to see who is working. Ask the human about abandoned locks.

Move the task from NEW to ACTIVE while holding the lock. After verification, move it to DONE with a link to the change. Leave unfinished work ACTIVE.

## Release

Use the same shell or restore the original session ID and lock path from your acquisition step. Never copy a session ID from the owner file to claim ownership.

```sh
test -n "$lock" && test -n "$session" &&
grep -Fxq "session: $session" "$lock/owner" &&
rm "$lock/owner" && rmdir "$lock"
```
