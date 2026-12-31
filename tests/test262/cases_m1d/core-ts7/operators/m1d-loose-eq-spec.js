/*---
description: Loose equality coercion rules
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(null == undefined, true); assert.sameValue(1 == "1", true); assert.sameValue(true == 1, true); assert.sameValue(false == 0, true); assert.sameValue("" == 0, true); assert.sameValue(null == 0, false);
