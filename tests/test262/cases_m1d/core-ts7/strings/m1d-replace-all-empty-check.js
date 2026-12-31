/*---
description: String.replaceAll replaces non-overlapping matches
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("aaaa".replaceAll("aa", "b"), "bb");
