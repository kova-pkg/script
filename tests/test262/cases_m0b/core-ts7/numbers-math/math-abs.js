/*---
description: Math.abs normalizes negative numbers and -0 to non-negative values
esid: sec-math.abs
features: [Math]
flags: []
---*/
assert.sameValue(Math.abs(-5), 5);
assert.sameValue(Math.abs(-0), +0);
assert.sameValue(Math.abs(-Infinity), Infinity);
assert.sameValue(Math.abs(NaN), NaN);
