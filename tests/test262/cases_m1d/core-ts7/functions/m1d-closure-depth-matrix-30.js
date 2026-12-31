/*---
description: Recursive sum and closure capture matrix case 30
esid: sec-ecmascript-language-expressions
---*/
function makeAdder(k) { return x => x + k; }
function tri(m) { return m <= 0 ? 0 : m + tri(m - 1); }
const add = makeAdder(30);
assert.sameValue(tri(93), 4371);
assert.sameValue(add(tri(93)), 4401);
