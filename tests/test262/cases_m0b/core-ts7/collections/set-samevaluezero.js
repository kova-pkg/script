/*---
description: Set deduplicates NaN and treats -0 equal to +0
esid: sec-set-objects
features: [Set]
flags: []
---*/
const s = new Set([NaN, NaN, -0, +0]);
assert.sameValue(s.size, 2);
assert.sameValue(s.has(NaN), true);
assert.sameValue(s.has(+0), true);
