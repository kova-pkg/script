/*---
description: Recursive sum and closure capture matrix case 14
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(14);
assert.sameValue(tri(45), 1035);
assert.sameValue(add(tri(45)), 1049);
