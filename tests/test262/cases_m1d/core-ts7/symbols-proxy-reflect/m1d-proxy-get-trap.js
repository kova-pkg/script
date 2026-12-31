/*---
description: Proxy get trap intercepts reads
esid: sec-ecmascript-language-expressions
---*/
const p = new Proxy({ a: 10 }, { get(t, k) { return k in t ? t[k] * 2 : -1; } }); assert.sameValue(p.a, 20); assert.sameValue(p.b, -1);
