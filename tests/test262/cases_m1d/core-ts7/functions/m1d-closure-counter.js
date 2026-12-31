/*---
description: Closure captures mutable binding
esid: sec-ecmascript-language-expressions
---*/
function makeCounter(start) { let n = start; return () => { n += 1; return n; }; } const c = makeCounter(10); assert.sameValue(c(), 11); assert.sameValue(c(), 12);
