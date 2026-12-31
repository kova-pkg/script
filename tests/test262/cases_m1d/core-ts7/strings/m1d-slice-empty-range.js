/*---
description: String.slice start >= end returns empty
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("hello".slice(3, 3), ""); assert.sameValue("hello".slice(4, 2), "");
