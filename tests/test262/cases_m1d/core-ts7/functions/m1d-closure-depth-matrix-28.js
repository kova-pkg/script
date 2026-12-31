/*---
description: Recursive sum and closure capture matrix case 28
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(28);
assert.sameValue(tri(87), 3828);
assert.sameValue(add(tri(87)), 3856);
