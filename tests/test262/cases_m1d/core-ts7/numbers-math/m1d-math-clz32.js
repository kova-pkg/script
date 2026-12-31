/*---
description: Math.clz32 counts leading zeros
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Math.clz32(1), 31); assert.sameValue(Math.clz32(0), 32); assert.sameValue(Math.clz32(1024), 21);
