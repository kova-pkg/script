/*---
description: Array.reduce with initial value
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1,2,3,4].reduce((acc, v) => acc + v, 10), 20);
