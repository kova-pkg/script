/*---
description: Array.of creates an array from its arguments without single-number length ambiguity
esid: sec-array.of
features: [Array.of]
flags: []
---*/
assert.compareArray(Array.of(3), [3]);
assert.compareArray(Array.of(1, 2, 3), [1, 2, 3]);
assert.compareArray(Array.of(), []);
