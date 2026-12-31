/*---
description: Array.of builds array from arguments
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Array.of(7).length, 1); assert.sameValue(Array.of(7)[0], 7); assert.sameValue(Array.of(1, 2, 3).join(","), "1,2,3");
