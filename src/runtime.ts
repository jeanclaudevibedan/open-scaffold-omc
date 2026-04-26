import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRunArtifacts } from './artifacts.js';
import { parsePlanFile } from './scaffold.js';

export interface HandoffInput { slug: string; goal: string; promptPaths: string[]; groupCount: number }

function hasCommand(cmd: string): boolean {
  try { execFileSync('bash', ['-lc', `command -v ${cmd}`], { stdio: 'ignore' }); return true; } catch { return false; }
}

export function runtimeHandoffText(input: HandoffInput): string {
  const teamSize = Math.max(1, Math.min(6, input.groupCount || 1));
  const quotedGoal = JSON.stringify(`${input.slug}: ${input.goal || 'execute the approved scaffold plan'}\n\nRead .omc/RULES.md, MISSION.md, the plan, amendments, and generated prompts before acting. Keep scope tied to acceptance criteria and run ./verify.sh before final handoff.`);
  return [
    'OMC handoff (.omc)',
    '',
    `Plan: ${input.slug}`,
    `Prompt artifacts: ${input.promptPaths.join(', ') || '(none)'}`,
    '',
    'Recommended Claude Code / OMC sequence:',
    `1. /deep-interview ${quotedGoal}`,
    `2. /ralplan ${quotedGoal}`,
    `3. /team ${teamSize}:executor ${quotedGoal}`,
    `4. /ralph ${quotedGoal}`,
    '',
    'Notes:',
    '- Use /team when Execution Strategy groups are independent.',
    '- Use /ralph when the approved plan needs a persistent completion loop.',
    '- Keep .omc/plans as source of truth; use ./amend.sh for scope changes.',
  ].join('\n');
}

export function printRuntimeHandoff(root: string, planPath: string): void {
  if (!existsSync(planPath)) throw new Error(`Plan not found: ${planPath}`);
  const plan = parsePlanFile(planPath);
  const run = createRunArtifacts(root, plan, 'run');
  console.log(runtimeHandoffText({ slug: plan.slug, goal: plan.goal, promptPaths: run.promptPaths.map((p) => p.replace(root + '/', '')), groupCount: plan.executionStrategy?.groups.length ?? 1 }));
}

export function printRuntimeDoctor(): void {
  console.log('OMC adapter doctor');
  console.log(`  omc: ${hasCommand('omc') ? 'found' : 'missing'}`);
  console.log(`  claude: ${hasCommand('claude') ? 'found' : 'missing'}`);
  console.log('  namespace: .omc');
}
