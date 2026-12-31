/*---
description: Array.findLast returns last match
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([5, 12, 8, 130, 44].findLast(x => x > 10), 44);
