/*---
description: Number.isNaN does not coerce
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Number.isNaN(NaN), true); assert.sameValue(Number.isNaN("NaN"), false); assert.sameValue(Number.isNaN(undefined), false);
