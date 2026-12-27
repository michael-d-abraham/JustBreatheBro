# Project knowledge

Settled decisions and lasting facts that the code does not make obvious. Not a log: correct or remove
entries when they stop being true.

## Decisions

Add one line per decision: date, choice, reason. Do not reopen one without new information.

| When | Decision | Why |
|---|---|---|
| 2026-06 | Stack navigation only; the old `_tabs/` navigator was deleted | It duplicated home and nothing linked to it |
| 2026-06 | `make_it_urs` is the integration branch | `main` is legacy |
| 2026-06 | Soundscape pauses when the app leaves the foreground | Intended behavior; see `IOS_STANDARDS.md` |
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
| 2026-12 | Agents run in Claude Code, not Cursor. Roles in `.claude/agents/`, Overseer in `.claude/skills/`, rules in `.claude/rules/`; `CLAUDE.md` only imports `AGENTS.md` | Michael moved fully to Claude Code; same roles and one knowledge base, in the paths Claude loads |
| 2026-12 | Upgrade to Expo 58 now as its own project; add Storybook after that; plan a release later | Not doing a full release yet. Local Xcode 27 builds need the UIScene life cycle on iOS 27. Do not patch UIScene into Expo 54 or edit generated `ios/`. |
| 2026-12 | Keep Sentry 8.33 or newer on Expo 58 | 8.28 has an Expo Router problem. `expo-doctor` may still ask for `~8.28.1`. |
| 2026-12 | Other apps' music keeps playing; no background audio mode | "Does not stop your music!" is the product promise, and nothing plays in the background |
| 2026-12 | A session pauses in the background and stays paused on return; controls stay visible while paused | The user chooses when to continue |
| 2026-12 | Home timer hidden until it can end a session | It did nothing |
| 2026-12 | EAS Update with the fingerprint runtime policy | Small fixes without App Review, and an update can never reach a build with different native code |

## Released versions

| Version | Date | Notes |
|---|---|---|
| 3.0.0 | 2026-04-23 | Current App Store version. Uses the older breathing-room protocol |

## Settings persistence

| Saved | Lost when the app restarts |
|---|---|
| Wallpaper, theme, technique, session length | Sound, haptics, inhale/exhale tone, soundscape, light/dark choice |

## Backend

- Repo: `michael-d-abraham/breatheAppWebSocketBackEnd`. **Merging to its `main` deploys to production:**
  Render's Auto-Deploy is set to After CI Checks Pass, and it worked on 2026-12-26 (backend PR #3, live about a
  minute after the merge). It needs Render's GitHub app, which is installed for this repo only. The Cursor and
  Xcode Cloud checks on the commit stay queued and do not hold it up.
- Production address: `wss://api.breathbro.app`. App version 3.0.0 has the old `api.hellobreathbro.app` built
  in; that domain expired 2026-12-19 and Michael chose not to renew it, so 3.0.0 cannot reach the backend.
- `/global` serves the Global Room. The older room protocol and `GET /api/rooms` must stay while version
  3.0.0 is in use.
- The country comes from Cloudflare's `CF-IPCountry` header. After each deploy, confirm it arrives on
  WebSocket connections; without it, dots land in the open ocean.
- The server sets the pulse cooldown (5 seconds).
- After a deploy, run `npm run smoke` in the backend repo. It checks the live server, including the country header.
- Its `package.json` `repository` field names an old class repo. That is stale and harmless.

**Local testing:** run the backend with `DEV_COUNTRY=US`, and start the app with
`EXPO_PUBLIC_BREATH_ROOM_WS_URL=ws://localhost:8085` (`ws://10.0.2.2:8085` on Android). Restart Metro after
changing it. To place dots in other countries, connect a `ws` client with a header such as
`cf-ipcountry: BR`.

## Driving the app

What agents can use on Michael's Mac to see and operate the app in the simulator. How to behave while
testing is in "Using the device" in `IOS_STANDARDS.md`.

- **Launch and screenshot:** `xcrun simctl` works for install, launch, `openurl` and
  `io booted screenshot <path>`. If several simulators are running, use the device ID instead of `booted`.
- **Change conditions:** `xcrun simctl ui booted appearance dark` and `… content_size
  accessibility-extra-large`. VoiceOver: `xcrun devicectl device settings voiceover --device <id> --enable`.
  Put settings back afterwards.
