/*---
description: Proxy has trap intercepts in operator
esid: sec-ecmascript-language-expressions
---*/
const p = new Proxy({ a: 1 }, { has(t, k) { return k === "secret" ? false : k in t; } }); assert.sameValue("a" in p, true); assert.sameValue("secret" in p, false);
