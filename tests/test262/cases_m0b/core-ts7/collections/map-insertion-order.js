/*---
description: Map preserves key insertion order and keeps slot when overwriting an existing key
esid: sec-map-objects
features: [Map]
flags: []
---*/
const m = new Map([["first", 1], ["second", 2], ["third", 3]]);
m.set("first", 10);
assert.compareArray(Array.from(m.keys()), ["first", "second", "third"]);
assert.compareArray(Array.from(m.values()), [10, 2, 3]);
