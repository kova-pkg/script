/*---
description: Array.flat with 0 or negative depth does not flatten
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, [2]].flat(0).length, 2); assert.sameValue([1, [2]].flat(-5).length, 2);
