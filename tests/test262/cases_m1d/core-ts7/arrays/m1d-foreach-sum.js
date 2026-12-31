/*---
description: Array.forEach visits every element with index
esid: sec-ecmascript-language-expressions
---*/
let s = 0; [2, 4, 6].forEach((v, i) => { s += v + i; }); assert.sameValue(s, 15);
