/*---
description: Array.filter returns empty when none match
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1,3,5].filter(x => x % 2 === 0).length, 0);
