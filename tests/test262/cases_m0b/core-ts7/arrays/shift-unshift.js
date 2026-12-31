/*---
description: unshift prepends elements and shift removes and returns the first element
esid: sec-array.prototype.shift
features: [Array]
flags: []
---*/
const a = [3, 4];
assert.sameValue(a.unshift(1, 2), 4);
assert.compareArray(a, [1, 2, 3, 4]);
assert.sameValue(a.shift(), 1);
assert.compareArray(a, [2, 3, 4]);
assert.sameValue([].shift(), undefined);
