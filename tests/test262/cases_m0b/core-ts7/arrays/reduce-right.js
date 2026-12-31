/*---
description: Array.prototype.reduceRight folds elements strictly from right to left
esid: sec-array.prototype.reduceright
features: [Array]
flags: []
---*/
const out = ["a", "b", "c"].reduceRight((acc, v) => acc + v, "");
assert.sameValue(out, "cba");
assert.sameValue([10, 2, 1].reduceRight((a, b) => a - b), -11);
