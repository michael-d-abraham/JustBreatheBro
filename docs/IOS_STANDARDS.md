# iOS standards

Applies to new and changed code. Existing gaps are listed at the end; fix them only when in scope.

## Accessibility

- Every tappable element has an `accessibilityRole` and, unless its visible text is enough, an
  `accessibilityLabel`. Toggles and pickers expose `accessibilityState`.
- Touch targets are at least 44 × 44 pt. Use `hitSlop` when the visual is smaller.
- Decorative and looping motion respects Reduce Motion (`useReducedMotion`; see `GlobalRoomMap.tsx`). The
  breathing ring is the core guide: simplify it, do not remove it.
- Leave font scaling on, and check that larger text does not clip.
- Never rely on color, sound or haptics alone to convey a phase or state.
- Check text contrast in light and dark mode, and over each wallpaper.

## Layout and gestures

- Keep text and controls inside the safe area and clear of the keyboard. Backgrounds can reach the edges.
- Every control visibly responds to a press. There is no hover.
- Swiping back and swiping a sheet down work as iOS users expect. A custom gesture also needs a visible
  control that does the same thing.

## App lifecycle

- `inactive` also fires for Control Center and notifications. Treat it as "left the app" only on purpose.
- Every listener, timer and socket is released in the same effect that created it.
- Returning to the app must not replay cues, duplicate timers or show stale state.

| System | On `inactive` | On `background` | On return |
|---|---|---|---|
| Soundscape | Pauses | Pauses | Resumes if still enabled |
| Breathing cues | No new cues | No new cues | Cues continue |
| Global Room | Stays connected | Disconnects | Joins as a new session |
| Session clock, ring and haptics | Keep running | Pause | Stay paused, with controls showing, until the user resumes |

## Audio

- The audio mode is set once in `_layout.tsx`. It plays through the silent switch and uses `mixWithOthers`, so
  other apps' music keeps playing. Changing it is a product decision.
- Nothing plays in the background, so the app does not declare the background audio mode. `app.json` turns it
  off in the `expo-audio` plugin, which would otherwise add it back.
- Leaving a session stops the cues; the soundscape continues on home by design.

## Haptics

- Respect `settings.hapticsEnabled`, and handle devices without haptics quietly.
- Use the existing hooks. Do not call `expo-haptics` for session phases or room pulses directly.
- Pausing or leaving cancels pending pulses.

## Performance

- Animate with Reanimated shared values on the UI thread, not React state per frame.
- Keep the breathing screen's render tree light; no network or storage work during a session.
- Size images for their display, and use lists for long content.

## Using the device

For anyone checking the app, agent or human. An app is held in a hand, gets interrupted, and keeps its state;
do not test it like a web page. Tools are in "Driving the app" in `PROJECT_KNOWLEDGE.md`.

- **Act like a finger:** tap, swipe, hold and drag, including fast and repeated taps.
- **Look, act, wait, look again.** Let transitions settle and check the screen before the next step. Looping
  animations never finish, so wait for an element, not for stillness.
- **Find elements by label or `testID`,** not by guessed position.
- **Interrupt it:** leave mid-session, lock the phone, switch apps, and come back.
- **Try the extremes:** smallest iPhone, largest text, dark mode, Reduce Motion and VoiceOver.
- **Record video for motion.** A screenshot cannot show whether an animation feels right.
- **Fully close and reopen the app** before calling something fixed. Fast Refresh can hide startup and
  saved-data bugs.
- **Know the simulator's limits.** `REGRESSION_CHECKLIST.md` lists what needs a real iPhone.

## Release verification

- [ ] `npm run check` passes on the exact commit being released, and CI is green.
- [ ] `version` in `app.json` is raised. EAS manages the build number.
- [ ] Tier C passes on a real iPhone using a TestFlight or release build, not the dev client.
- [ ] A fresh install works, and upgrading over the App Store version keeps the technique, theme and wallpaper.
- [ ] VoiceOver, larger text, Reduce Motion, light and dark mode, small iPhone and iPad are checked.
- [ ] The backend still supports the App Store version already installed. See `PROJECT_KNOWLEDGE.md`.
- [ ] Privacy, Terms and support links open the right pages. No placeholder screens ship by accident.
- [ ] New permissions, data collection or native modules are reflected in the App Store privacy details.
- [ ] A test error reaches Sentry with the right version.
- [ ] The released version and commit are recorded in `PROJECT_KNOWLEDGE.md`.
- [ ] `PROJECT_KNOWLEDGE.md`, `ARCHITECTURE.md` and `SESSION_LOG.md` still match the code. Outdated entries
  are corrected or removed.

## Known gaps

- `BreathingSessionLayout.tsx`: the info button has no label or role, is 28 pt, and VoiceOver reads only
  "i". The settings button in `BreathingControls.tsx` has no VoiceOver label. Bottom session controls are
  hard to see against the dark pot.
- The session phase text ("Inhale", "Hold") is inside the `breathing.screen-tap` Pressable, so VoiceOver
  reads only "Toggle controls" and never the phase.
- Reduce Motion is handled only in the Global Room.
- `breathing.tsx` still reports backgrounding as a session exit to Sentry, though the session is only paused.
