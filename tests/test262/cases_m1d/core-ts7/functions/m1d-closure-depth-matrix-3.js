/*---
description: Recursive sum and closure capture matrix case 3
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(3);
assert.sameValue(tri(12), 78);
assert.sameValue(add(tri(12)), 81);
