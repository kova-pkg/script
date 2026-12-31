/*---
description: Proxy.revocable returns a proxy that throws TypeError after revoke() is called
esid: sec-proxy.revocable
features: [Proxy]
flags: []
---*/
const { proxy, revoke } = Proxy.revocable({ x: 1 }, {});
assert.sameValue(proxy.x, 1);
revoke();
assert.throws(TypeError, () => proxy.x);
