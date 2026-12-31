/*---
description: Recursive sum and closure capture matrix case 34
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(34);
assert.sameValue(tri(105), 5565);
assert.sameValue(add(tri(105)), 5599);
