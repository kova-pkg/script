/*---
description: Lexicographical string comparisons
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("apple" < "banana", true); assert.sameValue("z" > "a", true); assert.sameValue("abc" <= "abc", true); assert.sameValue("abc" >= "abd", false);
