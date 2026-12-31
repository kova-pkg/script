/*---
description: String.indexOf clamps negative position to 0
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("abc".indexOf("a", -10), 0);
