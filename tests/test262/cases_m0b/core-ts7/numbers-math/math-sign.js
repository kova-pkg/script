/*---
description: Math.sign preserves -0 and +0 and returns -1/1 for negatives/positives
esid: sec-math.sign
features: [Math]
flags: []
---*/
assert.sameValue(Math.sign(-42), -1);
assert.sameValue(Math.sign(42), 1);
assert.sameValue(Math.sign(+0), +0);
assert.sameValue(Math.sign(-0), -0);
assert.sameValue(Math.sign(NaN), NaN);
