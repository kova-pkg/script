/*---
description: Array.prototype.concat flattens one level of arrays and appends non-array values
esid: sec-array.prototype.concat
features: [Array]
flags: []
---*/
const out = [1].concat([2, 3], 4, [[5]]);
assert.sameValue(out.length, 5);
assert.sameValue(out[0], 1);
assert.sameValue(out[3], 4);
assert.compareArray(out[4], [5]);
