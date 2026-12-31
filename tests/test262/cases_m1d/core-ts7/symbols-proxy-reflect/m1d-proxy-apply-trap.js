/*---
description: Proxy apply trap intercepts function calls
esid: sec-ecmascript-language-expressions
---*/
const p = new Proxy((a, b) => a + b, { apply(fn, th, args) { return fn(...args) * 10; } }); assert.sameValue(p(2, 3), 50);
