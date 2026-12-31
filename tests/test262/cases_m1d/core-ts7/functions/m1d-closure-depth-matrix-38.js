/*---
description: Recursive sum and closure capture matrix case 38
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(38);
assert.sameValue(tri(117), 6903);
assert.sameValue(add(tri(117)), 6941);
