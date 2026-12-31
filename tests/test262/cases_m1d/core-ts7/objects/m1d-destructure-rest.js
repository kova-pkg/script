/*---
description: Object rest captures remaining own properties
esid: sec-ecmascript-language-expressions
---*/
const { a, ...rest } = { a: 1, b: 2, c: 3 }; assert.sameValue(a, 1); assert.sameValue(rest.b, 2); assert.sameValue(rest.c, 3); assert.sameValue("a" in rest, false);
