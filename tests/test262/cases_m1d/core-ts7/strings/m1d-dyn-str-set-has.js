/*---
description: Dynamic heap string matches literal in Set
esid: sec-ecmascript-language-expressions
---*/
const s = new Set(["foo" + "bar"]); assert.sameValue(s.has("foobar"), true);
