/*---
description: Early return exits nested loops cleanly
esid: sec-ecmascript-language-expressions
---*/
function findPair(n) { for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) { if (i + j === 5) return i * 10 + j; } } return -1; } assert.sameValue(findPair(6), 5);
