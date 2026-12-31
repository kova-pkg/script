/*---
description: Configurable property can be redefined
esid: sec-ecmascript-language-expressions
---*/
const o = {}; Object.defineProperty(o, "a", { value: 1, configurable: true, writable: true }); Object.defineProperty(o, "a", { value: 2 }); assert.sameValue(o.a, 2);
