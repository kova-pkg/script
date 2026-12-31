/*---
description: WeakMap stores object-keyed entries and throws TypeError on primitive keys
esid: sec-weakmap-objects
features: [WeakMap]
flags: []
---*/
const wm = new WeakMap();
const key = {};
wm.set(key, 42);
assert.sameValue(wm.has(key), true);
assert.sameValue(wm.get(key), 42);
assert.sameValue(wm.delete(key), true);
assert.sameValue(wm.has(key), false);
assert.throws(TypeError, () => wm.set("primitive", 1));
