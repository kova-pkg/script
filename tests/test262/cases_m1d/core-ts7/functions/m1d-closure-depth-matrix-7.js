/*---
description: Recursive sum and closure capture matrix case 7
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(7);
assert.sameValue(tri(24), 300);
assert.sameValue(add(tri(24)), 307);
