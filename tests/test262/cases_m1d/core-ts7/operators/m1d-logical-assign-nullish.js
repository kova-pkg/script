/*---
description: Nullish assignment ??=
esid: sec-ecmascript-language-expressions
---*/
let a = null; a ??= 10; let b = 0; b ??= 10; let c = ""; c ??= "x"; assert.sameValue(a, 10); assert.sameValue(b, 0); assert.sameValue(c, "");
