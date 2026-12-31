/*---
description: Set.prototype.difference of a set with itself is empty
esid: sec-set.prototype.difference
features: [set-methods]
flags: []
---*/
const a = new Set([1, 2, 3]);
assert.sameValue(a.difference(a).size, 0);
