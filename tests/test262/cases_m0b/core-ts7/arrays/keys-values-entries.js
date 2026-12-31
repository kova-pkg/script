/*---
description: Array keys(), values(), and entries() produce standard iterators
esid: sec-array.prototype.entries
features: [Array]
flags: []
---*/
const a = ["x", "y"];
assert.compareArray(Array.from(a.keys()), [0, 1]);
assert.compareArray(Array.from(a.values()), ["x", "y"]);
const ent = Array.from(a.entries());
assert.compareArray(ent[0], [0, "x"]);
assert.compareArray(ent[1], [1, "y"]);
