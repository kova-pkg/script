/*---
description: Comma operator evaluates all and returns last
esid: sec-ecmascript-language-expressions
---*/
let x = 0; const r = (x += 1, x += 2, x * 10); assert.sameValue(r, 30);
