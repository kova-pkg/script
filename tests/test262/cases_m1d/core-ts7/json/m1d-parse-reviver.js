/*---
description: JSON.parse reviver transforms values
esid: sec-ecmascript-language-expressions
---*/
const o = JSON.parse('{"a":2,"b":3}', (k, v) => typeof v === "number" ? v * 10 : v); assert.sameValue(o.a, 20); assert.sameValue(o.b, 30);
