// A 3x3x3 cube in cubie form, written for this entry.
//
// A cube is eight corners and twelve edges. Each corner slot holds one corner
// piece plus a twist (0, 1 or 2); each edge slot holds one edge piece plus a
// flip (0 or 1). The solved cube has every piece in its home slot with
// orientation 0.
//
// The facelet string is Kociemba's: 54 letters, faces in the order U, R, F, D,
// L, B, nine facelets each, read row by row as the face is seen from outside
// with U up for R, F, L and B, F at the bottom of U's picture and F at the top
// of D's. The solved cube is UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB.
//
// A move is a face letter for a clockwise quarter turn of that face as seen
// looking at it, the letter and 2 for a half turn, or the letter and ' for a
// counter-clockwise quarter turn. The half-turn metric counts each as one move.

export const FACES = 'URFDLB';

// Corner pieces, named by the faces they carry in the solved cube, in the
// order used for the corner slots.
const CORNER_NAMES = ['URF', 'UFL', 'ULB', 'UBR', 'DFR', 'DLF', 'DBL', 'DRB'];
// Edge pieces, likewise.
const EDGE_NAMES = ['UR', 'UF', 'UL', 'UB', 'DR', 'DF', 'DL', 'DB', 'FR', 'FL', 'BL', 'BR'];

// faceletIndex(face, n) is the 0-based index of the n-th facelet (1-based) of a
// face in the 54-letter string.
const at = (face, n) => 9 * FACES.indexOf(face) + n - 1;

// For each corner slot, the three facelets that show the corner, in the order
// of the piece name's letters (so slot URF shows U9, R1, F3).
const CORNER_FACELETS = [
  [at('U', 9), at('R', 1), at('F', 3)], // URF
  [at('U', 7), at('F', 1), at('L', 3)], // UFL
  [at('U', 1), at('L', 1), at('B', 3)], // ULB
  [at('U', 3), at('B', 1), at('R', 3)], // UBR
  [at('D', 3), at('F', 9), at('R', 7)], // DFR
  [at('D', 1), at('L', 9), at('F', 7)], // DLF
  [at('D', 7), at('B', 9), at('L', 7)], // DBL
  [at('D', 9), at('R', 9), at('B', 7)], // DRB
];
// For each edge slot, the two facelets that show the edge, in the order of the
// piece name's letters.
const EDGE_FACELETS = [
  [at('U', 6), at('R', 2)], // UR
  [at('U', 8), at('F', 2)], // UF
  [at('U', 4), at('L', 2)], // UL
  [at('U', 2), at('B', 2)], // UB
  [at('D', 6), at('R', 8)], // DR
  [at('D', 2), at('F', 8)], // DF
  [at('D', 4), at('L', 8)], // DL
  [at('D', 8), at('B', 8)], // DB
  [at('F', 6), at('R', 4)], // FR
  [at('F', 4), at('L', 6)], // FL
  [at('B', 6), at('L', 4)], // BL
  [at('B', 4), at('R', 6)], // BR
];

