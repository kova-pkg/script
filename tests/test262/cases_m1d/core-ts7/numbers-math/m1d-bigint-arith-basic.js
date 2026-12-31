/*---
description: BigInt arithmetic operations
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(10n + 32n, 42n); assert.sameValue(50n - 8n, 42n); assert.sameValue(6n * 7n, 42n); assert.sameValue(85n / 2n, 42n); assert.sameValue(45n % 4n, 1n); assert.sameValue(2n ** 10n, 1024n);
