/*---
description: Math.min and Math.max handle empty calls, NaN propagation, and signed zero
esid: sec-math.min
features: [Math]
flags: []
---*/
assert.sameValue(Math.min(), Infinity);
assert.sameValue(Math.max(), -Infinity);
assert.sameValue(Math.min(3, 1, 2), 1);
assert.sameValue(Math.max(3, 1, 2), 3);
assert.sameValue(Math.min(1, NaN, 2), NaN);
assert.sameValue(Math.min(+0, -0), -0);
assert.sameValue(Math.max(+0, -0), +0);
