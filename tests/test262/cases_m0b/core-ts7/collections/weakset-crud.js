/*---
description: WeakSet tracks object membership and rejects primitive values
esid: sec-weakset-objects
features: [WeakSet]
flags: []
---*/
const ws = new WeakSet();
const o1 = {};
const o2 = {};
ws.add(o1);
assert.sameValue(ws.has(o1), true);
assert.sameValue(ws.has(o2), false);
assert.sameValue(ws.delete(o1), true);
assert.sameValue(ws.has(o1), false);
assert.throws(TypeError, () => ws.add(123));
