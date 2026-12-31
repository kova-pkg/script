/*---
description: parseInt parses decimal and radix strings
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(parseInt("42px", 10), 42); assert.sameValue(parseInt("ff", 16), 255); assert.sameValue(parseInt("1010", 2), 10);
