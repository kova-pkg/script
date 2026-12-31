/*---
description: Array map and filter produce new arrays passing value and index to callbacks
esid: sec-array.prototype.map
features: [Array]
flags: []
---*/
const src = [1, 2, 3, 4, 5];
const out = src.filter((v) => v % 2 === 1).map((v, i) => v * 10 + i);
assert.compareArray(out, [10, 31, 52]);
assert.sameValue(src.length, 5);
