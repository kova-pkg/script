/*---
description: Labeled break and continue target the named outer loop
esid: sec-labelled-statements
features: [control-flow]
flags: []
---*/
const pairs = [];
outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) continue outer;
    if (i === 2 && j === 1) break outer;
    pairs.push(i * 10 + j);
  }
}
assert.compareArray(pairs, [0, 1, 2, 10, 20]);
