/*---
description: Recursive sum and closure capture matrix case 21
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(21);
assert.sameValue(tri(66), 2211);
assert.sameValue(add(tri(66)), 2232);
