# Project knowledge

Settled decisions and lasting facts that the code does not make obvious. Not a log: correct or remove
entries when they stop being true.

## Decisions

Add one line per decision: date, choice, reason. Do not reopen one without new information.

| When | Decision | Why |
|---|---|---|
| 2026-06 | Stack navigation only; the old `_tabs/` navigator was deleted | It duplicated home and nothing linked to it |
| 2026-06 | `make_it_urs` is the integration branch | `main` is legacy |
| 2026-06 | Soundscape pauses when the app leaves the foreground, even though background audio is enabled | Intended behavior; see `IOS_STANDARDS.md` |
| 2026-09 | Scenes is a sheet, not a screen | Shares the settings design system |
| 2026-10 | Global Room is presence plus pulses, replacing synchronized breathing rooms | Simpler and calmer; the server owns state |
| 2026-10 | Global Room location comes from the server, at country level only | No permission prompt, no stored location |
| 2026-10 | Global Room map has no wallpaper, panel or container | A glass panel was tried and removed |
| 2026-10 | Did not adopt `react-native-simple-worldmap` | 864 KB, a touch handler per country, fixed colors, unknown projection |
| 2026-11 | Profile menu hidden until its screen is ready | Unfinished |
| 2026-12 | `AGENTS.md` is the only always-loaded file; `.cursorrules` was merged into it | Less repeated context, one owner per fact |

## Released versions

| Version | Date | Notes |
|---|---|---|
| 3.0.0 | 2026-04-23 | Current App Store version. Uses the older breathing-room protocol |

## Settings persistence

| Saved | Lost when the app restarts |
|---|---|
| Wallpaper, theme, technique, session length | Sound, haptics, inhale/exhale tone, soundscape, light/dark choice |

## Backend

- Repo: `michael-d-abraham/breatheAppWebSocketBackEnd`. **Merging to its `main` deploys to production.**
- `/global` serves the Global Room. The older room protocol and `GET /api/rooms` must stay while version
  3.0.0 is in use.
- The country comes from Cloudflare's `CF-IPCountry` header. After each deploy, confirm it arrives on
  WebSocket connections; without it, dots land in the open ocean.
- The server sets the pulse cooldown (5 seconds).
- Its `package.json` `repository` field names an old class repo. That is stale and harmless.

**Local testing:** run the backend with `DEV_COUNTRY=US`, and start the app with
`EXPO_PUBLIC_BREATH_ROOM_WS_URL=ws://localhost:8085` (`ws://10.0.2.2:8085` on Android). Restart Metro after
changing it. To place dots in other countries, connect a `ws` client with a header such as
`cf-ipcountry: BR`.

## Tooling quirks

- Opening `breath://global_room` in the simulator shows a confirmation that needs a tap or Maestro. To
  screenshot the room, temporarily re-export it from `app/index.tsx`, then restore the file.
- Background processes may end with the agent shell that started them. Start a server and use it in one call.
- Hook tests: advance fake time in small `act` steps, and unmount every harness in `afterEach`. One large
  jump, or a leaked `AppState` listener, breaks later tests.
- `react-test-renderer` prints deprecation warnings during tests. They are harmless.
- `ios/` and `android/` are generated and ignored by git. Change native settings through `app.json`.
- `expo start --web` is not a valid check: audio, haptics and sheets behave differently there.
