/*---
description: Recursive sum and closure capture matrix case 25
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(25);
assert.sameValue(tri(78), 3081);
assert.sameValue(add(tri(78)), 3106);
