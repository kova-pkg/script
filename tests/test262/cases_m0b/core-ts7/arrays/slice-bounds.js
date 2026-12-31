/*---
description: Array.prototype.slice handles negative indices and out-of-range bounds without mutating
esid: sec-array.prototype.slice
features: [Array]
flags: []
---*/
const a = [10, 20, 30, 40, 50];
assert.compareArray(a.slice(1, 3), [20, 30]);
assert.compareArray(a.slice(-2), [40, 50]);
assert.compareArray(a.slice(1, -1), [20, 30, 40]);
assert.compareArray(a.slice(4, 2), []);
assert.sameValue(a.length, 5);
