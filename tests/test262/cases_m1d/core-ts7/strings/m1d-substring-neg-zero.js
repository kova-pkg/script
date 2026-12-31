/*---
description: String.substring clamps both negatives to 0
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("hello".substring(-5, -1), "");
