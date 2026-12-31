/*---
description: Function.apply with empty array
esid: sec-ecmascript-language-expressions
---*/
function c() { return 7; } assert.sameValue(c.apply(null, []), 7);
