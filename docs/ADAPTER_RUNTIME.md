# OMC adapter runtime notes

This repository is the OMC/Claude Code adapter for open-scaffold.

Namespace: `.omc`
Runtime: oh-my-claudecode / Claude Code
Primary commands/conventions:
- `/deep-interview "..."` for clarification when mission or requirements are fuzzy.
- `/ralplan "..."` or `$ralplan "..."` for plan critique/approval depending on the installed OMC surface.
- `/team 3:executor "..."` for parallel execution when the plan has independent Execution Strategy groups.
- `/ralph "..."` or `$ralph "..."` for persistent completion loops.
- Agent prompts such as `/prompts:architect`, `/prompts:executor`, `/prompts:verifier` for specialist passes.

Boundary:
- `.omc/plans` remains the source of truth for status and scope.
- OMC runtime performs orchestration; scaffold files define mission, plans, amendments, and evidence.
- If OMC syntax changes, update this adapter; do not push OMC-specific rules into generic open-scaffold.
