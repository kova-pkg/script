/*---
description: Overwriting property with different value types
esid: sec-ecmascript-language-expressions
---*/
const o = { v: 1 }; o.v = "str"; assert.sameValue(o.v, "str"); o.v = { nested: true }; assert.sameValue(o.v.nested, true);
