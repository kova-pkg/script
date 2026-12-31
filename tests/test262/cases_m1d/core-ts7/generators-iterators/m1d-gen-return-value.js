/*---
description: Generator return value appears in done step
esid: sec-ecmascript-language-expressions
---*/
function* g() { yield 1; return 99; } const it = g(); assert.sameValue(it.next().value, 1); const d = it.next(); assert.sameValue(d.done, true); assert.sameValue(d.value, 99);
