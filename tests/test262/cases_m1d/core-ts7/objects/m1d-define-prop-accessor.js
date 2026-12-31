/*---
description: Object.defineProperty getter and setter
esid: sec-ecmascript-language-expressions
---*/
let v = 0; const o = {}; Object.defineProperty(o, "p", { get() { return v + 1; }, set(x) { v = x * 2; }, configurable: true }); o.p = 5; assert.sameValue(v, 10); assert.sameValue(o.p, 11);
