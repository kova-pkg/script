/*---
description: Array.every on empty array is true
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([].every(() => false), true);
