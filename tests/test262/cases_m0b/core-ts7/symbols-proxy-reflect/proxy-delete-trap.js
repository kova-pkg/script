/*---
description: Proxy deleteProperty trap intercepts delete operations
esid: sec-proxy-object-internal-methods-and-internal-slots
features: [Proxy]
flags: []
---*/
const target = { a: 1, b: 2 };
const deleted = [];
const p = new Proxy(target, {
  deleteProperty(t, prop) {
    deleted.push(prop);
    delete t[prop];
    return true;
  },
});
delete p.a;
assert.compareArray(deleted, ["a"]);
assert.sameValue("a" in target, false);
