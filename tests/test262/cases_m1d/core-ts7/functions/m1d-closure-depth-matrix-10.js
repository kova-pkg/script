/*---
description: Recursive sum and closure capture matrix case 10
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(10);
assert.sameValue(tri(33), 561);
assert.sameValue(add(tri(33)), 571);
