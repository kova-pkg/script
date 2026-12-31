/*---
description: Proxy has trap intercepts the in operator
esid: sec-proxy-object-internal-methods-and-internal-slots
features: [Proxy]
flags: []
---*/
const p = new Proxy({ _secret: 1, pub: 2 }, {
  has(t, prop) {
    if (prop === "_secret") return false;
    return prop in t;
  },
});
assert.sameValue("pub" in p, true);
assert.sameValue("_secret" in p, false);
