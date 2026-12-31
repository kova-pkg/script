/*---
description: Calling non-function throws TypeError
esid: sec-ecmascript-language-expressions
---*/
let ok = false; try { const x = 42; x(); } catch (e) { ok = e instanceof TypeError; } assert.sameValue(ok, true);
