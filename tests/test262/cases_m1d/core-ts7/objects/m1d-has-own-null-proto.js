/*---
description: Object.hasOwn works on null-prototype objects
esid: sec-ecmascript-language-expressions
---*/
const o = Object.create(null); o.x = 1; assert.sameValue(Object.hasOwn(o, "x"), true);
