/*---
description: Array.prototype.fill populates the requested slice including negative indices
esid: sec-array.prototype.fill
features: [Array]
flags: []
---*/
assert.compareArray([1, 2, 3, 4].fill(0, 1, 3), [1, 0, 0, 4]);
assert.compareArray([1, 2, 3, 4].fill(9, -2), [1, 2, 9, 9]);
assert.compareArray([1, 2, 3].fill(7), [7, 7, 7]);
