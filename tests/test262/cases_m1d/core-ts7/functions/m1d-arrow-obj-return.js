/*---
description: Arrow returning object literal
esid: sec-ecmascript-language-expressions
---*/
const mk = x => ({ val: x }); assert.sameValue(mk(5).val, 5);
