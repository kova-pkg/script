/*---
description: typeof BigInt is 'bigint'
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(typeof 10n, "bigint"); assert.sameValue(typeof BigInt(0), "bigint");
