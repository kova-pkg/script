/*---
description: String.split with empty delimiter splits characters
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("abc".split("").join("-"), "a-b-c");
