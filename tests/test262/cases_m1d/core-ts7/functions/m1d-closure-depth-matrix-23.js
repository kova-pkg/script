/*---
description: Recursive sum and closure capture matrix case 23
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(23);
assert.sameValue(tri(72), 2628);
assert.sameValue(add(tri(72)), 2651);
