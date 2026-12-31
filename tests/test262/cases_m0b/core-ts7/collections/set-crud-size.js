/*---
description: Set supports add, has, delete, clear, and deduplicates equal values
esid: sec-set-objects
features: [Set]
flags: []
---*/
const s = new Set([1, 2, 2, 3]);
assert.sameValue(s.size, 3);
assert.sameValue(s.has(2), true);
s.add(4).add(1);
assert.sameValue(s.size, 4);
assert.sameValue(s.delete(2), true);
assert.sameValue(s.delete(2), false);
s.clear();
assert.sameValue(s.size, 0);
