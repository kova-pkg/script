/*---
description: Object.is distinguishes NaN and signed zeros
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Object.is(NaN, NaN), true); assert.sameValue(Object.is(+0, -0), false); assert.sameValue(Object.is(1, 1), true); assert.sameValue(Object.is({}, {}), false);
