/*---
description: Reflect.get, Reflect.set, Reflect.has
esid: sec-ecmascript-language-expressions
---*/
const o = { x: 1 }; assert.sameValue(Reflect.has(o, "x"), true); assert.sameValue(Reflect.set(o, "y", 2), true); assert.sameValue(Reflect.get(o, "y"), 2);
