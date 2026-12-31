/*---
description: Upvalue survives caller frame return
esid: sec-ecmascript-language-expressions
---*/
function outer() { const secret = { v: 123 }; return () => secret.v; } const fn = outer(); assert.sameValue(fn(), 123);
