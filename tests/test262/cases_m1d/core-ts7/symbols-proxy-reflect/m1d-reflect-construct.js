/*---
description: Reflect.construct instantiates class
esid: sec-ecmascript-language-expressions
---*/
class P { constructor(x) { this.x = x; } } const p = Reflect.construct(P, [7]); assert.sameValue(p instanceof P, true); assert.sameValue(p.x, 7);
