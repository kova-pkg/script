/*---
description: Set.forEach iterates all values
esid: sec-ecmascript-language-expressions
---*/
let sum = 0; new Set([5, 10, 15]).forEach(v => { sum += v; }); assert.sameValue(sum, 30);
