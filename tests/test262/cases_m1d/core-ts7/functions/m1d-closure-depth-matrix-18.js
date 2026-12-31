/*---
description: Recursive sum and closure capture matrix case 18
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(18);
assert.sameValue(tri(57), 1653);
assert.sameValue(add(tri(57)), 1671);
