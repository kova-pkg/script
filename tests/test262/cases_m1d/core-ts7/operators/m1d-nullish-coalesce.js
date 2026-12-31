/*---
description: Nullish coalescing only checks null/undefined
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(null ?? 1, 1); assert.sameValue(undefined ?? 2, 2); assert.sameValue(0 ?? 3, 0); assert.sameValue("" ?? 4, ""); assert.sameValue(false ?? 5, false);
