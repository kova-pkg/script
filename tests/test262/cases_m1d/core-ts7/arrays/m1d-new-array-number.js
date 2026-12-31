/*---
description: new Array(n) allocates array of length n
esid: sec-ecmascript-language-expressions
---*/
const a = new Array(5); assert.sameValue(a.length, 5); assert.sameValue(a[0], undefined);
