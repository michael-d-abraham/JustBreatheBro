# Manual testing

Run the tier that matches the change. Report any tier you did not run.

| Tier | When | What |
|---|---|---|
| **A** | Every app code change | The 30-second check below |
| **B** | The change touches an area | A, plus that area's section |
| **C** | App Store release or large merge | Everything, on the simulator and a real iPhone |

| Area changed | Section | Real iPhone? |
|---|---|---|
| Session, timers, animation | 1 | For haptics |
| Settings, sheets, storage | 2 | No |
| Audio, app lifecycle | 3 | **Yes** |
| Scenes, wallpaper | 4 | No |
| Global Room | 5 | **Yes**, for haptics |
| Explore, archive | 6 | No |
| Navigation, routes | 7 | No |
| Docs, tests or tooling only | None; run `npm run check` | No |

The simulator cannot verify haptics, lock-screen audio, the silent switch or real speed. Judge smoothness on a
real iPhone in a release build. How to operate the app: "Using the device" in `IOS_STANDARDS.md`.

## Tier A: 30-second check

- [ ] The app opens to home with the wallpaper and technique name.
- [ ] **Start**: the ring animates, the phase label matches it, and the guide dots move.
- [ ] Tapping the screen shows the controls, which then hide.
- [ ] **Pause**: ring, phase label and guide dots freeze; no audio or haptics follow.
- [ ] **Resume**: continues from the frozen position, with nothing doubled.
- [ ] **Exit**: returns home cleanly, and the soundscape keeps playing.

---

## 1. Breathing session

### 1a. Start

- [ ] From the home screen, tap the start button.
- [ ] The breathing screen opens and the ring animation begins expanding immediately.
- [ ] The phase label (inhale / hold / exhale) matches the ring direction.
- [ ] Guide dots fill on inhale and empty on exhale.
- [ ] Inhale and exhale audio cues play at the correct phase transitions (if sound is on).
- [ ] Haptic pulses fire throughout each phase (if haptics is on).
- [ ] No duplicate audio triggers on the first inhale.

### 1b. Pause

- [ ] Tap the pause button mid-session.
- [ ] The ring animation freezes at its current position (no snap to start/end).
- [ ] The phase label and guide dots freeze with the ring.
- [ ] Audio stops immediately; no trailing cue sounds.
- [ ] Haptic pulses stop; no residual pulses after pause.
- [ ] The play button becomes visible.

### 1c. Resume

- [ ] Tap play after pausing.
- [ ] The ring continues from its frozen position — it does not restart from idle.
- [ ] The phase label and guide dots resume from the frozen position.
- [ ] Audio cues resume in sync with the current phase.
- [ ] Haptic pulses resume; they are not doubled on resume.
- [ ] Phase does not skip or jump on resume.
- [ ] Controls stay visible while paused, and hide again after resuming.
- [ ] Leave the app mid-session for a minute: on return it is paused at the same point. Control Center does not
  pause it.
- [ ] The screen stays on during a session and can sleep while paused (real iPhone).

### 1d. Exit

- [ ] Tap the back/exit button during a session.
- [ ] App navigates back to the home screen without freezing.
- [ ] The ring animation is not visible or animating on the home screen.
- [ ] Soundscape (if on) continues playing on the home screen.
- [ ] Breathing audio cues are silent after exit.
- [ ] Haptics stop after exit.
- [ ] Starting a new session after exit works correctly (no stale state).

---

## 2. Settings

### 2a. Open SettingsSheet (in-session)

- [ ] During an active session, open the settings sheet.
- [ ] The sheet slides up without crashing.
- [ ] Session ring animation continues running behind the sheet.
- [ ] Breathing audio and haptics continue while sheet is open.

### 2b. Change breathing technique

- [ ] On the home screen, open the technique dropdown.
- [ ] Select a different breathing technique (e.g. switch from Deep Breathing to Box Breathing).
- [ ] The selected technique name updates in the UI.
- [ ] Tap start — the new timing is used in session (4-4-4-4 for Box, etc.).
- [ ] Reopening the app retains the last-selected technique.

### 2c. Save settings changes

- [ ] Home menu → Settings → Sounds & Haptics: toggle sound off; start a session — no audio cues play.
- [ ] Toggle sound back on; start a session — cues play again.
- [ ] Toggle haptics off; start a session — no haptic pulses.
- [ ] Toggle haptics back on; start a session — pulses resume.
- [ ] Change theme (grounded / calm / uplifting) in Scenes; app and ring colors update.
- [ ] Force-quit and reopen: theme, wallpaper and technique persist. Sound, haptics, tone,
  soundscape and light/dark reset to defaults (current behavior, not a regression).

