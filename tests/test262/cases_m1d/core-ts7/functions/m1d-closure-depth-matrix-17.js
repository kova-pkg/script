/*---
description: Recursive sum and closure capture matrix case 17
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(17);
assert.sameValue(tri(54), 1485);
assert.sameValue(add(tri(54)), 1502);
