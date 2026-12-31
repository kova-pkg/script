/*---
description: Generator yields sequence and finishes
esid: sec-ecmascript-language-expressions
---*/
function* g() { yield 1; yield 2; yield 3; } assert.sameValue(Array.from(g()).join(","), "1,2,3");
