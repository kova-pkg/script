/*---
description: RegExp negated character class
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(/[^0-9]+/.exec("123abc")[0], "abc");
