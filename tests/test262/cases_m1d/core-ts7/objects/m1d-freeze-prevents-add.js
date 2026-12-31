/*---
description: Object.freeze prevents adding properties
esid: sec-ecmascript-language-expressions
---*/
const o = Object.freeze({ a: 1 }); assert.sameValue(Object.isFrozen(o), true); assert.sameValue(Object.isExtensible(o), false);
