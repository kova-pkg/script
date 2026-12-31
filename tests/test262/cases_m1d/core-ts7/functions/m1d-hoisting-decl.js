/*---
description: Function declarations are hoisted
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(later(6), 42); function later(x) { return x * 7; }
