/*---
description: Class constructor and instance method
esid: sec-ecmascript-language-expressions
---*/
class Point { constructor(x, y) { this.x = x; this.y = y; } sum() { return this.x + this.y; } } const p = new Point(19, 23); assert.sameValue(p.sum(), 42);
