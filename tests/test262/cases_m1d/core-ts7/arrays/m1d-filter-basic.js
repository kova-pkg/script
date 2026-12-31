/*---
description: Array.filter selects matching elements
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1,2,3,4,5,6].filter(x => x % 2 === 0).join(","), "2,4,6");
