/*---
description: Array.from splits string into characters
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Array.from("abc").join("-"), "a-b-c");
