---
name: source-plugin-commit-commands-commit
description: Create a single git commit from the current repository changes.
---

# source-plugin-commit-commands-commit

Use this skill when the user asks to run the migrated Claude plugin command `commit-commands/commit`.

Workflow:

1. Inspect `git status --short`, `git diff HEAD`, the current branch, and recent commits.
2. Determine the intended commit scope from the user's request and the changed files.
3. Stage only files that belong to that scope. Preserve unrelated user changes.
4. Create one focused commit with a concise message that matches the repository style.
5. Report the commit hash and message.

Do not push or open a pull request unless the user asks for that explicitly. If there is nothing to commit, or if the worktree contains ambiguous unrelated changes, stop and report the blocker instead of staging unrelated work.
