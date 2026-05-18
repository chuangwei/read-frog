---
name: source-plugin-commit-commands-clean-gone
description: Clean up local git branches whose upstream branches are marked gone.
---

# source-plugin-commit-commands-clean-gone

Use this skill when the user asks to run the migrated Claude plugin command `commit-commands/clean_gone`.

Inspect the repository before deleting anything:

1. Run `git branch -v` and identify branches marked `[gone]`.
2. Run `git worktree list` and identify worktrees attached to those gone branches.
3. Do not delete the current branch.
4. Remove attached worktrees for gone branches when they are not the repository root.
5. Delete only the local branches marked `[gone]`.
6. Report which worktrees and branches were removed.

If no branches are marked `[gone]`, report that no cleanup was needed.
