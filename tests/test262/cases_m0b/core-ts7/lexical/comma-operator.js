/*---
description: Comma operator evaluates operands left-to-right and returns the last operand
esid: sec-comma-operator
features: [operators]
flags: []
---*/
const seen = [];
const step = (n) => { seen.push(n); return n * 10; };
const out = (step(1), step(2), step(3));
assert.sameValue(out, 30);
assert.compareArray(seen, [1, 2, 3]);
