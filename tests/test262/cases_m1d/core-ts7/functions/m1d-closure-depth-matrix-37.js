/*---
description: Recursive sum and closure capture matrix case 37
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(37);
assert.sameValue(tri(114), 6555);
assert.sameValue(add(tri(114)), 6592);
