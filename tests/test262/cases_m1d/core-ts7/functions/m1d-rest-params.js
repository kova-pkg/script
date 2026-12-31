/*---
description: Rest parameters gather trailing args
esid: sec-ecmascript-language-expressions
---*/
function sum(first, ...rest) { return rest.reduce((a, b) => a + b, first); } assert.sameValue(sum(1, 2, 3, 4), 10);
