# Runtime Adapters

open-scaffold-omc is the runtime-neutral core. It owns the project contract: mission, plans, amendments, verification, run artifacts, and prompt bundles under `.omc/`.

Adapters are optional engines that consume that contract.

## Generic core: `jeanclaudevibedan/open-scaffold-omc`

Namespace: `.omc/`

Responsibilities:
- Parse missions, plans, amendments, acceptance criteria, and Execution Strategy sections.
- Generate prompt/artifact bundles with `osc-omc`.
- Keep all outputs inspectable as files.
- Never spawn autonomous agents directly.

## OMC adapter: `jeanclaudevibedan/open-scaffold-omc-omc`

Namespace: `.omc/`

Responsibilities:
- Integrate open-scaffold-omc with oh-my-claudecode.
- Translate scaffold plan state into OMC-native `/team`, `/ultrawork`, `/ralph`, verification, and amendment flows.
- Shell out to `osc-omc` for shared parsing and prompt/artifact generation where possible.
- Perform autonomous spawning through OMC, not through open-scaffold OMC-omc.

## OMX adapter: `jeanclaudevibedan/open-scaffold-omc-omx`

Namespace: `.omx/`

Responsibilities:
- Integrate open-scaffold-omc with oh-my-codex and Codex CLI.
- Follow OMX conventions: `.omx/` state, `AGENTS.md`, Codex skills/prompts, `.codex/hooks.json`, `$deep-interview`, `$ralplan`, `$team`, and `$ralph`.
- Shell out to `osc-omc` for shared parsing and prompt/artifact generation where possible.
- Perform autonomous spawning through OMX/Codex team runtime, not through open-scaffold OMC-omc.

## Rule of thumb

`.omc` is the chassis. `.omc` and `.omx` are engines.

Do not put runtime-specific hook logic into open-scaffold OMC-omc. Put it in the adapter repo that owns that runtime.
