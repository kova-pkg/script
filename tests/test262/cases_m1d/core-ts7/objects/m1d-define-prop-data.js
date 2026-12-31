/*---
description: Object.defineProperty defines data property descriptor
esid: sec-ecmascript-language-expressions
---*/
const o = {}; Object.defineProperty(o, "x", { value: 42, writable: false, enumerable: true, configurable: true }); assert.sameValue(o.x, 42); const d = Object.getOwnPropertyDescriptor(o, "x"); assert.sameValue(d.writable, false); assert.sameValue(d.enumerable, true); assert.sameValue(d.configurable, true);
