/*---
description: Recursive sum and closure capture matrix case 35
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(35);
assert.sameValue(tri(108), 5886);
assert.sameValue(add(tri(108)), 5921);
