/*---
description: some and every short-circuit as soon as the outcome is determined
esid: sec-array.prototype.some
features: [Array]
flags: []
---*/
let calls = 0;
const hit = (v) => { calls++; return v >= 3; };
assert.sameValue([1, 2, 3, 4, 5].some(hit), true);
assert.sameValue(calls, 3);
calls = 0;
assert.sameValue([3, 4, 1, 5].every(hit), false);
assert.sameValue(calls, 3);
assert.sameValue([].every(() => false), true);
assert.sameValue([].some(() => true), false);
