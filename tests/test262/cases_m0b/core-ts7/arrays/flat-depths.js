/*---
description: Array.prototype.flat flattens nested arrays up to the requested depth
esid: sec-array.prototype.flat
features: [Array.prototype.flat]
flags: []
---*/
const nested = [1, [2, [3, [4]]]];
const depth0 = nested.flat(0);
assert.sameValue(depth0.length, 2);
assert.sameValue(depth0[0], 1);
assert.compareArray([1, [2, 3], 4].flat(), [1, 2, 3, 4]);
const depth2 = nested.flat(2);
assert.sameValue(depth2.length, 4);
assert.compareArray(depth2.slice(0, 3), [1, 2, 3]);
assert.compareArray(depth2[3], [4]);
