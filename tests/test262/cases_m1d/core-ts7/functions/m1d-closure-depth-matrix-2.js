/*---
description: Recursive sum and closure capture matrix case 2
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(2);
assert.sameValue(tri(9), 45);
assert.sameValue(add(tri(9)), 47);
