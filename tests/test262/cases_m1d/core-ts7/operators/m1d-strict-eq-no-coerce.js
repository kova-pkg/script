/*---
description: Strict equality never coerces types
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(1 === "1", false); assert.sameValue(null === undefined, false); assert.sameValue(false === 0, false);
