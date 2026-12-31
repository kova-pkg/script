/*---
description: Map entries iterate with for-of destructuring
esid: sec-ecmascript-language-expressions
---*/
let s = 0; const m = new Map([["a", 10], ["b", 32]]); for (const [k, v] of m) { s += v; } assert.sameValue(s, 42);
