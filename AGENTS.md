# Agent notes

## Agent skills

The design skill [impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0, v4.13.14; `LICENSE` and
`NOTICE.md` inside it) is vendored so every machine and every agent gets it from git:

- `.claude/skills/impeccable/`: the real skill (Claude Code and OpenCode read `.claude/skills/`).
- `.agents/skills/impeccable/SKILL.md`: a pointer to it for agents that read only `.agents/skills/`
  (Antigravity, Codex, Gemini CLI). No symlinks: Windows checkouts turn them into text files.
- Claude-only extras: `.claude/agents/impeccable-*.md` (helper subagents) and the design plugins in
  `.claude/settings.json` (frontend-design, ui-ux-pro-max).

`.gitignore` keeps the rest of `.claude/` (local settings, plans) untracked. The skill is excluded from
Prettier, ESLint and the pre-commit fixers, and `.gitattributes` marks it `-text` so Windows checkouts keep
upstream's line endings. Tailwind uses `source(none)`, so the skill's files never reach `tw.css`.

To update, replace `.claude/skills/impeccable/` with the new release and keep the pointer's `description` in
step with its `SKILL.md`.
