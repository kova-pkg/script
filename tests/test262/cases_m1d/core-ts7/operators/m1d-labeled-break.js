/*---
description: labeled break exits outer loop
esid: sec-ecmascript-language-expressions
---*/
let last = ""; outer: for (let i = 0; i < 4; i++) { for (let j = 0; j < 4; j++) { last = i + "," + j; if (i === 1 && j === 2) break outer; } } assert.sameValue(last, "1,2");
