/*---
description: String.replace with missing target returns original
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("hello".replace("z", "y"), "hello");
