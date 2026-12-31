/*---
description: Recursive sum and closure capture matrix case 0
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(0);
assert.sameValue(tri(3), 6);
assert.sameValue(add(tri(3)), 6);
