/*---
description: Deeply nested object update
esid: sec-ecmascript-language-expressions
---*/
const s = { a: { b: { c: 1 } } }; s.a.b.c += 41; assert.sameValue(s.a.b.c, 42);
