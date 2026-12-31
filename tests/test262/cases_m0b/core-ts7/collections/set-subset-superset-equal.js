/*---
description: Equal sets satisfy both isSubsetOf and isSupersetOf
esid: sec-set.prototype.issubsetof
features: [set-methods]
flags: []
---*/
const a = new Set([1, 2]);
const b = new Set([2, 1]);
assert.sameValue(a.isSubsetOf(b), true);
assert.sameValue(a.isSupersetOf(b), true);
assert.sameValue(a.isDisjointFrom(b), false);
