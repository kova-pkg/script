/*---
description: Object.setPrototypeOf changes prototype
esid: sec-ecmascript-language-expressions
---*/
const o = {}; const p = { magic: 77 }; Object.setPrototypeOf(o, p); assert.sameValue(o.magic, 77);
