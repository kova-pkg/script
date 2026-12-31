/*---
description: Symbol.for and Symbol.keyFor round-trip global symbols
esid: sec-ecmascript-language-expressions
---*/
const s1 = Symbol.for("m1d.key"); const s2 = Symbol.for("m1d.key"); assert.sameValue(s1 === s2, true); assert.sameValue(Symbol.keyFor(s1), "m1d.key");
