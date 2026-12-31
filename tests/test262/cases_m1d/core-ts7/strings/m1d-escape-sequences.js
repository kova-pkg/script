/*---
description: Escape sequences in string literals
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("\n".length, 1); assert.sameValue("\t".length, 1); assert.sameValue("\\".length, 1); assert.sameValue("\"".length, 1);
