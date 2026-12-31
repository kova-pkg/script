/*---
description: BigInt parses i64 MIN accurately
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(String(BigInt("-9223372036854775808")), "-9223372036854775808");
