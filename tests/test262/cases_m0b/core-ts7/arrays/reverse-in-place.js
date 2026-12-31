/*---
description: Array.prototype.reverse reverses in place and returns the same array reference
esid: sec-array.prototype.reverse
features: [Array]
flags: []
---*/
const a = [1, 2, 3, 4];
const r = a.reverse();
assert.sameValue(r, a);
assert.compareArray(a, [4, 3, 2, 1]);
