/*---
description: String + number concatenates
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("val=" + 42, "val=42"); assert.sameValue(1 + 2 + "3", "33"); assert.sameValue("1" + 2 + 3, "123");
