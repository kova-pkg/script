/*---
description: Set.prototype.union with empty sets returns a copy of the non-empty set
esid: sec-set.prototype.union
features: [set-methods]
flags: []
---*/
const a = new Set([1, 2]);
const empty = new Set();
assert.compareArray(Array.from(a.union(empty)), [1, 2]);
assert.compareArray(Array.from(empty.union(a)), [1, 2]);
