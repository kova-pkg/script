/*---
description: Logical OR assignment ||=
esid: sec-ecmascript-language-expressions
---*/
let a = 0; a ||= 42; let b = 7; b ||= 42; assert.sameValue(a, 42); assert.sameValue(b, 7);
