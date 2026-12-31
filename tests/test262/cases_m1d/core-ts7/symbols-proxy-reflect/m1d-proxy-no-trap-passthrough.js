/*---
description: Proxy with empty handler forwards operations
esid: sec-ecmascript-language-expressions
---*/
const t = { a: 1 }; const p = new Proxy(t, {}); p.b = 2; assert.sameValue(t.b, 2); assert.sameValue(p.a, 1);
