/*---
description: String.repeat repeats string n times
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue("ab".repeat(3), "ababab"); assert.sameValue("ab".repeat(0), "");
