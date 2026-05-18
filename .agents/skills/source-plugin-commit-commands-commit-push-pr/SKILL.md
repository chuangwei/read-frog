---
name: source-plugin-commit-commands-commit-push-pr
description: Create a branch if needed, commit current changes, push, and open a pull request.
---

# source-plugin-commit-commands-commit-push-pr

Use this skill when the user asks to run the migrated Claude plugin command `commit-commands/commit-push-pr`.

Workflow:

1. Inspect `git status --short`, `git diff HEAD`, and the current branch.
2. If the current branch is `main` or `master`, create a new branch. Use the `codex/` prefix unless the user requested a different branch name.
3. Stage only changes that belong to the user's request. Preserve unrelated user changes.
4. Create a single focused commit with a concise message.
5. Push the branch to the default remote.
6. Open a pull request with a clear title and body.

Use the available git and GitHub tooling in this session. If there is nothing to commit, or if unrelated changes make the commit scope ambiguous, stop and report the blocker instead of staging unrelated work.
