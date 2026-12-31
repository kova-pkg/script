/*---
description: String.indexOf finds substring and respects position
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("banana".indexOf("an"), 1); assert.sameValue("banana".indexOf("an", 2), 3); assert.sameValue("banana".indexOf("zz"), -1);
