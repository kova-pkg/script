/*---
description: Recursive factorial
esid: sec-ecmascript-language-expressions
---*/
function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); } assert.sameValue(fact(10), 3628800);
