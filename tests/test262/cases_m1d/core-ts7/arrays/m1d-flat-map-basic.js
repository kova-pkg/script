/*---
description: Array.flatMap maps and flattens one level
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1, 2, 3].flatMap(x => [x, x * 10]).join(","), "1,10,2,20,3,30");
