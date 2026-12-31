/*---
description: Recursive sum and closure capture matrix case 20
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(20);
assert.sameValue(tri(63), 2016);
assert.sameValue(add(tri(63)), 2036);
