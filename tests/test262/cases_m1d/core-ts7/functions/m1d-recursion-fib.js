/*---
description: Recursive fibonacci
esid: sec-ecmascript-language-expressions
---*/
function fib(n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); } assert.sameValue(fib(12), 144);
