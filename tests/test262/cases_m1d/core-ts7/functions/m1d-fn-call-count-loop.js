/*---
description: Many sequential function calls accumulate accurately
esid: sec-ecmascript-language-expressions
---*/
function add1(x) { return x + 1; } let s = 0; for (let i = 0; i < 500; i++) { s = add1(s); } assert.sameValue(s, 500);