// The six clockwise quarter turns, as cubie permutations. For a turn, cp[to]
// is the corner slot the piece now in slot `to` came from, and co[to] is the
// twist added to it; ep/eo are the same for the edges. Written from the
// geometry of the cube: a U turn cycles the four U corners and the four U
// edges without twisting anything; R, F, L and B turns cycle their corners
// with twists and their edges with flips as the pieces move between the U/D
// faces and the side faces.
const QUARTER_TURNS = [
  // U
  {
    cp: [3, 0, 1, 2, 4, 5, 6, 7], co: [0, 0, 0, 0, 0, 0, 0, 0],
    ep: [3, 0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  // R
  {
    cp: [4, 1, 2, 0, 7, 5, 6, 3], co: [2, 0, 0, 1, 1, 0, 0, 2],
    ep: [8, 1, 2, 3, 11, 5, 6, 7, 4, 9, 10, 0], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  // F
  {
    cp: [1, 5, 2, 3, 0, 4, 6, 7], co: [1, 2, 0, 0, 2, 1, 0, 0],
    ep: [0, 9, 2, 3, 4, 8, 6, 7, 1, 5, 10, 11], eo: [0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0],
  },
  // D
  {
    cp: [0, 1, 2, 3, 5, 6, 7, 4], co: [0, 0, 0, 0, 0, 0, 0, 0],
    ep: [0, 1, 2, 3, 5, 6, 7, 4, 8, 9, 10, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  // L
  {
    cp: [0, 2, 6, 3, 4, 1, 5, 7], co: [0, 1, 2, 0, 0, 2, 1, 0],
    ep: [0, 1, 10, 3, 4, 5, 9, 7, 8, 2, 6, 11], eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  // B
  {
    cp: [0, 1, 3, 7, 4, 5, 2, 6], co: [0, 0, 1, 2, 0, 0, 2, 1],
    ep: [0, 1, 2, 11, 4, 5, 6, 10, 8, 9, 3, 7], eo: [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1],
  },
];

export class Cube {
  constructor(other) {
    if (other) {
      this.cp = other.cp.slice();
      this.co = other.co.slice();
      this.ep = other.ep.slice();
      this.eo = other.eo.slice();
    } else {
      this.cp = [0, 1, 2, 3, 4, 5, 6, 7];
      this.co = [0, 0, 0, 0, 0, 0, 0, 0];
      this.ep = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      this.eo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    }
  }

  clone() {
    return new Cube(this);
  }

  // Compose this cube with a quarter turn: the turn moves first, then this
  // cube's own permutation (so applying turn t to a cube is cube.multiply(t)).
  multiply(t) {
    const cp = new Array(8);
    const co = new Array(8);
    for (let to = 0; to < 8; to++) {
      const from = t.cp[to];
      cp[to] = this.cp[from];
      co[to] = (this.co[from] + t.co[to]) % 3;
    }
    const ep = new Array(12);
    const eo = new Array(12);
    for (let to = 0; to < 12; to++) {
      const from = t.ep[to];
      ep[to] = this.ep[from];
      eo[to] = (this.eo[from] + t.eo[to]) % 2;
    }
    this.cp = cp;
    this.co = co;
    this.ep = ep;
    this.eo = eo;
    return this;
  }

  // Apply move number m: face * 3 + power, power 0 a quarter turn, 1 a half
  // turn, 2 a counter-clockwise quarter turn.
  turn(m) {
    const t = QUARTER_TURNS[(m / 3) | 0];
    const times = (m % 3) + 1;
    for (let k = 0; k < times; k++) this.multiply(t);
    return this;
  }

  apply(moves) {
    for (const m of moves) this.turn(m);
    return this;
  }

  isSolved() {
    for (let i = 0; i < 8; i++) if (this.cp[i] !== i || this.co[i] !== 0) return false;
    for (let i = 0; i < 12; i++) if (this.ep[i] !== i || this.eo[i] !== 0) return false;
    return true;
  }

  toFacelets() {
    const out = new Array(54);
    for (let i = 0; i < 6; i++) out[9 * i + 4] = FACES[i];
    for (let i = 0; i < 8; i++) {
      for (let n = 0; n < 3; n++) {
        out[CORNER_FACELETS[i][(n + this.co[i]) % 3]] = CORNER_NAMES[this.cp[i]][n];
      }
    }
    for (let i = 0; i < 12; i++) {
      for (let n = 0; n < 2; n++) {
        out[EDGE_FACELETS[i][(n + this.eo[i]) % 2]] = EDGE_NAMES[this.ep[i]][n];
      }
    }
    return out.join('');
  }

  // The cube a facelet string names, or null when it names no cube a 3x3x3 can
  // be in. The centres must match their faces; each corner is identified by
  // its U/D facelet, each edge by its two letters in either order.
  static fromFacelets(s) {
    if (typeof s !== 'string' || !/^[URFDLB]{54}$/.test(s)) return null;
    for (let i = 0; i < 6; i++) if (s[9 * i + 4] !== FACES[i]) return null;
    const c = new Cube();
    const seenCorners = new Set();
    for (let i = 0; i < 8; i++) {
      let ori = 0;
      while (ori < 3 && s[CORNER_FACELETS[i][ori]] !== 'U' && s[CORNER_FACELETS[i][ori]] !== 'D') ori++;
      if (ori === 3) return null;
      const first = s[CORNER_FACELETS[i][ori]];
      const second = s[CORNER_FACELETS[i][(ori + 1) % 3]];
      const third = s[CORNER_FACELETS[i][(ori + 2) % 3]];
      const j = CORNER_NAMES.findIndex((name) => name[0] === first && name[1] === second && name[2] === third);
      if (j < 0 || seenCorners.has(j)) return null;
      seenCorners.add(j);
      c.cp[i] = j;
      c.co[i] = ori;
    }
    const seenEdges = new Set();
    for (let i = 0; i < 12; i++) {
      const a = s[EDGE_FACELETS[i][0]];
      const b = s[EDGE_FACELETS[i][1]];
      let j = EDGE_NAMES.findIndex((name) => name[0] === a && name[1] === b);
      let o = 0;
      if (j < 0) {
        j = EDGE_NAMES.findIndex((name) => name[0] === b && name[1] === a);
        o = 1;
      }
      if (j < 0 || seenEdges.has(j)) return null;
      seenEdges.add(j);
      c.ep[i] = j;
      c.eo[i] = o;
    }
    if (c.toFacelets() !== s) return null;
    return c;
  }
}

// The six quarter turns, exported for the solver's table building.
export const TURNS = QUARTER_TURNS;

/** The name of move number m: U, U2, U', R, ... */
export const moveName = (m) => FACES[(m / 3) | 0] + ['', '2', "'"][m % 3];

/** A move string (moves separated by white space) as move numbers, or null when a token is no move. */
export function parseMoves(text) {
  const out = [];
  for (const tok of text.split(/\s+/)) {
    if (tok === '') continue;
    const m = /^([URFDLB])([2']?)$/.exec(tok);
    if (m === null) return null;
    out.push(FACES.indexOf(m[1]) * 3 + (m[2] === '' ? 0 : m[2] === '2' ? 1 : 2));
  }
  return out;
}
