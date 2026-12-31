/*---
description: Recursive sum and closure capture matrix case 33
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(33);
assert.sameValue(tri(102), 5253);
assert.sameValue(add(tri(102)), 5286);
