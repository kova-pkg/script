/*---
description: Array.flat depth 2
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, [2, [3, [4]]]].flat(2).length, 4);
