/*---
description: for-of iterates array elements in order
esid: sec-ecmascript-language-expressions
---*/
let s = 0; for (const x of [10, 20, 30]) { s += x; } assert.sameValue(s, 60);
