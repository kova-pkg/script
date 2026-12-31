/*---
description: Array.findLastIndex returns last matching index
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([5, 12, 8, 130, 44].findLastIndex(x => x > 100), 3);
