/*---
description: Array.prototype.flatMap maps each element and flattens the result by one level
esid: sec-array.prototype.flatmap
features: [Array.prototype.flatMap]
flags: []
---*/
const out = [1, 2, 3].flatMap((n) => (n === 2 ? [] : [n, n * 10]));
assert.compareArray(out, [1, 10, 3, 30]);
