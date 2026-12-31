/*---
description: JSON.parse nested object and array
esid: sec-ecmascript-language-expressions
---*/
const o = JSON.parse('{"a":[1,2,{"b":true}]}'); assert.sameValue(o.a[2].b, true); assert.sameValue(o.a[1], 2);
