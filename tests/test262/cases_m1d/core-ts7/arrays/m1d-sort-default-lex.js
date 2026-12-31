/*---
description: Array.sort default sorts lexicographically
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([10, 2, 1, 20].sort().join(","), "1,10,2,20");
