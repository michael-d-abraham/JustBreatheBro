# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-26
**Goal:** get the next App Store release out.

## State

- The App Store has 3.0.0. `make_it_urs` is 3.1.0, with the planned code finished: Expo 58, Global Room,
  Explore, Tips, home, settings, phase dots, new session behavior, VoiceOver, and EAS Update. Stack and commands live in `ARCHITECTURE.md`.
- Agents run in Claude Code from `~/Dev/JustBreatheBro/Breath`, started with `claude-personal`; otherwise
  `.mcp.json` is not loaded. Simulator taps use its servers.

## When getting ready to release 3.1.0 (still in development)

1. Michael: check the App Store privacy answers against the new policy, since the Global Room uses country.
2. Michael: set up free Namecheap forwarding for `hello@breathbro.app`, then confirm a test email arrives.
3. Production build on Expo 58, the first one, then TestFlight (Michael approves both).
4. Tier C on a real iPhone, plus: screen stays awake, music mixes, spoken phases, a feedback email, one EAS Update.
5. "Release verification" in `IOS_STANDARDS.md`. The minimum iOS rises from 15.1 to 16.4.

## Later

- Storybook, then dev loop phases 2–4 ([plan](https://claude.ai/artifact/XwrC7xQwsuQV9ZEDz6NjhU)).

## Paused

- **Apple Health** ([PR #48](https://github.com/michael-d-abraham/JustBreatheBro/pull/48)): draft with
  conflicts. Built on the older settings sheet; update or rebuild is undecided.

## Waiting on Michael

- Revoke the Sentry token that is public on the `old-main-backup` branch, and replace it locally and in EAS.
- Just before release: merge the privacy policy update (`brethbro-privacy` PR #1), which publishes it.

## Known broken

- None known.
