/* ==========================================================================
   theo/sprite.js — Theo's pixel data. This file is the whole dog.

   Each frame is a 31 x 38 grid. One character = one pixel:
     .  transparent      k  outline (black)     g  golden fur
     b  shaded fur       w  eye/nose shine      p  tongue
   To redraw Theo, edit the letters. To add a pose, add a frame or a patch.
   (Previously this lived as ~1,450 box-shadows per frame in index.css.)
   ========================================================================== */

window.THEO_SPRITE = {
  palette: {
    k: "#000000",
    g: "#e5ad72",
    b: "#ba7d47",
    w: "#ffffff",
    p: "#e0707a"
  },

  // Sitting, tail to the right
  sit: [
    "...........kkkkkkkkk...........",
    "........kkkgggggggggkkk........",
    ".......kgggggggggggggggk.......",
    ".....kkgggggggggggggggggkk.....",
    "....kgggggggggggggggggggggk....",
    "...kgggggggggggggggggggggggk...",
    "..kggggbgggggggggggggggbggggk..",
    "..kggggbgggkkgggggkkgggbggggk..",
    ".kgggggbggkwkgggggkwkggbgggggk.",
    ".kgggggbggkkkgggggkkkggbgggggk.",
    "kggggggbgggkkgggggkkgggbggggggk",
    "kggggggbgggggkwkkkgggggbggggggk",
    "kggggggbgggggkkkkkgggggbggggggk",
    "kggggggbggggggkkkggggggbggggggk",
    "kggggggbgggggggkgggggggbggggggk",
    "kbgggggbgggkggkgkggkgggbgggggbk",
    ".kbggggbggggkkgggkkggggbggggbk.",
    "..kbggbbgggggggggggggggbbggbk..",
    "...kbbkkgggggggggggggggkkbbk...",
    "....kk..kkgggggggggggkk..kk....",
    ".......kbbkgggggggggkbbk.......",
    ".......kggbkkgggggkkbggk.......",
    ".......kgggbbkkkkkbbgggk.kk....",
    "......kgggggbbbbbbbgggggkbbk...",
    "......kggggggbbbbbggggggkbbbk..",
    "......kgggggggbbbgggggggkbbbk..",
    "......kggbgggggggggggbggkbbbbk.",
    "......kgggkbgggggggbkgggkbbbbk.",
    "......kggggkbbggggbkggggkbbbbk.",
    ".....kggkgggkbbgbbkgggkggkbbbk.",
    "....kgggkggggkbbbkggggkgggkbk..",
    "....kgggkggggkbbbkggggkgggkk...",
    "....kgggkggggkbbbkggggkgggk....",
    "....kgggkgggggkbkgggggkgggk....",
    "....kgbkggggggkbkggggggkbgk....",
    "....kgkgbgbggkkkkkggbgbgkgk....",
    ".....kkgbgbgk.....kgbgbgkk.....",
    ".......kkkkk.......kkkkk......."
  ],

  // Same pose, tail swung to the left. Alternating with `sit` = a wag.
  wagLeft: [
    "...........kkkkkkkkk...........",
    "........kkkgggggggggkkk........",
    ".......kgggggggggggggggk.......",
    ".....kkgggggggggggggggggkk.....",
    "....kgggggggggggggggggggggk....",
    "...kgggggggggggggggggggggggk...",
    "..kggggbgggggggggggggggbggggk..",
    "..kggggbgggkkgggggkkgggbggggk..",
    ".kgggggbggkwkgggggkwkggbgggggk.",
    ".kgggggbggkkkgggggkkkggbgggggk.",
    "kggggggbgggkkgggggkkgggbggggggk",
    "kggggggbgggggkwkkkgggggbggggggk",
    "kggggggbgggggkkkkkgggggbggggggk",
    "kggggggbggggggkkkggggggbggggggk",
    "kggggggbgggggggkgggggggbggggggk",
    "kbgggggbgggkggkgkggkgggbgggggbk",
    ".kbggggbggggkkgggkkggggbggggbk.",
    "..kbggbbgggggggggggggggbbggbk..",
    "...kbbkkgggggggggggggggkkbbk...",
    "....kk..kkgggggggggggkk..kk....",
    ".......kbbkgggggggggkbbk.......",
    ".......kggbkkgggggkkbggk.......",
    "....kk.kgggbbkkkkkbbgggk.......",
    "...kbbkgggggbbbbbbbgggggk......",
    "..kbbbkggggggbbbbbggggggk......",
    "..kbbbkgggggggbbbgggggggk......",
    ".kbbbbkggbgggggggggggbggk......",
    ".kbbbbkgggkbgggggggbkgggk......",
    ".kbbbbkggggkbbggggbkggggk......",
    ".kbbbkggkgggkbbgbbkgggkggk.....",
    "..kbkgggkggggkbbbkggggkgggk....",
    "...kkgggkggggkbbbkggggkgggk....",
    "....kgggkggggkbbbkggggkgggk....",
    "....kgggkgggggkbkgggggkgggk....",
    "....kgbkggggggkbkggggggkbgk....",
    "....kgkgbgbggkkkkkggbgbgkgk....",
    ".....kkgbgbgk.....kgbgbgkk.....",
    ".......kkkkk.......kkkkk......."
  ],

  // Small edits applied on top of a frame: [row, col, char]
  patches: {
    // Eyes closed: hide the open eye pixels, keep a lash line on row 9
    blink: [
      [7,11,"g"],[7,12,"g"],[7,18,"g"],[7,19,"g"],
      [8,10,"g"],[8,11,"g"],[8,12,"g"],[8,18,"g"],[8,19,"g"],[8,20,"g"],
      [10,11,"g"],[10,12,"g"],[10,18,"g"],[10,19,"g"]
    ],
    // Happy: tongue out under the mouth
    tongue: [[16,14,"p"],[16,15,"p"],[16,16,"p"],[17,15,"p"]]
  }
};
