/*---
description: Object.defineProperty non-enumerable hidden from Object.keys
esid: sec-ecmascript-language-expressions
---*/
const o = { a: 1 }; Object.defineProperty(o, "h", { value: 2, enumerable: false }); assert.sameValue(Object.keys(o).join(","), "a"); assert.sameValue(o.h, 2);
