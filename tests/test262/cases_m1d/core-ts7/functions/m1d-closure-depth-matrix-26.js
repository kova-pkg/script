/*---
description: Recursive sum and closure capture matrix case 26
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(26);
assert.sameValue(tri(81), 3321);
assert.sameValue(add(tri(81)), 3347);
