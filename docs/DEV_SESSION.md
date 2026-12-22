# Sessions and agent roles

One session has one role and one objective. Start a new chat when the objective changes.

## Roles

| | Overseer | Task Planner | Builder |
|---|---|---|---|
| **Owns** | Direction, architecture, sequencing, delegation | Investigation, solution, plan, test approach, review | Carrying out an approved plan |
| **Decides** | What to work on next and how to split it | How to solve it within existing architecture | Local code details within the plan |
| **Does not** | Write app code | Write app code, except in small-task mode | Widen scope or redesign |
| **Hands off** | Brief | Plan, then a review | Build report |

**Michael decides:** product behavior, architecture changes, new dependencies, repository settings,
commits, pushes, merges and releases. He approves plans before a Builder starts.

**Small-task mode:** for a clear change in about three files or fewer, outside the critical systems in
`ARCHITECTURE.md`, one session may plan and build. State the plan in a few lines first.

**Builder stops and reports back when** the plan does not match the code, a file outside the plan
needs changing, a "Never break" rule is at risk, or the same fix has failed twice.

**Review** is done by a Planner session that did not write the code. It checks the diff against the
plan and the definition of done, and returns "approved" or specific fixes.

## Start

> Mr cursor start up a session as Builder. Objective: …

1. Read `SESSION_LOG.md`, plus the handoff if one was provided.
2. Check `git status` and the current branch. Mention it if work is off a stale or unexpected branch.
3. Read only the docs and files the objective needs. Treat handoff findings as established; recheck one
   only if the code contradicts it.
4. Builder only: run `npm run check` before editing. If it fails, report that first.
5. Start Metro (`npm run session:ios`) only when the work needs the simulator. Never run it alongside
   `npm run ios`.
6. Reply with role, objective, out of scope, files or areas, and manual test tier. Ask for the
   objective if it is missing.

## During

- New idea or unrelated bug: note it for the final report and carry on.
- Read a large file once, by section. `SettingsInsetGrouped.tsx` and `breathing.tsx` are the big ones.
- Use a subagent for broad searches so only the answer enters the main chat.
- If the chat gets long or drifts, write a handoff and start a new one.

## Handoffs

Paste the handoff into the next chat, or give it to a subagent. Include file paths so nothing has to be
found twice.

**Brief** (Overseer → Planner): objective and why · in and out of scope · constraints and decisions
already made · what success looks like.

**Plan** (Planner → Michael → Builder): findings with `file:line` · approach, and why not the obvious
alternative · exact files and steps · tests and manual tier · risks and open decisions.

**Build report** (Builder → Planner): what changed by file · differences from the plan · check results
as run · what was not tested · follow-ups noticed.

## End

> Mr cursor end session

1. If files changed, run `npm run check` and report the real result.
2. Replace the affected parts of `SESSION_LOG.md`. Remove finished items; do not append history. If
   other sessions are active, change only your own entry.
3. Move a fact to its owner (see the table in `AGENTS.md`) only if it will still be true and useful in
   three months. Decisions go in `PROJECT_KNOWLEDGE.md`. Correct any doc the session proved wrong.
4. Report: done, verified, not verified, uncommitted changes, and the next step with its role.

Do not commit or push unless asked.
