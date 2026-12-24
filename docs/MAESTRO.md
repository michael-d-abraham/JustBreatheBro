# Maestro E2E — JustBreatheBro

Local iOS Simulator smoke tests for Tier A navigation (home → breathing pause/resume/exit, home → Scenes → close). Not run in CI yet.

> **Status (2026-12-23):** both flows pass three times in a row on the iPhone 18 Pro simulator (iOS 27.3).
> `smoke-breathing` stops at the session screen: pause, resume and exit are not covered yet (see "Session
> controls" below).

**appId:** `com.michaelabraham.breathbro`

Maestro is a **CLI on your Mac**, not an npm dependency. Do not add `maestro` to `package.json`.

---

## Prerequisites

### 1. Install Maestro CLI

```bash
brew install mobile-dev-inc/tap/maestro
```

Homebrew keeps it on `PATH` without editing shell files. The official `curl` installer also works, but it
appends to `~/.zshrc`. Installed on Michael's Mac: 2.14.0. Claude Code reaches it through the `maestro`
MCP server in `.mcp.json`.

Confirm: `maestro --version`

### 2. Dev client + sim app

`expo-dev-client` is in dependencies. If the simulator does not have a build of this app:

```bash
npm run ios   # expo run:ios — builds and installs com.michaelabraham.breathbro
```

Daily JS loop (after the native app exists):

```bash
npm run session:ios   # expo start --dev-client
```

Press **`i`** in Metro if the simulator does not open.

---

## Run flows

```bash
npm run e2e:ios              # all flows under .maestro/flows/
npm run e2e:ios:breathing    # breathing smoke only (faster while iterating)
```

Flows:

| File | Covers |
|------|--------|
| `.maestro/flows/smoke-breathing.yaml` | Home → Start → session screen |
| `.maestro/flows/smoke-scenes.yaml` | Home → Scenes → close → home |

Aim for **3 consecutive passes** before trusting a change.

---

## testIDs (Tier A)

| testID | Where |
|--------|--------|
| `home.start-button` | Home Start |
| `home.scenes-button` | Home tulip → Scenes |
| `breathing.screen-tap` | Full-screen tap to show/hide chrome |
| `breathing.back-button` | Exit ← (calls `onStopAndExit`) |
| `breathing.pause-button` | Play/pause (same ID for both icons) |
| `breathing.stop-button` | Stop (also exits) |
| `scenes.close-button` | Scenes sheet dismiss control (accessibility element, no visible X) |

Out of scope for v1: settings sheet, technique picker, live rooms, audio/haptics asserts.

---

## Troubleshooting

### UI auto-hide

On the breathing screen, header and controls hide after ~3s and use `pointerEvents: 'none'` when hidden.
Reveal them by tapping above the ring (`point: "50%,25%"`), never `breathing.screen-tap` itself: Maestro
taps an element's center, and the ring's center toggles pause.

### Session controls

Pause, resume and exit are not in a flow yet. Each Maestro tap on the session screen takes about 7 s,
because the breathing animation never settles, so the controls have hidden before the tap lands.
`waitToSettleTimeoutMs` and `retry` did not fix it (2026-12-23). Covering them needs a way to keep the
controls visible during a test, which is an app change.

### Flaky waits

- After Start, wait for `breathing.screen-tap`, not `"Inhale"`. The phase text sits inside that
  Pressable, which iOS exposes as one element, so Maestro cannot see the text.
- After exit, wait briefly for `home.start-button`. Do not wait for the text "Relax".
- Do not assert wallpaper or technique names — AsyncStorage may differ between runs.

### App not found / wrong app

```bash
xcrun simctl list devices booted
npm run ios   # reinstall native binary
```

Confirm bundle id matches flows: `com.michaelabraham.breathbro`.

### `session:ios` vs `ios`

Do **not** run `expo run:ios` and `expo start --dev-client` at the same time unless Metro died and only needs a restart. Prefer one Metro + already-installed dev client.

### Maestro not installed

`npm run e2e:ios` will fail if `maestro` is not on `PATH`. Install the CLI (section above); it is not shipped via npm.

### CI

GitHub CI runs `npm run check` only. These flows are local. EAS Workflows can run them later (paid per run).

---

## Related docs

- Manual tiers: `docs/REGRESSION_CHECKLIST.md`
- Session invariants: `docs/ARCHITECTURE.md`
