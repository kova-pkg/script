/*---
description: String.includes empty string is true
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("abc".includes(""), true); assert.sameValue("".includes(""), true);
