/*---
description: Array.reduce without initial value
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([2,3,4].reduce((acc, v) => acc * v), 24);
