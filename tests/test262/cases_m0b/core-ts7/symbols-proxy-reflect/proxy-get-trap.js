/*---
description: Proxy get trap intercepts property reads and supplies defaults
esid: sec-proxy-object-internal-methods-and-internal-slots
features: [Proxy]
flags: []
---*/
const target = { known: 10 };
const p = new Proxy(target, {
  get(t, prop) { return prop in t ? t[prop] : 0; },
});
assert.sameValue(p.known, 10);
assert.sameValue(p.missing, 0);
