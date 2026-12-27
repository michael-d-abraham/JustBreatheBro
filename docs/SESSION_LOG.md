# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-26

## Goal

Get the next App Store release out.

## State

- The App Store has 3.0.0. `make_it_urs` has Expo 58 plus unreleased Global Room, Explore, Tips, home,
  settings, and phase dots. Stack and commands live in `ARCHITECTURE.md`.
- Agents run in Claude Code from `~/Dev/JustBreatheBro/Breath`, started with `claude-personal`; otherwise
  `.mcp.json` is not loaded. Simulator taps use its servers.

## Decided for this release (Michael, 2026-12-26; not built yet)

- Let other music keep playing.
- Pause the session when the app goes to the background.
- Hide the home timer until it can end a session.
- Keep the session controls visible while paused.
- Keep the screen awake during a session.

## Next

1. Agree the ordered release list with Michael. No code before his go-ahead.
2. Build the decisions above and the agreed release work.

## Later

- Storybook.
- Dev loop phases 2–4 ([plan](https://claude.ai/artifact/XwrC7xQwsuQV9ZEDz6NjhU)).

## Paused

- **Apple Health** ([PR #48](https://github.com/michael-d-abraham/JustBreatheBro/pull/48)): draft with
  conflicts. Built on the older settings sheet; update or rebuild is undecided.

## Waiting on Michael

- Go-ahead on the release list.
- The Terms of Service link in `SupportSheet.tsx` opens a YouTube video. It needs a real page.

## Known broken

- None known.
