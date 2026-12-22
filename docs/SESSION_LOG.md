# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-22

## State

- The App Store has 3.0.0. `make_it_urs` contains substantial unreleased work: Global Room, Explore, Tips
  and Tricks, the new home and settings, and phase dots.

## Active work

- Expo 54 to 58 upgrade on `upgrade/expo-58`. Handoff: `docs/work/expo-58.md`. SDK 58 is committed. Independent Tester verification is next.

## Next

1. Finish the Expo 58 upgrade, then the approved final cleanup, then Michael checks it on his iPhone before merge.
2. Add Storybook after the upgrade.
3. Plan a release later.
4. Later: session screen VoiceOver, contrast, and pause-hide issues in `IOS_STANDARDS.md`.

## Paused

- **Apple Health** ([PR #48](https://github.com/michael-d-abraham/JustBreatheBro/pull/48)): draft with
  conflicts. Built on the older settings sheet; update or rebuild is undecided.

## Waiting on Michael

- Should the home timer end a session, or be hidden until it does?
- Should a session pause when the app goes to the background?
- `interruptionMode: "doNotMix"` stops other audio, but `project.md` says "Does not stop your music!"
- The Terms of Service link in `SupportSheet.tsx` opens a YouTube video.

## Known broken

- SDK 58 launched on the iOS 27.3 simulator in Developer smoke. Independent Tester confirmation is still pending.
- Both Maestro flows look for the text "Relax", which is no longer on the home screen.
