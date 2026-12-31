/*---
description: BigInt compares accurately with Number
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(10n === 10, false); assert.sameValue(10n == 10, true); assert.sameValue(10n > 9, true); assert.sameValue(10n < 11, true); assert.sameValue(9 < 10n, true); assert.sameValue(10n <= 10.0, true); assert.sameValue(10n < 10.5, true); assert.sameValue(10n == 10.5, false);
