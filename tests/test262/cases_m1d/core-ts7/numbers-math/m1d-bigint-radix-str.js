/*---
description: BigInt parses 0x/0o/0b string prefixes
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(BigInt("0xff"), 255n); assert.sameValue(BigInt("0o77"), 63n); assert.sameValue(BigInt("0b1010"), 10n);
