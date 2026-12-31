/*---
description: Array.sort numeric ascending comparator
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([10, 2, 1, 20, -3].sort((a, b) => a - b).join(","), "-3,1,2,10,20");
