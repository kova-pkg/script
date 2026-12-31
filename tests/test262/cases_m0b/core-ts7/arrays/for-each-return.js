/*---
description: Array.prototype.forEach visits items in order and returns undefined
esid: sec-array.prototype.foreach
features: [Array]
flags: []
---*/
const seen = [];
const ret = ["a", "b", "c"].forEach((v, i) => seen.push(i + ":" + v));
assert.sameValue(ret, undefined);
assert.compareArray(seen, ["0:a", "1:b", "2:c"]);
