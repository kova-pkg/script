/*---
description: Recursive sum and closure capture matrix case 9
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(9);
assert.sameValue(tri(30), 465);
assert.sameValue(add(tri(30)), 474);
