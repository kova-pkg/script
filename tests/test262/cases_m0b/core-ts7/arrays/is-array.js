/*---
description: Array.isArray returns true only for arrays and false for array-like objects
esid: sec-array.isarray
features: [Array]
flags: []
---*/
assert.sameValue(Array.isArray([]), true);
assert.sameValue(Array.isArray([1, 2]), true);
assert.sameValue(Array.isArray({ length: 0 }), false);
assert.sameValue(Array.isArray("abc"), false);
assert.sameValue(Array.isArray(null), false);
