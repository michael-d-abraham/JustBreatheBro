# Architecture

How the app is built, what must not break, and how code is written. Read the section you need.

**Stack:** Expo 58, React Native 0.88, expo-router, Reanimated 4, react-native-svg, expo-audio,
expo-haptics, AsyncStorage, `@gorhom/bottom-sheet`, Sentry. New Architecture is always on in Expo 55 and
later. React Compiler is on. Minimum iOS is 16.4. Local work uses Node 24 and Xcode 27. CI stays on Node 22.

| Package | Purpose |
|---|---|
| `expo` / `react-native` | App runtime |
| `expo-router` | Navigation and routes |
| `expo-dev-client` | Local development builds |
| `expo-audio` / `expo-haptics` | Session sound and haptics |
| `expo-keep-awake` | Keeps the screen on while a session runs |
| `react-native-reanimated` / `react-native-worklets` | Session animation |
| `react-native-svg` | Gradients, ring, Global Room map |
| `@gorhom/bottom-sheet` | Sheets |
| `@react-native-async-storage/async-storage` | Saved settings |
| `@sentry/react-native` | Crash and error reports |
| `dotted-map` | Generates `constants/worldMap.ts`; not shipped in the app |

`./plugins/withIosPodDeploymentTarget` raises every pod, including resource bundles, to iOS 16.4.

| Command | Use |
|---|---|
| `npm install` | Install packages |
| `npm run session:ios` | Metro for daily work |
| `npm run ios` | Native rebuild: first install, native dependency, or `app.json` change |
| `npm run check` | Lint, type check, and tests |
| `npx expo-doctor` | Expo dependency check. Sentry newer than `~8.28.1` is expected |

## Code map

| Area | Start here |
|---|---|
| Root: Sentry, audio mode, providers, stack | `app/_layout.tsx` |
| Home: three pages, Connect / Meditate / Explore | `app/index.tsx`, `components/HomeNavigation.tsx`, `Home*.tsx` |
| Breathing session | `app/breathing.tsx` → `BreathingSessionLayout`, `BreathingRing`, `BreathingControls` |
| Phase dots | `components/BreathingPhaseDots.tsx`, `lib/breathingPhaseDots.ts` |
| Scenes: appearance, theme, soundscape, wallpaper | `components/ScenesSheet.tsx` |
| Home settings menu and its sub-screens | `components/SupportSheet.tsx` |
| In-session settings | `components/SettingsSheet.tsx` |
| Explore, Tips and Tricks | `components/learn/`, `lib/learnContent.ts`, `lib/appTipsContent.ts` |
| Global Room | `app/global_room.tsx`, `hooks/useGlobalPresence.ts` |
| Sheet opening and closing on home | `hooks/useBreathingSheets.ts` |
| App settings and wallpaper (not visual tokens) | `contexts/appSettingsContext.tsx` |
| Current technique and chosen session length | `contexts/breathingContext.tsx` |
| Visual tokens | `components/Theme.tsx` (`useTheme`), `modeTokens.ts`, `themeAccentTokens.ts` |
| Storage and default techniques | `lib/storage.ts` |
| Archive content | `lib/informationArchive.ts` and `.json` |
| Wallpapers | `constants/wallpapers.ts` (never redefine inline) |
| Analytics | `utils/sentryTracking.ts` |

**Routes:** `/`, `/breathing` and `/global_room` are live. `/scenes` and `/support` only redirect home.
`/informationarchive` works but nothing in the app links to it. Before removing a route, search for
`router.push`, `router.replace` and `<Link`, and consider deep links (scheme `breath://`).

**Not connected yet:** the home timer is saved but hidden (`HOME_TIMER_ENABLED`), because `breathing.tsx` does
not read it. Profile, About Me, Reminders, Apple Health,
Quotes and App Icon are hidden on purpose. `app/_deprecated/` is frozen; it holds the dormant custom-pattern
builder `breathsetup.tsx` and the old exercises screen `exercises.tsx`.

## Critical systems

### Breathing session

`useBreathingCycle` is the only clock. `breathing.tsx` forwards each `onPhaseChange` to
`useBreathingAnimation`, `useBreathingAudio` and `useBreathingHaptics`.

- The cycle uses a 1-second `setTimeout` for the countdown, and an async `sleep()` tied to a generation
  ref to advance phases. Changes must explain how they avoid drift, duplicate scheduling and stuck states.
