/*---
description: Template literal preserves newlines
esid: sec-ecmascript-language-expressions
---*/
const s = `a
b
c`; assert.sameValue(s.split("\n").length, 3);
