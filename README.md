<div align="center">

# 🧱 open-scaffold-omc

**The OMC runtime adapter for open-scaffold.**

[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)
[![Adapter](https://img.shields.io/badge/open--scaffold-OMC%20adapter-blue.svg)](https://github.com/jeanclaudevibedan/open-scaffold-omc)
[![Core](https://img.shields.io/badge/core-open--scaffold-green.svg)](https://github.com/jeanclaudevibedan/open-scaffold)

</div>

---

## What this is

`open-scaffold-omc` is the public MIT adapter repo that takes Daniel's open-scaffold methodology and makes it native to **oh-my-claudecode / Claude Code**.

It keeps the same discipline as the generic core:

- mission-first project definition
- immutable plans
- stage folders as status
- mechanical amendments via `amend.sh`
- compliance checks via `verify.sh`
- prompt/artifact bundles from a small TypeScript CLI

But it uses the adapter namespace and runtime handoffs:

- Namespace: `.omc/`
- CLI: `osc-omc`
- Runtime: [oh-my-claudecode / Claude Code](https://github.com/yeachan-heo/oh-my-claudecode)

Generic core stays here:

- https://github.com/jeanclaudevibedan/open-scaffold
- Namespace: `.osc/`
- CLI: `osc`
- Responsibility: runtime-neutral scaffold + prompt/artifact generation only

This adapter is where OMC-specific workflow belongs.

---

## Adapter family

| Repo | Namespace | CLI | Runtime |
|---|---:|---:|---|
| [open-scaffold](https://github.com/jeanclaudevibedan/open-scaffold) | `.osc` | `osc` | Runtime-neutral core |
| [open-scaffold-omc](https://github.com/jeanclaudevibedan/open-scaffold-omc) | `.omc` | `osc-omc` | Claude Code + OMC |
| [open-scaffold-omx](https://github.com/jeanclaudevibedan/open-scaffold-omx) | `.omx` | `osc-omx` | Codex CLI + OMX |

Rule of thumb: `.osc` is the chassis. `.omc` is the OMC engine bay.

If you want OMX / Codex, use [`open-scaffold-omx`](https://github.com/jeanclaudevibedan/open-scaffold-omx) instead (`.omx` / `osc-omx`).

---

## What osc-omc does

```bash
osc-omc status
osc-omc plan .omc/plans/active/001-runtime-adapter.md
osc-omc run .omc/plans/active/001-runtime-adapter.md
osc-omc handoff .omc/plans/active/001-runtime-adapter.md
osc-omc verify
osc-omc doctor
```

`osc-omc handoff` reads a scaffold plan, creates prompt artifacts under `.omc/runs/`, and prints OMC-native runtime commands.

The current handoff path covers:

- `/deep-interview`
- `/ralplan`
- `/team`
- `/ralph`

The CLI prepares the handoff. The runtime does the actual orchestration.

---

## Quickstart

### 1. Create a project from this adapter

```bash
gh repo create <your-project> --template jeanclaudevibedan/open-scaffold-omc --clone
cd <your-project>
```

Or clone directly while experimenting:

```bash
git clone https://github.com/jeanclaudevibedan/open-scaffold-omc.git
cd open-scaffold-omc
```

### 2. Install dependencies

```bash
npm install
npm run build
npm test
```

### 3. Define the mission

This adapter ships with a real adapter mission because the repo itself is already defined. In a project created from this template, replace `MISSION.md` with your project mission.

```bash
./bootstrap.sh
./verify.sh --standard
```

### 4. Write or inspect a plan

Plans live under `.omc/plans/` and the folder is the status:

```text
.omc/plans/active/
.omc/plans/backlog/
.omc/plans/blocked/
.omc/plans/done/
```

Use the 7-section schema in:

```text
.omc/plans/handoff-template.md
```

### 5. Generate a OMC handoff

```bash
npm run osc-omc -- handoff .omc/plans/active/001-runtime-adapter.md
```

Then run the printed OMC commands in your oh-my-claudecode / Claude Code session.

For fuzzy work, start with:

```text
/deep-interview "Clarify the mission, constraints, acceptance criteria, and first implementation plan."
```

For execution, use:

```text
/team 3:executor "Execute the approved scaffold plan."
/ralph "Carry the approved scaffold plan to completion and verify acceptance criteria."
```

---

## Repository layout

```text
.omc/
  RULES.md
  plans/
    WORKFLOW.md
    handoff-template.md
    README.md
    active/
    backlog/
    blocked/
    done/
  specs/
  runs/              # generated, gitignored
MISSION.md
AGENTS.md
CLAUDE.md
README.md
amend.sh
close.sh
verify.sh
bootstrap.sh
delegate.sh
src/
  cli.ts
  scaffold.ts
  artifacts.ts
  runtime.ts
tests/
```

---

## Core workflow

1. Read `MISSION.md`.
2. Read the active plan in `.omc/plans/active/`.
3. If new information changes scope, run `./amend.sh <plan-slug>` instead of editing the plan in place.
4. Generate a handoff with `osc-omc handoff <plan-path>`.
5. Execute through OMC runtime commands.
6. Verify acceptance criteria and run `./verify.sh --standard`.
7. Close completed work with `./close.sh <plan-slug>`.

Plans are immutable once committed. Amendments are the audit trail.

---

## Runtime boundary

This adapter may speak OMC. Generic open-scaffold may not.

Keep these boundaries clean:

- Generic `.osc` core: structure, parsing, artifact generation, no autonomous spawning.
- `.omc` adapter: OMC-native handoffs and runtime conventions.
- Runtime-owned state/logs: generated or gitignored unless intentionally documented.

If you find yourself adding OMC-specific hooks, commands, or state rules to `jeanclaudevibedan/open-scaffold`, stop and put them here instead.

---

## Verification

```bash
npm run build
npm test
./verify.sh --standard
npm run osc-omc -- doctor
npm run osc-omc -- handoff .omc/plans/active/001-runtime-adapter.md
```

Expected template note: generic template repos can fail strict verification when `MISSION.md` intentionally contains `mission:unset`. This adapter repo has a defined mission, so `./verify.sh --standard` should pass.

---

## License

MIT. See [LICENSE](LICENSE).
