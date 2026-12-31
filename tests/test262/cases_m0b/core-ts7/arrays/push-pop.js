/*---
description: push returns the new length and pop removes and returns the last element
esid: sec-array.prototype.push
features: [Array]
flags: []
---*/
const a = [1, 2];
assert.sameValue(a.push(3, 4), 4);
assert.compareArray(a, [1, 2, 3, 4]);
assert.sameValue(a.pop(), 4);
assert.compareArray(a, [1, 2, 3]);
assert.sameValue([].pop(), undefined);
