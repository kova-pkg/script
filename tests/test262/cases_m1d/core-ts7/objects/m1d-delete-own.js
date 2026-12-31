/*---
description: delete removes own property
esid: sec-ecmascript-language-expressions
---*/
const o = { a: 1, b: 2 }; assert.sameValue(delete o.a, true); assert.sameValue("a" in o, false); assert.sameValue(o.b, 2);
