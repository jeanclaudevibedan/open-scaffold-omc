# Mission

Build the OMC adapter for open-scaffold: a public MIT repo that keeps Daniel's scaffold discipline while translating execution into oh-my-claudecode / Claude Code conventions.

## Goals

- Use `.omc/` as the project namespace.
- Preserve mission-first planning, immutable plans, amendment protocol, and folder-as-status workflow.
- Provide an adapter CLI that inspects plans and emits OMC-native handoff commands for `/deep-interview`, `/ralplan`, `/team`, and `/ralph`.
- Keep autonomous spawning and OMC-specific behavior out of the generic open-scaffold core.

## Non-goals

- Do not vendor or fork oh-my-claudecode.
- Do not change generic open-scaffold's `.osc` namespace.
- Do not silently install Claude Code hooks or global OMC configuration.

## Changelog

- Initial OMC adapter scaffold created from jeanclaudevibedan/open-scaffold after PR #2.
