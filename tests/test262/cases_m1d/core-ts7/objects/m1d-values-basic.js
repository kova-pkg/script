/*---
description: Object.values returns own enumerable values
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Object.values({ a: 1, b: 2, c: 3 }).join(","), "1,2,3");
