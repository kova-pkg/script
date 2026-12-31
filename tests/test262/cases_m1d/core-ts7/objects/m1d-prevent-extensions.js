/*---
description: Object.preventExtensions makes isExtensible false
esid: sec-ecmascript-language-expressions
---*/
const o = { a: 1 }; Object.preventExtensions(o); assert.sameValue(Object.isExtensible(o), false);
