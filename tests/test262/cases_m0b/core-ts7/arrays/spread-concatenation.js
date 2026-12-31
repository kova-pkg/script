/*---
description: Array spread expands iterables in place without mutating source arrays
esid: sec-array-initializer
features: [spread]
flags: []
---*/
const a = [1, 2];
const b = [3, 4];
const c = [0, ...a, ...b, 5];
assert.compareArray(c, [0, 1, 2, 3, 4, 5]);
assert.compareArray(a, [1, 2]);
