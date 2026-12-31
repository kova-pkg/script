/*---
description: Reducing array length discards elements beyond the new length
esid: sec-properties-of-array-instances-length
features: [Array]
flags: []
---*/
const a = [1, 2, 3, 4, 5];
a.length = 2;
assert.compareArray(a, [1, 2]);
assert.sameValue(a[3], undefined);
