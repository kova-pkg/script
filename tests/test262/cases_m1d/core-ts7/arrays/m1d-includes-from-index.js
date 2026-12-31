/*---
description: Array.includes negative fromIndex
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, 2, 3, 4].includes(3, -2), true); assert.sameValue([1, 2, 3, 4].includes(1, -2), false);
