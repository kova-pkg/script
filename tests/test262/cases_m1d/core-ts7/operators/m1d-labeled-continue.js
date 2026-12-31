/*---
description: labeled continue advances outer loop
esid: sec-ecmascript-language-expressions
---*/
let count = 0; outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { if (j === 1) continue outer; count++; } } assert.sameValue(count, 3);
