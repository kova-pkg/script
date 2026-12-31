/*---
description: Object.getOwnPropertyDescriptor returns undefined on missing
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Object.getOwnPropertyDescriptor({ a: 1 }, "b"), undefined);
