/*---
description: Array.prototype.toSorted leaves the receiver unchanged
esid: sec-array.prototype.tosorted
features: [change-array-by-copy]
flags: []
---*/
const src = [3, 1, 4, 1, 5];
const sorted = src.toSorted((a, b) => a - b);
assert.compareArray(sorted, [1, 1, 3, 4, 5]);
assert.compareArray(src, [3, 1, 4, 1, 5]);
