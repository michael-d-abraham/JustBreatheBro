# JustBreatheBro
Mindfulness and breathing mobile app

<img src="assets/readMe/readmeHero.png" alt="JustBreatheBro hero" width="700" />

## Thank you
JustBreatheBro is a personal project that deepened my mindfulness practice and pushed me to grow as an engineer, musician, and artist.

I hand-played and produced the meditation audio, designed the icons and animations, created the custom haptics, and built the app from the ground up.

This project means a lot to me. Thanks for checking it out.

## Quick links

- **App Store:** [Download JustBreatheBro](https://apps.apple.com/us/app/justbreathebro/id6756590863)
- **Google Play:** not live yet
- **BreathBot (content pipeline):** [github.com/michael-d-abraham/AIBreathBot](https://github.com/michael-d-abraham/AIBreathBot)
- **WebSocket backend (Global Room):** [github.com/michael-d-abraham/breatheAppWebSocketBackEnd](https://github.com/michael-d-abraham/breatheAppWebSocketBackEnd)

## Product preview

<p align="center">
  <img src="assets/readMe/mainVid.gif" alt="Product preview" width="400" />
</p>

---

## Core features

- **Guided sessions:** multiple breathing styles with methods and benefits.
- **Immersive experience:** custom animation + timed haptics + handcrafted audio cues.
- **Ambient soundscapes:** background audio to support longer sessions.
- **Information archive:** curated articles, videos, and books for mindfulness practice.
- **Global Room:** a live world map of everyone connected, where anyone can send a gentle pulse.

---

## Tech stack

Current versions, commands, and invariants live in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).
The app is Expo and React Native with Expo Router. Animation uses Reanimated and SVG. Audio and haptics
use `expo-audio` and `expo-haptics`. Settings persist in AsyncStorage. The Global Room uses WebSockets.
Crashes go to Sentry.

Session flow, timers, animation, audio, and haptics are orchestrated through layered hooks
(`useBreathingCycle`, `useBreathingAnimation`, `useBreathingAudio`, `useBreathingHaptics`),
with global settings state in `contexts/`.

---

## Getting started

iOS is the live platform. Android is not live yet. Daily work uses a development client, not Expo Go.

**Prerequisites:** Node 24, npm, and Xcode. Exact versions are in `docs/ARCHITECTURE.md`.

```bash
npm install
npm run ios           # first install, or after a native dependency / app.json change
npm run session:ios   # Metro for daily work
```

`npm start` and `npm run web` exist, but web is not a valid check for audio, haptics, or sheets.

---

## Scripts

| Script | Command | Notes |
|---|---|---|
| `npm run session:ios` | `expo start --dev-client` | Metro for daily iOS work |
| `npm run ios` | `expo run:ios` | Native rebuild and install |
| `npm run check` | lint + types + tests | CI runs the same command |
| `npm run lint` | `expo lint` | ESLint via Expo config |
| `npm test` | `jest` | Jest test suite |
| `npm start` | `expo start` | Generic Expo server; prefer `session:ios` |

---

## Project structure

```
app/          Expo Router routes (file-based Stack navigation)
components/   Presentational + bottom-sheet components
contexts/     App-wide state (settings, current exercise)
hooks/        Core logic (cycle, animation, audio, haptics, soundscape, Global Room)
lib/          Storage wrappers, archive CRUD, WebSocket config
constants/    Wallpaper images, theme color tables
utils/        Sentry analytics helpers
assets/       Sounds, soundscapes, backgrounds, icons
docs/         Architecture, iOS standards, testing, session guide
```

Start with [`AGENTS.md`](./AGENTS.md); it points to everything else.

---

## Testing and regression

```bash
npm run check  # lint, type check and tests
```

Manual testing tiers are in [`docs/REGRESSION_CHECKLIST.md`](./docs/REGRESSION_CHECKLIST.md).

---

## External services

The **Global Room** runs on a Node WebSocket service on Render. The server tracks who is connected at
country level and shares each pulse. The version currently on the App Store still uses the earlier
synchronized breathing rooms shown below.

<p align="center">
  <img src="assets/readMe/IpadOneBreath.gif" alt="iPad preview" width="350" />
  <img src="assets/readMe/IphoneOneBreath.gif" alt="iPhone preview" width="220" />
</p>

- **Backend repo:** [github.com/michael-d-abraham/breatheAppWebSocketBackEnd](https://github.com/michael-d-abraham/breatheAppWebSocketBackEnd)

**Information Archive** content is generated and validated through **BreathBot** — a RAG-style
workflow grounded in hand-picked sources.

<img src="assets/readMe/breatheBotDiagram.png" alt="BreathBot workflow diagram" width="900" />

- **BreathBot repo:** [github.com/michael-d-abraham/AIBreathBot](https://github.com/michael-d-abraham/AIBreathBot)

---

## Art and audio

- **Visuals & icons:** Procreate
- **Music & sound design:** Logic Pro

---

*JustBreatheBro — Michael Abraham*
