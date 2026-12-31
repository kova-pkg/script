/*---
description: Number.prototype.toString formats integers across radices 2, 8, 10, and 16
esid: sec-number.prototype.tostring
features: [Number]
flags: []
---*/
assert.sameValue((255).toString(16), "ff");
assert.sameValue((10).toString(2), "1010");
assert.sameValue((63).toString(8), "77");
assert.sameValue((-42).toString(10), "-42");
