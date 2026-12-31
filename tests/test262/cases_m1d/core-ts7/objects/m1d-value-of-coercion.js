/*---
description: Custom valueOf participates in arithmetic
esid: sec-ecmascript-language-expressions
---*/
const o = { valueOf() { return 21; } }; assert.sameValue(o + 21, 42);
