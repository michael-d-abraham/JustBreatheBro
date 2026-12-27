# Sessions and agent roles

One session has one role and one objective. This file owns the workflow, approvals and handoffs. Each role's
own instructions live in its file and are not repeated here.

## Roles

| Role | Owns | Does not | Defined in |
|---|---|---|---|
| **Overseer** | Direction, architecture, plans, delegation, final review | Write app code | `.claude/skills/overseer/SKILL.md` |
| **Prototyper** | Look, motion and interaction, with mock data | Write production logic | `.claude/agents/prototyper.md` |
| **Developer** | Production code and tests for an approved plan | Redesign or widen scope | `.claude/agents/developer.md` |
| **Tester** | Independent review, QA and regression testing | Fix what it finds | `.claude/agents/tester.md` |

The Overseer is a chat with Michael. The other three are subagents it launches and resumes.

**Chats do not share context.** A subagent sees `AGENTS.md` and its handoff, not the Overseer's chat, and
returns one report. It cannot ask Michael questions. Separate chats share only repo files and what is
pasted into them.

**New work goes to the Overseer.** Subagents run in the background and return one report; Michael talks
only to the Overseer chat. If he gives a subagent new work, or an approval meant for the Overseer, it says
which role it is and sends him back to the Overseer chat.

## Choose the shortest safe path

| Work | Path |
|---|---|
| **Small:** clear, about three files or fewer, no change to how a critical system in `ARCHITECTURE.md` works | One chat, no roles: state the plan in a few lines, then build and check it. From an Overseer chat: Developer → Overseer review |
| **Standard:** bug, logic change, or UI that follows an existing pattern | Overseer → Developer → Tester → Overseer review |
| **Full:** new or redesigned UI, or a new feature | Sketch (new UI) → **Michael approves the design** → Prototyper if needed → Overseer plan → Developer → Tester → Overseer review → release |

Work that meets every "Small" condition is small, even a bug fix. The exception is a redesign, which always
takes the full path. Move to a longer path if the work turns out bigger than it looked. For an unclear bug,
have the Developer investigate without editing, then resume it with the plan.

**Sketch:** new UI starts as a clickable artifact with mock data and two or three options, made with Michael in
a separate design chat. He starts it with `/sketch` and an idea (`.claude/skills/sketch/SKILL.md`). It never
touches the repo, so it can run while other work is being built. When he approves, it gives him the `/overseer`
prompt to paste.

- After he approves a sketch, use the Prototyper only if motion, touch or native feel needs testing in the
  simulator; he approves that result too. Otherwise go straight to the plan and the Developer.
- The Developer rebuilds the design with our components and theme tokens, and never copies the artifact's web
  code.
- The Tester checks production code only, not sketches.

## What Michael approves

| Work | Before building | Before merging into `make_it_urs` |
|---|---|---|
| Docs, tests and small-path work | No | No, once CI passes |
| Standard-path work | No; show him the plan and continue | No, once CI and the Tester pass |
| Full-path work: designs, new features, product behavior | **Yes**, the design | **Yes** |
| Architecture, dependencies, permissions, native changes | **Yes**, the plan | **Yes** |
| How a critical system in `ARCHITECTURE.md` works (not its text or styling) | **Yes**, the plan | **Yes** |

**Always ask first:** merging the backend repo, App Store releases, secrets, repository or service settings,
deleting unmerged work, and anything that costs money. If work fits two rows, the stricter one wins.

**No need to ask:** branches, commits, pushes, PRs, and deleting merged branches. Only the chat Michael is
talking to does these and merges: the Overseer, or a chat with no role on the small path. The Prototyper,
Developer and Tester never commit, push or merge.

A Tester result of "Pass, with gaps" counts as a pass only if Michael accepts the gaps. Never bypass or change
a GitHub protection to get something merged.

## Handoffs

Every handoff between roles uses these five parts. Keep it under a page and include file paths, so nothing
has to be found twice.

1. **Objective:** the result wanted and why, with what is out of scope.
2. **Decided:** choices already made, and who approved them.
3. **Evidence:** files as `path:line`, check results, screenshots.
4. **Not verified:** gaps, assumptions and risks.
5. **Next:** the next role and exactly what it should do.

**Work file:** on the full path, or when work will span several sessions, the Overseer keeps the current
brief, approved design and plan in `docs/work/<feature>.md` and passes its path. Update it in place. Delete it
before the branch merges, after moving lasting decisions to `PROJECT_KNOWLEDGE.md`.

## Start

Start a Claude Code chat in this repo with:

> `/overseer` Objective: …

The skill stays loaded for the rest of the chat. To work directly with one role, such as the Prototyper
during design, start a chat with:

> Start up a session as Prototyper. Objective: …

1. Read your role's file from the table above, `SESSION_LOG.md`, and the handoff if there is one.
2. Check `git status` and the current branch. Mention it if work is off a stale or unexpected branch.
3. Read only the docs and files the objective needs. Treat handoff findings as established; recheck one
   only if the code contradicts it.
4. Start Metro (`npm run session:ios`) only when the work needs the simulator, and reuse one that is already
   running. Never run it alongside `npm run ios`.
5. Reply with role, objective, out of scope, path, and manual test tier. Ask for the objective if it is
   missing.

Subagents skip this section: the Overseer has done it.

## During

- New idea or unrelated bug: note it for the final report and carry on.
- Read a large file once, by section. `SettingsInsetGrouped.tsx` and `breathing.tsx` are the big ones.
- Only one agent edits the checkout at a time. Parallel edits need separate worktrees.
- If the chat gets long or drifts, update `SESSION_LOG.md`, write a handoff and start a new one.

## End

> End session

1. If files changed, run `npm run check` and report the real result.
2. Replace the affected parts of `SESSION_LOG.md`. Remove finished items; do not append history. If
   other sessions are active, change only your own entry. When the work is ready to merge, remove its entry
   in that same PR, so the log is right once it merges. GitHub tracks PR status; the log does not.
3. Move a fact to its owner (see the table in `AGENTS.md`) only if it will still be true and useful in
   three months. Decisions go in `PROJECT_KNOWLEDGE.md`. Correct any doc the session proved wrong.
4. Report: done, verified, not verified, uncommitted changes, and the next step with its role.

Commit, push and merge only as "What Michael approves" allows.
