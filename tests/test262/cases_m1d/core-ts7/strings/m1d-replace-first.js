/*---
description: String.replace replaces only first string occurrence
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("a-b-a".replace("a", "X"), "X-b-a");
