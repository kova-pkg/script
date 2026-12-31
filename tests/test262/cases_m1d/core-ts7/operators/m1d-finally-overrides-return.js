/*---
description: finally return overrides try return
esid: sec-ecmascript-language-expressions
---*/
function f() { try { return 1; } finally { return 2; } } assert.sameValue(f(), 2);
