/*---
description: RegExp +, *, ? and {m,n} quantifiers
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/^a{2,4}$/.test("aaa"), true); assert.sameValue(/^a{2,4}$/.test("a"), false); assert.sameValue(/^ab?c$/.test("ac"), true);
