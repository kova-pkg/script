/*---
description: Dynamic heap string works as object property key
esid: sec-ecmascript-language-expressions
---*/
const o = {}; const k = "dyn_" + 123; o[k] = 77; assert.sameValue(o["dyn_123"], 77); assert.sameValue(o[k], 77);
