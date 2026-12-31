/*---
description: Class getter and setter
esid: sec-ecmascript-language-expressions
---*/
class Box { constructor(v) { this._v = v; } get val() { return this._v; } set val(x) { this._v = x; } } const b = new Box(1); b.val = 9; assert.sameValue(b.val, 9);
