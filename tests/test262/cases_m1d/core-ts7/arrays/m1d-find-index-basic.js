/*---
description: Array.findIndex returns index or -1
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([5, 12, 8, 130].findIndex(x => x > 10), 1); assert.sameValue([1,2].findIndex(x => x > 10), -1);
