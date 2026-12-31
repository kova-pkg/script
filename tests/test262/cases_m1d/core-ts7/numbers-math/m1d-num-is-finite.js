/*---
description: Number.isFinite rejects NaN, Infinity, non-numbers
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Number.isFinite(42), true); assert.sameValue(Number.isFinite(Infinity), false); assert.sameValue(Number.isFinite(NaN), false); assert.sameValue(Number.isFinite("42"), false);
