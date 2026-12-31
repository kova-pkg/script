/*---
description: Map treats NaN as equal to NaN and -0 as equal to +0 for keys
esid: sec-map-objects
features: [Map]
flags: []
---*/
const m = new Map();
m.set(NaN, "nan");
m.set(-0, "zero");
assert.sameValue(m.get(NaN), "nan");
assert.sameValue(m.get(+0), "zero");
m.set(+0, "updated");
assert.sameValue(m.size, 2);
assert.sameValue(m.get(-0), "updated");
