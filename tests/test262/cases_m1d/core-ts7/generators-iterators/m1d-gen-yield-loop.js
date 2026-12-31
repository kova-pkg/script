/*---
description: Generator with internal loop and conditional yield
esid: sec-ecmascript-language-expressions
---*/
function* evens(n) { for (let i = 0; i < n; i++) { if (i % 2 === 0) yield i; } } assert.sameValue(Array.from(evens(8)).join(","), "0,2,4,6");
