/*---
description: Logical AND assignment &&=
esid: sec-ecmascript-language-expressions
---*/
let a = 1; a &&= 42; let b = 0; b &&= 42; assert.sameValue(a, 42); assert.sameValue(b, 0);
