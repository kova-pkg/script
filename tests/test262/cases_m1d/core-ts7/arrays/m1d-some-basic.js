/*---
description: Array.some short-circuits on first truthy
esid: sec-ecmascript-language-expressions
---*/
let calls = 0; const r = [1, 2, 3, 4].some(x => { calls++; return x === 2; }); assert.sameValue(r, true); assert.sameValue(calls, 2);
