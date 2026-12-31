/*---
description: String.slice negative indices
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("hello world".slice(-5), "world"); assert.sameValue("hello world".slice(-5, -1), "worl");
