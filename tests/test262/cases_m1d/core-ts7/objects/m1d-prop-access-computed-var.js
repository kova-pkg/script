/*---
description: Property access via variable key
esid: sec-ecmascript-language-expressions
---*/
const obj = { alpha: 11, beta: 31 }; const k1 = "alpha"; const k2 = "beta"; assert.sameValue(obj[k1] + obj[k2], 42);
