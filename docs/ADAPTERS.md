# Runtime Adapter Boundary

This repository is [`jeanclaudevibedan/open-scaffold-omc`](https://github.com/jeanclaudevibedan/open-scaffold-omc), the OMC adapter for open-scaffold.

## Adapter family

| Repo | Namespace | CLI | Runtime |
|---|---:|---:|---|
| [open-scaffold](https://github.com/jeanclaudevibedan/open-scaffold) | `.osc` | `osc` | Runtime-neutral core |
| [open-scaffold-omc](https://github.com/jeanclaudevibedan/open-scaffold-omc) | `.omc` | `osc-omc` | Claude Code + OMC |
| [open-scaffold-omx](https://github.com/jeanclaudevibedan/open-scaffold-omx) | `.omx` | `osc-omx` | Codex CLI + OMX |

## This adapter

Namespace: `.omc/`
CLI: `osc-omc`
Runtime: [oh-my-claudecode / Claude Code](https://github.com/yeachan-heo/oh-my-claudecode)

Responsibilities:
- Keep scaffold methodology native to `.omc/plans/`.
- Generate OMC-native handoffs for `/deep-interview`, `/ralplan`, `/team`, and `/ralph`.
- Preserve mission-first planning, immutable plans, amendments, and `verify.sh` checks.
- Keep runtime-specific hook/state/orchestration logic out of generic open-scaffold.

## Boundary rule

Generic open-scaffold owns `.osc` and prompt/artifact generation. This adapter owns `.omc` and OMC-native runtime handoffs. Do not push OMC-specific conventions back into the generic core.
