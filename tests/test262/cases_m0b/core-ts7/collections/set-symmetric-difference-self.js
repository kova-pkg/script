/*---
description: Set.prototype.symmetricDifference of a set with itself is empty
esid: sec-set.prototype.symmetricdifference
features: [set-methods]
flags: []
---*/
const a = new Set([1, 2, 3]);
assert.sameValue(a.symmetricDifference(a).size, 0);
