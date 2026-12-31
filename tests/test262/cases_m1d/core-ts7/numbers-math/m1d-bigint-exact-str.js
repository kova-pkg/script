/*---
description: BigInt(string) preserves full precision beyond 2^53
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(BigInt("9007199254740993"), 9007199254740993n); assert.sameValue(BigInt("-9007199254740993"), -9007199254740993n);
