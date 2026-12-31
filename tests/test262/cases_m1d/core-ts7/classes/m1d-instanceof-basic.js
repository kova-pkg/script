/*---
description: instanceof checks class prototype chain
esid: sec-ecmascript-language-expressions
---*/
class A {} class B extends A {} const b = new B(); assert.sameValue(b instanceof B, true); assert.sameValue(b instanceof A, true); assert.sameValue(b instanceof Object, true);
