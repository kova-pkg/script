/*---
description: String.startsWith/endsWith empty string is always true
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("abc".startsWith(""), true); assert.sameValue("abc".endsWith(""), true); assert.sameValue("".startsWith(""), true);
