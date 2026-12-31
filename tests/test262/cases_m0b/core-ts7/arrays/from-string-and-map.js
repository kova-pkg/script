/*---
description: Array.from converts strings, Sets, and array-like objects with optional mapping
esid: sec-array.from
features: [Array.from]
flags: []
---*/
assert.compareArray(Array.from("abc"), ["a", "b", "c"]);
assert.compareArray(Array.from(new Set([1, 2, 2, 3])), [1, 2, 3]);
assert.compareArray(Array.from({ length: 4 }, (_, i) => i * 2), [0, 2, 4, 6]);
