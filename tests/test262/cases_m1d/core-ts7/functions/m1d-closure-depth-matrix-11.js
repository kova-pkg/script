/*---
description: Recursive sum and closure capture matrix case 11
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(11);
assert.sameValue(tri(36), 666);
assert.sameValue(add(tri(36)), 677);
