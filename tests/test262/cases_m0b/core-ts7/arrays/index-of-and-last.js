/*---
description: indexOf and lastIndexOf use strict equality and honor fromIndex
esid: sec-array.prototype.indexof
features: [Array]
flags: []
---*/
const a = [1, 2, 3, 2, NaN];
assert.sameValue(a.indexOf(2), 1);
assert.sameValue(a.indexOf(2, 2), 3);
assert.sameValue(a.lastIndexOf(2), 3);
assert.sameValue(a.lastIndexOf(2, 2), 1);
assert.sameValue(a.indexOf(NaN), -1);
