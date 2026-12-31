/*---
description: Array.from converts Set to array
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Array.from(new Set([3, 1, 3, 2])).join(","), "3,1,2");
