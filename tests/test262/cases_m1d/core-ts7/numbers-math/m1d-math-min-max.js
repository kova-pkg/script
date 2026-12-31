/*---
description: Math.min and Math.max with multiple args
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Math.min(5, -2, 8, 0), -2); assert.sameValue(Math.max(5, -2, 8, 0), 8); assert.sameValue(Math.min(), Infinity); assert.sameValue(Math.max(), -Infinity);
