/*---
description: Destructured array parameter
esid: sec-ecmascript-language-expressions
---*/
function f([x, y]) { return x * y; } assert.sameValue(f([6, 7]), 42);
