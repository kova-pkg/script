/*---
description: Remainder preserves sign of dividend
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(-7 % 3, -1); assert.sameValue(7 % -3, 1);
