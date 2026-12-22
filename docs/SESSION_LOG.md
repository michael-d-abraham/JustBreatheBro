# Current context

A snapshot, not a history or a task list. Replace entries as they change and keep it under 40 lines.
Tasks belong in GitHub, lasting facts in `PROJECT_KNOWLEDGE.md`, and past work in git.

**Updated:** 2026-12-21

## State

- The App Store has 3.0.0. `make_it_urs` contains substantial unreleased work: Global Room, Explore, Tips
  and Tricks, the new home and settings, and phase dots.

## Active work

- None.

## Next

1. Add Storybook (approved). Check it works with Expo 54 and Sentry's Metro config.
2. Ship the finished Expo 54 work. Then upgrade to Expo 58 as its own project before April 2027.
3. Later: session screen VoiceOver, contrast, and pause-hide issues in `IOS_STANDARDS.md`.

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
