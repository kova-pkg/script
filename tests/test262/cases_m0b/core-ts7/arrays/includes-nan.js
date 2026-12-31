/*---
description: Array.prototype.includes uses SameValueZero so it finds NaN and treats -0 equal to 0
esid: sec-array.prototype.includes
features: [Array.prototype.includes]
flags: []
---*/
const a = [1, NaN, -0];
assert.sameValue(a.includes(NaN), true);
assert.sameValue(a.includes(+0), true);
assert.sameValue(a.includes(1, -2), false);
assert.sameValue(a.includes(NaN, -2), true);
