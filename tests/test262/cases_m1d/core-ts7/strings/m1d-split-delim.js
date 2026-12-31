/*---
description: String.split by delimiter
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("a,b,c".split(",").join("|"), "a|b|c");
