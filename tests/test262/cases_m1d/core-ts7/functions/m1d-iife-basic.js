/*---
description: IIFE executes immediately and returns value
esid: sec-ecmascript-language-expressions
---*/
const r = (function(x) { return x * 2; })(21); assert.sameValue(r, 42);
