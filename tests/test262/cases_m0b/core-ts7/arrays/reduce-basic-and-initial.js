/*---
description: Array.prototype.reduce folds left-to-right with and without initialValue
esid: sec-array.prototype.reduce
features: [Array]
flags: []
---*/
assert.sameValue([1, 2, 3, 4].reduce((a, b) => a + b), 10);
assert.sameValue([1, 2, 3].reduce((a, b) => a - b, 10), 4);
assert.throws(TypeError, () => [].reduce((a, b) => a + b));
