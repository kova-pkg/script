/*---
description: String.slice positive range
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("hello world".slice(0, 5), "hello"); assert.sameValue("hello world".slice(6), "world");
