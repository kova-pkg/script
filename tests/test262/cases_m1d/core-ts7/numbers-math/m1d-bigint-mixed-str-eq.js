/*---
description: BigInt loose equality with numeric string
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(42n == "42", true); assert.sameValue("42" == 42n, true); assert.sameValue(42n == "43", false); assert.sameValue(42n == "abc", false);
