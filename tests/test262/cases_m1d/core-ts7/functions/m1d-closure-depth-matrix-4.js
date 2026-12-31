/*---
description: Recursive sum and closure capture matrix case 4
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(4);
assert.sameValue(tri(15), 120);
assert.sameValue(add(tri(15)), 124);
