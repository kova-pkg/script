/*---
description: Set values(), entries(), and forEach preserve insertion order
esid: sec-set.prototype.foreach
features: [Set]
flags: []
---*/
const s = new Set(["b", "a", "c"]);
assert.compareArray(Array.from(s.values()), ["b", "a", "c"]);
const ent = Array.from(s.entries());
assert.compareArray(ent[0], ["b", "b"]);
const seen = [];
s.forEach((v, k) => seen.push(v + ":" + k));
assert.compareArray(seen, ["b:b", "a:a", "c:c"]);
