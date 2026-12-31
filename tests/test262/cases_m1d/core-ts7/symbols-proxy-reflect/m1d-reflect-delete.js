/*---
description: Reflect.deleteProperty deletes own property
esid: sec-ecmascript-language-expressions
---*/
const o = { a: 1, b: 2 }; assert.sameValue(Reflect.deleteProperty(o, "a"), true); assert.sameValue("a" in o, false);
