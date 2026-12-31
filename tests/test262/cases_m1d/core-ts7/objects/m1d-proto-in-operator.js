/*---
description: in operator checks own and prototype chain
esid: sec-ecmascript-language-expressions
---*/
const p = { inh: true }; const o = Object.create(p); o.own = true; assert.sameValue("own" in o, true); assert.sameValue("inh" in o, true); assert.sameValue("nope" in o, false);
