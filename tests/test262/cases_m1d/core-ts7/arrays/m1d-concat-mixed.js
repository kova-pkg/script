/*---
description: Array.concat mixes arrays and scalar values
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1].concat([2, 3], 4, [5]).join(","), "1,2,3,4,5");
