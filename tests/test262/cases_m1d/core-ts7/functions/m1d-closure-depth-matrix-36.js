/*---
description: Recursive sum and closure capture matrix case 36
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(36);
assert.sameValue(tri(111), 6216);
assert.sameValue(add(tri(111)), 6252);
