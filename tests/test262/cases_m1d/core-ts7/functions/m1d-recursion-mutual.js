/*---
description: Mutual recursion across two functions
esid: sec-ecmascript-language-expressions
---*/
function even(n) { return n === 0 ? true : odd(n - 1); } function odd(n) { return n === 0 ? false : even(n - 1); } assert.sameValue(even(20), true); assert.sameValue(odd(21), true);
