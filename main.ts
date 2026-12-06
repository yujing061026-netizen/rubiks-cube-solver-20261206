// Entry: solve every cube in the input directory and write one
// solution.txt per instance.
//
// Run as: node main.ts, with MAKEFUN_INPUT_DIR and MAKEFUN_OUTPUT_DIR set
// (they default to /input and /output). The search budget is counted in
// nodes, never in wall-clock time, so two runs on the same set write the
// same bytes.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { solve } from './solver.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Search nodes per instance. The tables take about a second to build once;
// the budget below is what each cube's search may spend after that.
// Measured on the practice set and 30 fresh random scrambles: 20M nodes
// averages about 19.3 moves in ~1 s per cube, against the house baseline's
// 22-move first solutions; doubling the budget barely shortens anything.
const NODES_PER_CUBE = 20000000;

for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  const { moves } = solve(cube, NODES_PER_CUBE);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
