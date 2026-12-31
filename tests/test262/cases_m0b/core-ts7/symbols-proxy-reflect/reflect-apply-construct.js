/*---
description: Reflect.apply and Reflect.construct invoke callables and constructors
esid: sec-reflect.apply
features: [Reflect]
flags: []
---*/
function add(x, y) { return this.base + x + y; }
assert.sameValue(Reflect.apply(add, { base: 10 }, [2, 3]), 15);
class Pair { constructor(a, b) { this.a = a; this.b = b; } }
const p = Reflect.construct(Pair, [7, 8]);
assert.sameValue(p instanceof Pair, true);
assert.sameValue(p.a + p.b, 15);
