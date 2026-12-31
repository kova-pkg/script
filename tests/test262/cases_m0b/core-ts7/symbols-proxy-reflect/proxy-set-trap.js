/*---
description: Proxy set trap validates and transforms property writes
esid: sec-proxy-object-internal-methods-and-internal-slots
features: [Proxy]
flags: []
---*/
const target = {};
const p = new Proxy(target, {
  set(t, prop, value) {
    if (typeof value !== "number") throw new TypeError("number required");
    t[prop] = value * 2;
    return true;
  },
});
p.score = 21;
assert.sameValue(target.score, 42);
assert.throws(TypeError, () => { p.score = "bad"; });
