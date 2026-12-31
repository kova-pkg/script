/*---
description: Object.create(null) has null prototype
esid: sec-ecmascript-language-expressions
---*/
const o = Object.create(null); o.a = 7; assert.sameValue(Object.getPrototypeOf(o), null); assert.sameValue(o.a, 7);
