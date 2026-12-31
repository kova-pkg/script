/*---
description: Closure-backed memoization cache
esid: sec-ecmascript-language-expressions
---*/
let calls = 0; function memo(fn) { const cache = new Map(); return x => { if (cache.has(x)) return cache.get(x); const r = fn(x); cache.set(x, r); return r; }; } const m = memo(x => { calls++; return x * x; }); assert.sameValue(m(6), 36); assert.sameValue(m(6), 36); assert.sameValue(calls, 1);