- **Record motion:** `xcrun simctl io booted recordVideo <path>`; stop it with Ctrl+C.
- **Taps:** two MCP servers in `.mcp.json`. Approve them once per machine when Claude Code asks.
  - `maestro`: taps by `testID` and runs flows. Proven on this app (see `MAESTRO.md`), but too slow for
    the session screen's auto-hiding controls.
  - `xcode` (`xcrun mcpbridge`): Xcode's own bridge. Proven on this app (2026-12-23, Xcode 27.3, iPhone 18
    Pro, iOS 27.3): start, show controls, pause, resume and exit, about 2 to 8 s per command.
    - **Setup:** Xcode must be open with agent access on in Settings › Intelligence. If a call says the agent
      is not approved, call `XcodeOpenWorkspace` on `ios/JustBreatheBro.xcworkspace` and have Michael accept
      the dialog in Xcode; the call can time out while it waits. Start Claude Code in this repo, not its
      parent folder, or `.mcp.json` is not loaded.
    - **Session:** with the app installed and Metro running, use `DeviceInteractionStartSession` with the
      simulator ID (no build), then `DeviceInteractionSynthesize`, then `DeviceInteractionEndSession`.
      `applicationState` said `NotRun` while the app was running, because Xcode did not launch it.
    - **Finding things:** each call returns a screenshot and a hierarchy with `testID`, label and `hitPoint`.
      Tap the `hitPoint`. Session controls are listed only while visible, and `breathing.pause-button` is
      labeled Pause or Resume, which confirms the state.
    - **Session controls:** they show when a session starts, and a screen tap toggles them. Let them hide,
      then show and press in one command: `w 4.5 t 201 218 w 1 t 206 784 w 1` pauses or resumes, and
      `w 4.5 t 201 218 w 1 t 37 91 w 2` exits (iPhone 18 Pro positions). Do not tap the ring's center: it
      toggles pause.
    - **Limits:** never use it to change the Xcode project, its settings, Info.plist or entitlements.
      `.claude/settings.json` denies those tools, because `ios/` is generated. `GetTopCrashIssues` and
      `GetCrashIssueLogs` may read App Store and TestFlight crashes; untested.
  - Maestro's cloud run costs money, so `.claude/settings.json` makes it ask first.
- **Claude Code computer use** can operate the simulator window with Michael's per-app approval. Untested
  on this app.
- **XCUITest taps:** a temporary XCUITest project outside the repo. Looping animations never go idle, so
  some taps wait about 60 seconds. Tapping the inner breathing ring also toggles pause. Delete old test
  builds first, or a stale one may run.
- **Maestro:** see `MAESTRO.md`. Installed with Homebrew.

## Outside services

- **GitHub:** `make_it_urs` accepts changes only through a PR with the `check` job passing. The backend's
  `main` needs a PR with its `test` job passing. Neither, nor `main` here, allows force pushes or deletion. The repos are
  public, so anything committed is exposed. Merged branches are deleted automatically in this repo.
- **Sentry:** agents use Michael's claude.ai Sentry connector (org `breath-bro`, project `react-native`).
  No project `.mcp.json`, so the tools are not loaded twice. It can change things, but only read from it
  unless Michael asks. Development builds report too, so check the `environment`
  tag before treating an error as a real user's.

## Tooling quirks

- Opening `breath://global_room` in the simulator shows a confirmation that needs a tap or Maestro. To
  screenshot the room, temporarily re-export it from `app/index.tsx`, then restore the file.
- Background processes may end with the agent shell that started them. Start a server and use it in one call.
- Hook tests: advance fake time in small `act` steps, and unmount every harness in `afterEach`. One large
  jump, or a leaked `AppState` listener, breaks later tests.
- `react-test-renderer` prints deprecation warnings during tests. They are harmless.
- `gh` commands can fail with "Forbidden" inside an agent sandbox, even when `git push` works. Rerun them
  outside the sandbox.
- `ios/` and `android/` are generated and ignored by git. Change native settings through `app.json`.
- Xcode 27 replaced Simulator.app with Device Hub. Expo CLI 56.1.16 and later can find Device Hub, so the old Expo 54 CLI patch is gone.
- `./plugins/withIosPodDeploymentTarget` is still required. A clean SDK 58 prebuild without it left some pods, including resource bundles, at 15.1. The plugin and the 16.4 floor are listed in `ARCHITECTURE.md`.
- Expo 58 uses the UIScene life cycle, so local Xcode 27 builds can launch on iOS 27. Do not edit generated `ios/`. From April 2027, Apple requires uploads to be built with the iOS 27 SDK:
  https://github.com/expo/fyi/blob/main/ios-scene-lifecycle.md
- Local default Node is Homebrew `node@24`. Expo 58 does not support Node 25. CI stays on Node 22, as listed in `ARCHITECTURE.md`.
- `expo start --web` is not a valid check: audio, haptics and sheets behave differently there.
- Daily local work uses a development client, not Expo Go.
