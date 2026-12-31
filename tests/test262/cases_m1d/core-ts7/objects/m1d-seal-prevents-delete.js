/*---
description: Object.seal marks object sealed and non-extensible
esid: sec-ecmascript-language-expressions
---*/
const o = Object.seal({ a: 1 }); assert.sameValue(Object.isSealed(o), true); assert.sameValue(Object.isExtensible(o), false); o.a = 2; assert.sameValue(o.a, 2);
