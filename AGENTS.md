# JustBreatheBro: agent entry point

Mindfulness and breathing app. Expo + React Native + TypeScript; iOS is live, Android is not.
Guided breathing sessions, ambient soundscapes, Scenes, Explore content, and the Global Room.

This is the only project file loaded automatically (Claude Code loads it through `CLAUDE.md`, which
imports it). Read further only when the task needs it.

## Where knowledge lives

Each fact has one owner. Update the owner; link to it from elsewhere instead of copying.
Read `docs/SESSION_LOG.md` at session start, then open only the owner for the fact you need.

| Need | Owner |
|---|---|
| What is happening now, blockers, waiting decisions | `docs/SESSION_LOG.md` |
| Roles, workflow paths, approvals, handoffs, starting/ending sessions | `docs/DEV_SESSION.md` |
| Stack, commands, code map, critical-system invariants, conventions | `docs/ARCHITECTURE.md` |
| Accessibility, layout, lifecycle, audio, haptics, performance, using the device, release | `docs/IOS_STANDARDS.md` |
| Settled decisions, backend, persistence, how to drive the simulator, tooling quirks | `docs/PROJECT_KNOWLEDGE.md` |
| Manual testing tiers A/B/C | `docs/REGRESSION_CHECKLIST.md` |
| Simulator UI flows | `docs/MAESTRO.md` |
| Sheets and settings UI | `.claude/rules/bottom-sheet-tokens.md`, `settings-screen-template.md` |
| Original product vision | `project.md` |
| Public project intro | `README.md` |

`docs/archive/` is history, not guidance. `docs/work/` is a temporary brief for unfinished work; delete it
before merge after lasting facts move to their owners. If a doc and the code disagree, trust the code and
fix the doc.

## Sessions

"Start up a session" and "end session" (or close variants, such as "Mr Claude start up a session") mean:
follow `docs/DEV_SESSION.md`. In this repo that protocol replaces any personal or global session skill; do
not create `.claude/handoff.md` or a second log.

Roles: **Overseer** (plans, delegates, reviews), **Prototyper** (design), **Developer** (production code),
**Tester** (independent checks). If you were launched as one, follow your handoff. If no role is given, do
a small, clear task directly; for anything larger, suggest an `/overseer` session.

## Rules

1. Make small changes that match existing patterns. No drive-by refactors.
2. No new dependencies or architecture patterns without approval.
3. Search before using an API, path or hook signature. Do not invent them.
4. Fix causes, not symptoms.
5. Follow "What Michael approves" in `docs/DEV_SESSION.md` before you commit, push or merge. Always ask
   about product behavior, releases, secrets, settings and spending. Merging the backend repo's `main`
   deploys it to production.
6. `app/_deprecated/` is frozen. Unused-looking code may be a hidden feature: ask before removing it.

**Git:** the home base is `make_it_urs` ("make it urs"). Branch from it, and diff and open PRs
against it. `main` is legacy.

## Never break

- No duplicate timers or intervals across re-renders.
- Session start, pause, resume and stop are safe to call repeatedly.
- Stop, unmount and navigating away release timers, audio, haptics and animation.
- Re-renders never retrigger audio or haptic cues.
- One soundscape player, mounted in `app/_layout.tsx`.
- Sheets use `BaseBottomSheet`; no new modal systems.
- Existing storage keys never change.
- The Global Room never asks for location or stores positions.

Read the matching section of `docs/ARCHITECTURE.md` before editing session hooks, audio, haptics, the
Global Room, sheets or storage.

## Commands

The stack and the exact install, run, check, and build commands live in `docs/ARCHITECTURE.md`.

| Command | Use |
|---|---|
| `npm run check` | Lint, type check and tests. CI runs the same command |
| `npm run session:ios` | Metro for daily work |
| `npm run ios` | Native rebuild: first install, native dependency or `app.json` change |

## Definition of done

- [ ] The objective is met and nothing outside its scope changed.
- [ ] `npm run check` exits 0 with no new lint warnings.
- [ ] Logic changes have tests; a bug fix has a test that would have caught it, where practical.
- [ ] The manual tier for the area was run, or reported as **not run**. Never imply otherwise.
- [ ] UI changes meet `docs/IOS_STANDARDS.md`.
- [ ] Any doc the change made wrong is corrected.
- [ ] The report states what changed, what was verified, and what remains.
