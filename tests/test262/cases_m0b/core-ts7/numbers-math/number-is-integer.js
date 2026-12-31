/*---
description: Number.isInteger accepts exact integral numbers including -0 and rejects floats/Infinity
esid: sec-number.isinteger
features: [Number]
flags: []
---*/
assert.sameValue(Number.isInteger(0), true);
assert.sameValue(Number.isInteger(-0), true);
assert.sameValue(Number.isInteger(5.0), true);
assert.sameValue(Number.isInteger(5.1), false);
assert.sameValue(Number.isInteger(Infinity), false);
assert.sameValue(Number.isInteger("5"), false);
