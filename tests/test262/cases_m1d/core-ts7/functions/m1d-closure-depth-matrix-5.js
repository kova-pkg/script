/*---
description: Recursive sum and closure capture matrix case 5
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(5);
assert.sameValue(tri(18), 171);
assert.sameValue(add(tri(18)), 176);
