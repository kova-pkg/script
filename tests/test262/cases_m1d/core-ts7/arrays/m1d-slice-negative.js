/*---
description: Array.slice negative indices
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([0,1,2,3,4].slice(-3, -1).join(","), "2,3");
