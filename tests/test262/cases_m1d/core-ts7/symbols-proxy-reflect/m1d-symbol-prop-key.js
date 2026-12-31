/*---
description: Symbol properties do not appear in Object.keys
esid: sec-ecmascript-language-expressions
---*/
const s = Symbol("hidden"); const o = { a: 1, [s]: 42 }; assert.sameValue(o[s], 42); assert.sameValue(Object.keys(o).join(","), "a");
