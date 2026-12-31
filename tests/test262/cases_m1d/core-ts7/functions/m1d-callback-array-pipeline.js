/*---
description: Passing named function as callback
esid: sec-ecmascript-language-expressions
---*/
const double = x => x * 2; assert.sameValue([1, 2, 3].map(double).join(","), "2,4,6");
