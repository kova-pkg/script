/*---
description: Proxy.revocable throws TypeError after revoke
esid: sec-ecmascript-language-expressions
---*/
const { proxy, revoke } = Proxy.revocable({ x: 1 }, {}); assert.sameValue(proxy.x, 1); revoke(); let threw = false; try { const _ = proxy.x; } catch (e) { threw = e instanceof TypeError; } assert.sameValue(threw, true);
