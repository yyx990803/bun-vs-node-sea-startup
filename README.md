# bun-vs-node-startup benchmark

## Benchmark Results

- **Date**: 2026-02-07
- **OS**: macOS (Darwin arm64)
- **Node.js**: v24.13.0
- **Bun**: v1.3.6
- **Modules**: 500, 14 functions/module, 12 distinct code shapes
- **Runs**: 30 per command

| Command | Mean [ms] | Min [ms] | Max [ms] | Relative |
|:---|---:|---:|---:|---:|
| `node-sea+code-cache` | 151.9 ± 4.2 | 146.2 | 166.2 | 1.00 |
| `node-sea` | 172.0 ± 4.7 | 163.9 | 180.2 | 1.13 ± 0.04 |
| `bun-compile+bytecode` | 185.7 ± 4.7 | 178.3 | 200.6 | 1.22 ± 0.05 |
| `bun-compile` | 209.8 ± 4.5 | 199.6 | 223.5 | 1.38 ± 0.05 |

### Binary Size

| Command | Size (MB) |
|:---|---:|
| `bun-compile` | 57.6 |
| `bun-compile+bytecode` | 80.4 |
| `node-sea` | 114.7 |
| `node-sea+code-cache` | 117.1 |

---

Benchmark harness for macOS cold-start CLI invocation comparing Node.js SEA and Bun compiled binaries.

The shared codebase is a large, deterministic TypeScript project (500 modules, 7000 functions) generated with 12 structurally distinct code shapes (classes, switch/case, closures, regex, try/catch, etc.) to approximate real-world code diversity. Node SEA binaries use a CJS bundle produced by Rolldown `1.0.0-rc.3`; Bun binaries are compiled directly from source using Bun's own bundler.

## Cases

1. `node-sea`: Node.js SEA binary (uses Rolldown CJS bundle)
2. `node-sea+code-cache`: Node.js SEA binary with `useCodeCache: true` (uses Rolldown CJS bundle)
3. `bun-compile`: Bun binary from `bun build --compile` (builds from source)
4. `bun-compile+bytecode`: Bun binary from `bun build --compile --bytecode` (builds from source)

## Prerequisites

- macOS
- Node.js `>=22` (tested with `24.13.0`)
- Bun `>=1.3`
- `hyperfine`

## Install

```bash
npm install
```

## Rebuild shared bundle + binaries

```bash
npm run rebuild
```

This does:
- generate a large deterministic TS codebase under `src/generated`
- build the Node SEA bundle via Rolldown into `dist/`
- build all four binaries (Node SEA variants use the Rolldown bundle, Bun variants compile from source)

### Tune workload size

```bash
MODULE_COUNT=700 FUNCS_PER_MODULE=16 PAYLOAD_SIZE=300 npm run generate
npm run build:bundle
npm run build:binaries
```

## Run benchmark

```bash
npm run bench
```

- `hyperfine` runs 30 iterations (configurable via `BENCH_RUNS`) with `--warmup 0`
- Results are written to `results/<timestamp>.json` and `results/<timestamp>.md`

## Notes

- Node SEA binaries use the Rolldown CJS bundle (`dist/shared.bundle.cjs`). Bun binaries are compiled directly from `src/cli.ts`.
- If SEA signing/injection fails, check local `codesign` and macOS security settings.
