/*---
description: Spreading null/undefined inside object literal is a no-op
esid: sec-ecmascript-language-expressions
---*/
const o = { a: 1, ...null, ...undefined, b: 2 }; assert.sameValue(o.a + o.b, 3);
