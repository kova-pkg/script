/*---
description: Object spread copies enumerable own properties left-to-right with later keys winning
esid: sec-object-initializer
features: [object-spread]
flags: []
---*/
const a = { x: 1, y: 2 };
const b = { y: 20, z: 30 };
const merged = { ...a, ...b, z: 300 };
assert.sameValue(merged.x, 1);
assert.sameValue(merged.y, 20);
assert.sameValue(merged.z, 300);
a.x = 99;
assert.sameValue(merged.x, 1);
