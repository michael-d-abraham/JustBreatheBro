# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-21

## State

- The App Store has 3.0.0. `make_it_urs` contains substantial unreleased work: Global Room, Explore, Tips
  and Tricks, the new home and settings, and phase dots.

## Active work

- **Agent roles** (`chore/agent-roles`): four roles replace the old three. In a PR into `make_it_urs`.

## Next

1. Fix `npm run ios` on Xcode 27.3, as the first trial of the roles. Proposed; Michael has not said go.
2. Add Storybook (approved). Check it works with Expo 54 and Sentry's Metro config.

## Paused

- **Apple Health** ([PR #48](https://github.com/michael-d-abraham/JustBreatheBro/pull/48)): draft with
  conflicts. Built on the older settings sheet, and needs a native rebuild and iPhone test. Update or
  rebuild it: undecided.

## Waiting on Michael

- Should the home timer end a session, or be hidden until it does?
- Should a session pause when the app goes to the background?
- `interruptionMode: "doNotMix"` stops other audio, but `project.md` says "Does not stop your music!"
- The Terms of Service link in `SupportSheet.tsx` opens a YouTube video.

## Known broken

- `npm run ios` on Xcode 27.3: Expo cannot find the Simulator app, and five pods target iOS versions below
  15.0. Building with `xcodebuild` and `IPHONEOS_DEPLOYMENT_TARGET=15.1` works for now.
- Both Maestro flows look for the text "Relax", which is no longer on the home screen.
