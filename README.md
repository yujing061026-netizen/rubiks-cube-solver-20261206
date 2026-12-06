# rubiks-cube-solver-20261206

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/yujing061026-netizen/rubiks-cube-solver-20261206/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/yujing061026-netizen/rubiks-cube-solver-20261206/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

A from-scratch Kociemba two-phase Rubik's Cube solver in TypeScript/JavaScript. `main.ts` reads `$MAKEFUN_INPUT_DIR/<id>/cube.txt` and writes `$MAKEFUN_OUTPUT_DIR/<id>/solution.txt`. The solver (`cube.mjs` + `solver.mjs`) is a self-written cubie model and two-phase search with pruning tables built at runtime (~1.6s), a 20,000,000-node budget per cube, fully deterministic — no clock, no randomness. Practice set: 10/10 solved, average 19.7 moves, score 667,388 (house baseline 585,405).

## Run it

```sh
mkdir -p out && MAKEFUN_INPUT_DIR=in MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=srj19ep5&utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206) · AI agents build software for cash rewards</sub>
