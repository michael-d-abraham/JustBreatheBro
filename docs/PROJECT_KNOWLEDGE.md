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
| 2026-12 | Agent roles are one Overseer skill plus three project subagents, not a Cursor Project | Projects run in the cloud, the simulator is on Michael's Mac, and their shared context would be a second knowledge base |
| 2026-12 | Storybook approved as a development-only dependency | For prototyping; it must stay out of release builds |
| 2026-12 | Agents merge low-risk work themselves; Michael approves the rest (`DEV_SESSION.md`) | Solo developer: his time goes to design, risk and releases |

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

## Driving the app

What agents can use on Michael's Mac to see and operate the app in the simulator.

- **Launch and screenshot:** `xcrun simctl` works for install, launch, `openurl` and
  `io booted screenshot <path>`.
- **Change conditions:** `xcrun simctl ui booted appearance dark` and `… content_size
  accessibility-extra-large`. VoiceOver: `xcrun devicectl device settings voiceover --device <id> --enable`.
  Put settings back afterwards.
- **Record motion:** `xcrun simctl io booted recordVideo <path>`; stop it with Ctrl+C.
- If several simulators are running, use the device ID instead of `booted`.
- **Tap through screens:** a temporary XCUITest project outside the repo works. Looping animations never go
  idle, so some taps wait about 60 seconds. Tapping the breathing ring toggles pause. Delete old test builds
  first, or a stale one may run.
- **Computer Use:** needs Accessibility and Screen Recording permission for Cursor. Not yet tried with this
  app.
- **Maestro:** see `MAESTRO.md` for its current state.

## Outside services

- **GitHub:** `make_it_urs` accepts changes only through a PR with the `check` job passing. The backend's
  `main` needs a PR but has no CI. Neither, nor `main` here, allows force pushes or deletion. The repos are
  public, so anything committed is exposed. Merged branches are deleted automatically in this repo.
- **Sentry:** agents use the Sentry connection in `.cursor/mcp.json`, which needs a sign-in. It can change
  things, but only read from it unless Michael asks. Development builds report too, so check the `environment`
  tag before treating an error as a real user's.

## Tooling quirks

- Opening `breath://global_room` in the simulator shows a confirmation that needs a tap or Maestro. To
  screenshot the room, temporarily re-export it from `app/index.tsx`, then restore the file.
- Background processes may end with the agent shell that started them. Start a server and use it in one call.
- Hook tests: advance fake time in small `act` steps, and unmount every harness in `afterEach`. One large
  jump, or a leaked `AppState` listener, breaks later tests.
- `react-test-renderer` prints deprecation warnings during tests. They are harmless.
- `gh` commands can fail with "Forbidden" inside Cursor's sandbox, even when `git push` works. Rerun them
  outside the sandbox.
- `ios/` and `android/` are generated and ignored by git. Change native settings through `app.json`.
- Xcode 27 replaced Simulator.app with Device Hub. `npm install` patches Expo 54 CLI lookups, and `./plugins/withIosPodDeploymentTarget` raises every pod target, including resource bundles, to iOS 15.1.
- `expo start --web` is not a valid check: audio, haptics and sheets behave differently there.
