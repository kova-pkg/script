/*---
description: Map supports set, get, has, delete, clear, and tracks size accurately
esid: sec-map-objects
features: [Map]
flags: []
---*/
const m = new Map();
assert.sameValue(m.size, 0);
m.set("a", 1).set("b", 2);
assert.sameValue(m.size, 2);
assert.sameValue(m.get("a"), 1);
assert.sameValue(m.has("b"), true);
assert.sameValue(m.has("c"), false);
assert.sameValue(m.delete("a"), true);
assert.sameValue(m.delete("a"), false);
assert.sameValue(m.size, 1);
m.clear();
assert.sameValue(m.size, 0);
