/*---
description: BigInt bitwise operations
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(12n & 10n, 8n); assert.sameValue(12n | 10n, 14n); assert.sameValue(12n ^ 10n, 6n); assert.sameValue(1n << 5n, 32n); assert.sameValue(32n >> 3n, 4n);
