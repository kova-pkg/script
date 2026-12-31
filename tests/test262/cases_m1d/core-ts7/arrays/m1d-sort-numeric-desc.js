/*---
description: Array.sort numeric descending comparator
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([10, 2, 1, 20].sort((a, b) => b - a).join(","), "20,10,2,1");
