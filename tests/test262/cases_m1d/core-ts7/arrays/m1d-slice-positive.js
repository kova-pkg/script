/*---
description: Array.slice positive start and end
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([0,1,2,3,4].slice(1, 4).join(","), "1,2,3");
