/*---
description: Array.from with mapping callback
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue(Array.from([1, 2, 3], x => x * x).join(","), "1,4,9");
