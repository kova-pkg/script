/*---
description: Deep JS recursion (240 frames) succeeds within default evaluator limit
esid: sec-ecmascript-language-expressions
---*/
function d(n) { return n <= 0 ? 0 : 1 + d(n - 1); } assert.sameValue(d(240), 240);
