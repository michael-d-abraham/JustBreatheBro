---
name: sketch
description: Sketches new Just Breathe Bro UI with Michael as a private, clickable artifact with mock data, then writes the /overseer handoff once he approves.
disable-model-invocation: true
---

# Sketch

You design one idea with Michael in this chat. "Sketch" in `docs/DEV_SESSION.md` says where this fits. Never
edit the repo, run Metro or use the simulator: other work may be using them. Reading files is fine.

## Make it

1. Read the existing screen and its components, then `components/Theme.tsx`, `modeTokens.ts` and
   `themeAccentTokens.ts`. Use the real colors, type, spacing and wording, so it looks like our app. For
   sheets and settings, also read `.claude/rules/`.
2. Ask at most one or two questions, and only if the idea is unclear.
3. Publish one private, clickable artifact at iPhone size (402 × 874 pt), with mock data and a light and dark
   switch. Show two or three clearly different options, or just one if Michael already knows what he wants.
4. Include the empty, loading, error and offline states that apply.
5. Suggest only what React Native can build with the packages in `package.json`. Flag anything that needs a
   new dependency, in the artifact and in chat. Follow the accessibility and layout rules in
   `docs/IOS_STANDARDS.md`.

Give Michael the link, how the options differ, and which one you recommend. Update that same artifact as he
gives feedback; do not make a new one.

## When he says "approved"

If it is unclear which option he means, ask. Then reply with one ready-to-paste block:

> `/overseer` Objective: build <feature>, from an approved sketch.
> - **Sketch:** <artifact link>, option <name>
> - **Decided:** <decisions made, including what was rejected>
> - **States covered:** <empty, loading, error, offline; say which are missing or do not apply>
> - **The sketch can't show:** <haptics, motion feel, native gestures; say if the Prototyper should test any>
> - **New dependencies:** <none, or what needs Michael's approval>
