/*---
description: Recursive sum and closure capture matrix case 22
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(22);
assert.sameValue(tri(69), 2415);
assert.sameValue(add(tri(69)), 2437);
