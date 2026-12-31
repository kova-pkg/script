/*---
description: Object.prototype.hasOwnProperty basic
esid: sec-ecmascript-language-expressions
---*/
const p = { inh: 1 }; const o = Object.create(p); o.own = 2; assert.sameValue(o.hasOwnProperty("own"), true); assert.sameValue(o.hasOwnProperty("inh"), false);
