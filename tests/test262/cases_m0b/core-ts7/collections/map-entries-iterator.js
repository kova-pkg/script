/*---
description: Map.prototype.entries yields [key, value] pairs in insertion order
esid: sec-map.prototype.entries
features: [Map]
flags: []
---*/
const entries = Array.from(new Map([["a", 1], ["b", 2]]).entries());
assert.compareArray(entries[0], ["a", 1]);
assert.compareArray(entries[1], ["b", 2]);
