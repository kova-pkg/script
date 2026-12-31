/*---
description: Array.indexOf uses strict equality (NaN never matches)
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([NaN, 1].indexOf(NaN), -1);
