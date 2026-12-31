/*---
description: Symbol.for shares symbols globally and Symbol.keyFor retrieves their key
esid: sec-symbol.for
features: [Symbol]
flags: []
---*/
const a = Symbol.for("kova.shared");
const b = Symbol.for("kova.shared");
assert.sameValue(a, b);
assert.sameValue(Symbol.keyFor(a), "kova.shared");
assert.sameValue(Symbol.keyFor(Symbol("local")), undefined);
