/*---
description: Two closures share the same mutable outer variable
esid: sec-ecmascript-language-expressions
---*/
function pair() { let v = 0; return { get: () => v, set: x => { v = x; } }; } const p = pair(); p.set(99); assert.sameValue(p.get(), 99);
