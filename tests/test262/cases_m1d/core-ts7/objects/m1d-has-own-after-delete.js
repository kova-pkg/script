/*---
description: Object.hasOwn returns false after delete
esid: sec-ecmascript-language-expressions
---*/
const o = { x: 1 }; delete o.x; assert.sameValue(Object.hasOwn(o, "x"), false);
