# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-23

## State

- The App Store has 3.0.0. `make_it_urs` has Expo 58 plus unreleased Global Room, Explore, Tips, home,
  settings, and phase dots. Stack and commands live in `ARCHITECTURE.md`.
- Agents run in Claude Code from `~/Dev/JustBreatheBro/`; simulator taps via `.mcp.json` servers.

## Next

1. Prove `xcode` MCP taps on session controls; record results in `PROJECT_KNOWLEDGE.md`.
2. Add Storybook.
3. Dev loop phases 2–4 ([plan](https://claude.ai/artifact/XwrC7xQwsuQV9ZEDz6NjhU)).
4. Plan a release later.
5. Later: session screen VoiceOver, contrast, and pause-hide issues in `IOS_STANDARDS.md`.

## Paused

- **Apple Health** ([PR #48](https://github.com/michael-d-abraham/JustBreatheBro/pull/48)): draft with
  conflicts. Built on the older settings sheet; update or rebuild is undecided.

## Waiting on Michael

- Merge backend PR #2 (CI; redeploys production), then require its `test` check on `main`.
- Should the home timer end a session, or be hidden until it does?
- Should a session pause when the app goes to the background?
- `interruptionMode: "doNotMix"` stops other audio, but `project.md` says "Does not stop your music!"
- The Terms of Service link in `SupportSheet.tsx` opens a YouTube video.
- Maestro cannot cover pause, resume or exit: the controls hide before its taps land. Add a test-only way to
  keep them visible, or stop hiding them while paused (a known gap in `IOS_STANDARDS.md`)?

## Known broken

- None known.
