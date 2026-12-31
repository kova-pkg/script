/*---
description: Empty string is falsy, non-empty is truthy
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Boolean(""), false); assert.sameValue(Boolean("0"), true); assert.sameValue(Boolean(" "), true);