---

## 3. Audio

### 3a. Soundscape plays

- [ ] Open the app with soundscape enabled.
- [ ] Ambient soundscape audio begins playing within a few seconds of launch.
- [ ] Navigate between screens (home → breathing → home); soundscape continues uninterrupted.
- [ ] The correct soundscape plays after switching (dream / fuzzy / keys) in settings.
- [ ] Setting soundscape to "Off" silences ambient audio immediately.
- [ ] Enabling soundscape again resumes ambient audio.

### 3b. Audio stops correctly

- [ ] Lock the screen, send the app to the background, or switch to another app; ambient soundscape
  **pauses** while backgrounded (`useBackgroundSoundscape` AppState handler).
- [ ] Unlock / return to foreground; soundscape **resumes** from where it left off (if sound still
  enabled and soundscape is not "Off").
- [ ] Lock during a breathing session; it pauses, and no cue plays in the background or on return.
- [ ] Play music in another app, then open this app and start a session: the music keeps playing.
- [ ] Force-close the app; no audio continues playing.
- [ ] Take a call or let an alarm ring, and disconnect headphones mid-session: audio recovers, and nothing
  doubles or gets stuck.
- [ ] Hardware mute switch: soundscape should still play when foreground (`playsInSilentMode: true`).

---

## 4. Scenes (wallpaper / background)

### 4a. Wallpapers load

- [ ] Tap the tulip on home; the Scenes sheet opens.
- [ ] All scene tiles render correctly (no blank or broken image tiles).
- [ ] Tapping a tile applies the scene.

### 4b. Selection persists

- [ ] Select a new scene.
- [ ] Close the sheet — the selected wallpaper is applied.
- [ ] Close and reopen the app — the selected wallpaper is still applied.

---

## 5. Global Room (presence + pulses)

> Needs a backend that serves `/global` (deployed, or local via `EXPO_PUBLIC_BREATH_ROOM_WS_URL`).
> **Haptics and two-person checks need a physical device** (simulator has no haptics). The easiest
> second participant is a second device/simulator, or the local backend's `DEV_COUNTRY` env.

### 5a. Join

- [ ] Home → Connect page → tap **Join**. There is no room picker.
- [ ] The Global Room opens: faint world map, one pulse button, status text at the top.
- [ ] Status goes "Connecting…" → "Just you here for now" (or "N people here") with no error.
- [ ] **Your dot** is visible, accent-coloured and slightly larger than others.
- [ ] Alone in the room: tapping the pulse button shows your own ripple and **no** haptic.

### 5b. Two participants

- [ ] A second client appears as a dot within a second or two; the count updates on both.
- [ ] A pulse from one: sender sees their ripple; **receiver feels one soft tap** and sees a ripple at the sender's dot.
- [ ] Two pulses at nearly the same time → two ripples, but only one tap on the receiver.
- [ ] Pulse button rests (dim, "Pulse sent") for ~5 s after sending; tapping meanwhile does nothing.
- [ ] Second client leaves → its dot fades out dimly over ~20 s; count drops immediately.
- [ ] Haptics **off** in settings → receiver still sees ripples, feels nothing.
- [ ] Reduce Motion on → ripples are a gentle fade, not an expanding ring.

### 5c. Privacy

- [ ] The app never shows a location permission prompt.
- [ ] Dots are at country level (jittered) — never a street/city-exact position.
- [ ] Caption under the map says locations are approximate and nothing is saved.

### 5d. Connection lifecycle

- [ ] Airplane mode on → "Reconnecting…" + "Try now"; map empties. Off → rejoins with a fresh snapshot, **no replayed pulses**.
- [ ] First join after 15+ idle minutes: "Waking the room up…" appears, then it connects.
- [ ] Send app to background → return: reconnects as a new session; no stale dots.
- [ ] Control Center / notification pull-down (`inactive`) does **not** drop the connection.
- [ ] Back button → home; no WebSocket errors, no leftover haptics; solo breathing still starts and runs normally.
- [ ] Leave and rejoin repeatedly (5×) → still exactly one dot for you, no duplicated ripples.
- [ ] Soundscape is unaffected throughout (the Global Room plays no audio of its own).

---

## 6. Explore and Tips

- [ ] Home → Explore loads featured videos and articles without a blank state.
- [ ] Tapping an item opens its link.
- [ ] Home menu → Tips and tricks: list, detail and back all work.

---

## 7. Navigation

- [ ] Swiping and the bottom bar both move between Connect, Meditate and Explore.
- [ ] Scenes and Settings open, close and reopen; Settings sub-screens go back correctly.
- [ ] Deep links `/scenes` and `/support` redirect to home.
