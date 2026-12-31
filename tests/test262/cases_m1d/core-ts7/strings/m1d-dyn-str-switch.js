/*---
description: Dynamic heap string matches string case in switch
esid: sec-ecmascript-language-expressions
---*/
const k = "ok" + "_" + 1; let r = 0; switch (k) { case "ok_1": r = 42; break; default: r = 1; } assert.sameValue(r, 42);
