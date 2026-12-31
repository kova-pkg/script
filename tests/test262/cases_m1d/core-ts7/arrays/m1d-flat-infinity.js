/*---
description: Array.flat(Infinity) flattens arbitrarily deep
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, [2, [3, [4, [5]]]]].flat(Infinity).join(","), "1,2,3,4,5");
