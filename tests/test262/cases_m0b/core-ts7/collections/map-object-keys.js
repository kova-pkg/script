/*---
description: Map distinguishes distinct object instances by reference identity
esid: sec-map-objects
features: [Map]
flags: []
---*/
const k1 = { id: 1 };
const k2 = { id: 1 };
const m = new Map([[k1, "one"], [k2, "two"]]);
assert.sameValue(m.size, 2);
assert.sameValue(m.get(k1), "one");
assert.sameValue(m.get(k2), "two");
