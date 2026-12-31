/*---
description: Recursive sum and closure capture matrix case 32
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(32);
assert.sameValue(tri(99), 4950);
assert.sameValue(add(tri(99)), 4982);
