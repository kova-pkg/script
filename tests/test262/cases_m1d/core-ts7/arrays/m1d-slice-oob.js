/*---
description: Array.slice out of bounds clamps cleanly
esid: sec-ecmascript-language-expressions
---*/
assert.sameValue([1,2,3].slice(-10, 100).join(","), "1,2,3"); assert.sameValue([1,2,3].slice(5, 6).length, 0);
