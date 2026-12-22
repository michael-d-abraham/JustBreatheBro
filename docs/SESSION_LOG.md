# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-21

## State

- The App Store has 3.0.0. `make_it_urs` contains substantial unreleased work: Global Room, Explore, Tips
  and Tricks, the new home and settings, and phase dots.

## Active work

- **`npm run ios` on Xcode 27.3** (`fix/npm-run-ios-xcode-27.3`): Expo 54 kept. Config plugin raises pod
  targets to 15.1; install patches the CLI for Device Hub. Tester is verifying `npm run ios` without
  waiting for Metro to exit. Nothing is committed.

## Next

1. Add Storybook (approved). Check it works with Expo 54 and Sentry's Metro config.

## Paused

- **Apple Health** ([PR #48](https://github.com/michael-d-abraham/JustBreatheBro/pull/48)): draft with
  conflicts. Built on the older settings sheet; update or rebuild is undecided.

## Waiting on Michael

- Should the home timer end a session, or be hidden until it does?
- Should a session pause when the app goes to the background?
- `interruptionMode: "doNotMix"` stops other audio, but `project.md` says "Does not stop your music!"
- The Terms of Service link in `SupportSheet.tsx` opens a YouTube video.

## Known broken

- `npm run ios` on Xcode 27.3 is unverified on this branch. Until then, `xcodebuild` with
  `IPHONEOS_DEPLOYMENT_TARGET=15.1` is the workaround.
- Both Maestro flows look for the text "Relax", which is no longer on the home screen.
