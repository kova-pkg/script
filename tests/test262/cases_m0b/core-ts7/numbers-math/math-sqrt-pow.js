/*---
description: Math.sqrt and Math.pow handle standard and special boundary values
esid: sec-math.sqrt
features: [Math]
flags: []
---*/
assert.sameValue(Math.sqrt(16), 4);
assert.sameValue(Math.sqrt(-1), NaN);
assert.sameValue(Math.pow(2, 10), 1024);
assert.sameValue(Math.pow(4, -0.5), 0.5);
