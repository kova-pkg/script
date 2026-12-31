/*---
description: Array.isArray distinguishes arrays from non-arrays
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Array.isArray([]), true); assert.sameValue(Array.isArray({}), false); assert.sameValue(Array.isArray("abc"), false); assert.sameValue(Array.isArray(null), false);
