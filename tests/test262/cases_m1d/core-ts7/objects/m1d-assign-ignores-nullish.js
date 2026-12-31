/*---
description: Object.assign ignores null and undefined sources
esid: sec-ecmascript-language-expressions
---*/
const r = Object.assign({ a: 1 }, null, undefined, { b: 2 }); assert.sameValue(r.a, 1); assert.sameValue(r.b, 2);
