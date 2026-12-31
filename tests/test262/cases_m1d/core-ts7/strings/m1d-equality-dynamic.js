/*---
description: Dynamic string concatenation equals literal
esid: sec-ecmascript-language-expressions
---*/
const p = "he"; const q = "llo"; assert.sameValue(p + q === "hello", true); assert.sameValue((p + q) !== "world", true);
