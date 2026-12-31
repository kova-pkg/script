/*---
description: Named function expression recurses via its own name
esid: sec-ecmascript-language-expressions
---*/
const f = function self(n) { return n <= 0 ? 0 : n + self(n - 1); }; assert.sameValue(f(10), 55);
