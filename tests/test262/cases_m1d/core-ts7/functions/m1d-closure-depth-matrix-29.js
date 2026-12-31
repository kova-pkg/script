/*---
description: Recursive sum and closure capture matrix case 29
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(29);
assert.sameValue(tri(90), 4095);
assert.sameValue(add(tri(90)), 4124);
