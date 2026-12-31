/*---
description: Array.reverse single and empty arrays
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([9].reverse().join(","), "9"); assert.sameValue([].reverse().length, 0);
