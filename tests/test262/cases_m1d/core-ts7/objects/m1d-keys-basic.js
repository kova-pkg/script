/*---
description: Object.keys returns own enumerable string keys
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Object.keys({ a: 1, b: 2, c: 3 }).join(","), "a,b,c");
