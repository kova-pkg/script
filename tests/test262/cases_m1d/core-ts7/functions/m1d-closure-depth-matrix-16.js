/*---
description: Recursive sum and closure capture matrix case 16
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(16);
assert.sameValue(tri(51), 1326);
assert.sameValue(add(tri(51)), 1342);
