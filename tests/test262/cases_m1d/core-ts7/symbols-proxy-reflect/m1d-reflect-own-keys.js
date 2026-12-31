/*---
description: Reflect.ownKeys returns string keys
esid: sec-ecmascript-language-expressions
---*/
const o = { a: 1, b: 2 }; assert.sameValue(Reflect.ownKeys(o).join(","), "a,b");
