/*---
description: Array.flat default depth is 1
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, [2, [3]]].flat().length, 3);
