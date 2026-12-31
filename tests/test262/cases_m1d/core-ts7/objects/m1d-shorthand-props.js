/*---
description: Shorthand properties and methods
esid: sec-ecmascript-language-expressions
---*/
const x = 10, y = 20; const o = { x, y, sum() { return this.x + this.y; } }; assert.sameValue(o.sum(), 30);
