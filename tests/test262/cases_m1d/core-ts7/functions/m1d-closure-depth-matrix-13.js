/*---
description: Recursive sum and closure capture matrix case 13
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(13);
assert.sameValue(tri(42), 903);
assert.sameValue(add(tri(42)), 916);
