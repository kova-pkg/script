/*---
description: Map.prototype.getOrInsert returns the existing value without overwriting
esid: sec-map.prototype.getorinsert
features: [upsert]
flags: []
---*/
const m = new Map([["a", 1]]);
assert.sameValue(m.getOrInsert("a", 99), 1);
assert.sameValue(m.getOrInsert("b", 2), 2);
assert.sameValue(m.get("a"), 1);
assert.sameValue(m.get("b"), 2);
