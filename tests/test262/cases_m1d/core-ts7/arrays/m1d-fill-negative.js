/*---
description: Array.fill negative start/end
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1,2,3,4].fill(9, -2).join(","), "1,2,9,9");
