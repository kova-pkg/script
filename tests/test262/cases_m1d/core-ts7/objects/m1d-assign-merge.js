/*---
description: Object.assign merges sources left to right
esid: sec-ecmascript-language-expressions
---*/
const t = { a: 1 }; const r = Object.assign(t, { b: 2 }, { a: 3, c: 4 }); assert.sameValue(r, t); assert.sameValue(t.a, 3); assert.sameValue(t.b, 2); assert.sameValue(t.c, 4);
