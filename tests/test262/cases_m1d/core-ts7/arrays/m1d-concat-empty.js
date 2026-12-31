/*---
description: Array.concat with empty arrays
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([].concat([], []).length, 0); assert.sameValue([1].concat([]).join(","), "1");
