/*---
description: Generator receives values sent via next(val)
esid: sec-ecmascript-language-expressions
---*/
function* acc() { const a = yield 1; const b = yield a + 10; return b * 2; } const it = acc(); assert.sameValue(it.next().value, 1); assert.sameValue(it.next(5).value, 15); assert.sameValue(it.next(21).value, 42);
