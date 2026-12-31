/*---
description: RegExp character classes \d \w \s
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/^\d+$/.test("12345"), true); assert.sameValue(/^\w+$/.test("foo_1"), true); assert.sameValue(/\s+/.test("a b"), true);
