/*---
description: Array.some on empty array is false
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([].some(() => true), false);
