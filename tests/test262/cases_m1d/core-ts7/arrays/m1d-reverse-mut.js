/*---
description: Array.reverse mutates in place and returns same array
esid: sec-ecmascript-language-expressions
---*/
const a = [1,2,3,4]; const r = a.reverse(); assert.sameValue(r, a); assert.sameValue(a.join(","), "4,3,2,1");
