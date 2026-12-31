/*---
description: Array.reduce on empty array with init returns init
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([].reduce((a, b) => a + b, 99), 99);
