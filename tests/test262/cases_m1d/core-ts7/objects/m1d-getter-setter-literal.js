/*---
description: Getter and setter in object literal
esid: sec-ecmascript-language-expressions
---*/
const o = { _n: 3, get n() { return this._n; }, set n(v) { this._n = v; } }; assert.sameValue(o.n, 3); o.n = 8; assert.sameValue(o.n, 8);
