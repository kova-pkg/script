/*---
description: do-while executes body at least once
esid: sec-ecmascript-language-expressions
---*/
let n = 0; do { n++; } while (false); assert.sameValue(n, 1);
