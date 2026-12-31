/*---
description: Dynamic heap string equals atom string in == and ===
esid: sec-ecmascript-language-expressions
---*/
const a = "abc" + "def"; const b = "abcdef"; assert.sameValue(a === b, true); assert.sameValue(a == b, true);
