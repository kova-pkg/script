/*---
description: Set.prototype.intersection on disjoint sets returns an empty Set
esid: sec-set.prototype.intersection
features: [set-methods]
flags: []
---*/
const out = new Set([1, 2]).intersection(new Set([3, 4]));
assert.sameValue(out.size, 0);
