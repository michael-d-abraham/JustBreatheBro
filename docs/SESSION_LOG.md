# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-22

## State

- The App Store has 3.0.0. `make_it_urs` contains substantial unreleased work: Global Room, Explore, Tips
  and Tricks, the new home and settings, and phase dots.

## Active work

- Expo 54 to 58 upgrade on `upgrade/expo-58`. Plan: `docs/work/expo-58.md`. SDK 55 JS checks passed. Local `npm run ios` on SDK 55 fails because CLI 55 still looks for Simulator.app.

## Next

1. Finish the Expo 58 upgrade, then Michael checks it on his iPhone before merge.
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

- Local Xcode 27 builds close on iOS 27: UIScene life cycle is required. Test on iOS 18.6 or 26.5.
- Both Maestro flows look for the text "Relax", which is no longer on the home screen.
