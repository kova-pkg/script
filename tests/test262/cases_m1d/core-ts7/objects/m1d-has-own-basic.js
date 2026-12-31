/*---
description: Object.hasOwn checks own vs inherited
esid: sec-ecmascript-language-expressions
---*/
const p = { inh: 1 }; const o = Object.create(p); o.own = 2; assert.sameValue(Object.hasOwn(o, "own"), true); assert.sameValue(Object.hasOwn(o, "inh"), false); assert.sameValue(Object.hasOwn(o, "missing"), false);
