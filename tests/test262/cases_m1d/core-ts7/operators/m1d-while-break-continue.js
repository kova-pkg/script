/*---
description: while loop with continue and break
esid: sec-ecmascript-language-expressions
---*/
let i = 0, s = 0; while (i < 20) { i++; if (i % 2 === 0) continue; if (i > 9) break; s += i; } assert.sameValue(s, 25);
