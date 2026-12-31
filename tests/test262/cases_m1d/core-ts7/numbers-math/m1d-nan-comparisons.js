/*---
description: NaN compares false with everything including itself
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(NaN === NaN, false); assert.sameValue(NaN < 1, false); assert.sameValue(NaN > 1, false); assert.sameValue(NaN <= NaN, false);
