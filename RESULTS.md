# Benchmark Results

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

## Binary Size

| Command | Size (MB) |
|:---|---:|
| `bun-compile` | 57.6 |
| `bun-compile+bytecode` | 80.4 |
| `node-sea` | 114.7 |
| `node-sea+code-cache` | 117.1 |
