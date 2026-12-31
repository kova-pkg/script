/*---
description: Computed property names in object literal
esid: sec-ecmascript-language-expressions
---*/
const k = "foo"; const o = { [k]: 1, ["b" + "ar"]: 2 }; assert.sameValue(o.foo, 1); assert.sameValue(o.bar, 2);
