/*---
description: String.charCodeAt returns UTF-16 code unit
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("ABC".charCodeAt(0), 65); assert.sameValue("ABC".charCodeAt(2), 67); assert.sameValue(Number.isNaN("A".charCodeAt(5)), true);
