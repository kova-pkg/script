/*---
description: Array.fill fills specified range
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1,2,3,4,5].fill(0, 1, 4).join(","), "1,0,0,0,5");
