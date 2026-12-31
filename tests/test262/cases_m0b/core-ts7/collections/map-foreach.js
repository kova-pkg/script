/*---
description: Map.prototype.forEach passes (value, key, map) in insertion order
esid: sec-map.prototype.foreach
features: [Map]
flags: []
---*/
const m = new Map([["x", 1], ["y", 2]]);
const seen = [];
m.forEach((v, k, ref) => {
  assert.sameValue(ref, m);
  seen.push(k + "=" + v);
});
assert.compareArray(seen, ["x=1", "y=2"]);
