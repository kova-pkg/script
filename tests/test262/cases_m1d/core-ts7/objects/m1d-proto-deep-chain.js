/*---
description: Multi-level prototype chain lookup
esid: sec-ecmascript-language-expressions
---*/
const a = { val: 42 }; const b = Object.create(a); const c = Object.create(b); assert.sameValue(c.val, 42);
