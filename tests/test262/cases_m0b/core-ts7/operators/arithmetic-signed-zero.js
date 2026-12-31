/*---
description: Arithmetic operations preserve IEEE-754 signed zero semantics
esid: sec-numeric-types-number-multiply
features: [Number]
flags: []
---*/
assert.sameValue(-1 * 0, -0);
assert.sameValue(0 * -1, -0);
assert.sameValue(-0 + 0, +0);
assert.sameValue(-0 + -0, -0);
assert.sameValue(1 / -0, -Infinity);
assert.sameValue(1 / +0, Infinity);
