/*---
description: Array.shift on empty array returns undefined
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([].shift(), undefined);
