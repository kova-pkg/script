/*---
description: finally runs side effect before try returns
esid: sec-ecmascript-language-expressions
---*/
let ran = false; function f() { try { return 42; } finally { ran = true; } } assert.sameValue(f(), 42); assert.sameValue(ran, true);
