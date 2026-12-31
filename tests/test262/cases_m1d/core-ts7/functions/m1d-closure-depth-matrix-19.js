/*---
description: Recursive sum and closure capture matrix case 19
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(19);
assert.sameValue(tri(60), 1830);
assert.sameValue(add(tri(60)), 1849);
