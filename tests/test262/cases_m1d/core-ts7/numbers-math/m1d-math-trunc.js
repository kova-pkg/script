/*---
description: Math.trunc strips fractional part
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Math.trunc(3.9), 3); assert.sameValue(Math.trunc(-3.9), -3);