- Haptics also use a generation ref, so stale pulses cannot fire after cancel.
- `useBreathingAudio` always creates two `useAudioPlayer` instances. "Off" still loads a placeholder.
  Never make the number of hook calls conditional.
- Resume continues from the frozen position and remaining time. `sleep()` measures un-paused time, so time spent
  paused or suspended by iOS never counts.
- `useAppBackground` pauses the session on `background`, never on `inactive`.

### Soundscape

`useBackgroundSoundscape` is mounted once, through `BackgroundSoundscapePlayer` in `_layout.tsx`, and
survives navigation. Expected background behavior is in `IOS_STANDARDS.md`.

### Global Room

Presence and pulses over one WebSocket to `/global`. The protocol is specified in the backend repo
(`server/GLOBAL_PRESENCE.md`) and mirrored in `lib/globalPresenceProtocol.ts`.

- **The server owns presence and pulses.** No client breathing clock, countdown or audio. Your own pulse
  ripples only when the server echoes it.
- **A connection is a session.** Reconnecting gives a new id and snapshot. State clears whenever the
  socket is not `connected`, and nothing is replayed.
- **Slow start:** the server sleeps when idle and takes about 13 seconds to wake. After 4 seconds the room says
  so; an attempt with no answer after 30 seconds is dropped and retried.
- **Teardown:** unmount, `enabled=false` (screen unfocused) and app `background` release the socket, retry
  timer, listener and the single expiry timer. `inactive` does not disconnect.
- **Privacy:** no device location, precise coordinates, persistent ids or coordinate logging. The server
  assigns coarse, country-level positions. Departed dots fade within 20 seconds.
- **Haptics:** one soft tap per incoming pulse through `useGlobalPulseHaptics`. Skipped for your own
  pulse or when haptics are off; overlapping pulses within 350 ms merge. Do not use `useBreathingHaptics`.
- **Decoding:** `decodeGlobalMessage` never throws. Unknown or malformed frames are dropped.
- **Design:** colors come only from `globalRoomPalette(mode, accent)`. The map sits directly on an opaque
  `tokens.sceneBackground`, with no wallpaper or container. `GlobalRoomMap` is presentational.
- `constants/worldMap.ts` is generated by `npm run generate:world-map` (dotted-map Mercator). Do not edit it.

### Bottom sheets

Every sheet is built on `BaseBottomSheet`. Styling rules in `.claude/rules/` load when a matching file is read.

### Storage

App keys live in `lib/storage.ts`: `breathing_exercises`, `current_exercise`, `background_image`,
`animation_theme`, `session_duration_minutes`. The archive's `information_archive` key lives in
`lib/informationArchive.ts`. Add new keys to `lib/storage.ts` with get/save wrappers.

## Services

- **Sentry:** set up in `_layout.tsx`. `beforeSend` strips personal data; keep it that way.
- **WebSocket backend:** separate repo, hosted on Render. URLs come from `lib/breathRoomBackend.ts`.
- **BreathBot:** separate repo that produces the archive JSON. The app only reads the output.
- **EAS:** builds and store submission.
- **EAS Update:** JavaScript and asset fixes for installed builds from 3.1.0 on. A build downloads an update when it
  opens and uses it the next time. The runtime version is a fingerprint of the native code, so an update only reaches
  builds it can run on; native changes need a store release. Publishing to users is a release, so Michael
  approves it: `eas update --channel production --environment production --message "…"`. Try the `preview` channel
  first.

## Conventions

- Components: `PascalCase.tsx`. Hooks: `useThing.ts`. Lib, constants, tokens: `camelCase.ts`. No snake_case
  for new files (existing routes are the exception).
- Import with `@/`, not relative paths. Older files still use relative imports; convert them only when
  already editing those lines.
- Import order: third-party, then `@/`, then React Native.
- Put testable logic in pure `lib/` functions. Tests go in the nearest `__tests__/`; shared test helpers
  go in `jest/`. Test what the user would see or hear, not internal state.
- Colors come from theme tokens, not literals.
- React Compiler is on. Add `useMemo` or `useCallback` only for a specific reason.
- `StyleSheet.create` inside a component is intentional where styles depend on theme tokens.
- Do not mix a rename or extraction with a behavior change in one commit.

**Test gaps:** `useBackgroundSoundscape`, `useBreathingSheets`, and all component rendering.
