/*---
description: Math.abs handles positives, negatives, zero, NaN
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Math.abs(-5), 5); assert.sameValue(Math.abs(5), 5); assert.sameValue(Math.abs(0), 0); assert.sameValue(Number.isNaN(Math.abs(NaN)), true);
