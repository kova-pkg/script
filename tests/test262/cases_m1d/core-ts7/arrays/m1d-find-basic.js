/*---
description: Array.find returns first matching element or undefined
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([5, 12, 8, 130].find(x => x > 10), 12); assert.sameValue([1,2].find(x => x > 10), undefined);
