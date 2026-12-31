/*---
description: Array.every short-circuits on first falsy
esid: sec-ecmascript-language-expressions
---*/
let calls = 0; const r = [2, 4, 5, 6].every(x => { calls++; return x % 2 === 0; }); assert.sameValue(r, false); assert.sameValue(calls, 3);
