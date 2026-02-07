import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const runs = Number(process.env.BENCH_RUNS || 30);
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const resultsDir = path.resolve('results');
const jsonOut = path.join(resultsDir, `${timestamp}.json`);
const mdOut = path.join(resultsDir, `${timestamp}.md`);

function run(cmd, args) {
  const out = spawnSync(cmd, args, { stdio: 'inherit' });
  if (out.status !== 0) {
    throw new Error(`Command failed: ${cmd} ${args.join(' ')}`);
  }
}

async function main() {
  await fs.mkdir(resultsDir, { recursive: true });

  run('hyperfine', [
    '--warmup',
    '0',
    '--runs',
    String(runs),
    '--export-json',
    jsonOut,
    '--export-markdown',
    mdOut,
    '--command-name',
    'node-sea',
    './dist/node-sea',
    '--command-name',
    'node-sea+code-cache',
    './dist/node-sea-code-cache',
    '--command-name',
    'bun-compile',
    './dist/bun-compile',
    '--command-name',
    'bun-compile+bytecode',
    './dist/bun-compile-bytecode'
  ]);

  console.log(`Saved results:\n- ${jsonOut}\n- ${mdOut}`);
}

await main();
