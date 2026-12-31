/*---
description: Recursive sum and closure capture matrix case 1
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(1);
assert.sameValue(tri(6), 21);
assert.sameValue(add(tri(6)), 22);
