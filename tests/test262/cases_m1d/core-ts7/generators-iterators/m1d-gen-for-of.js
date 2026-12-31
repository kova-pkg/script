/*---
description: for-of consumes generator values
esid: sec-ecmascript-language-expressions
---*/
function* range(n) { for (let i = 0; i < n; i++) yield i; } let s = 0; for (const x of range(5)) s += x; assert.sameValue(s, 10);
