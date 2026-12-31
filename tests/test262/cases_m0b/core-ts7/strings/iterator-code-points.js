/*---
description: String iterator splits surrogate pairs into whole astral code points
esid: sec-string.prototype-@@iterator
features: [Symbol.iterator]
flags: []
---*/
assert.compareArray(Array.from("A😀B"), ["A", "😀", "B"]);
